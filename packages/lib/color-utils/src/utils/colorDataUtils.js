import {
    convertColorToLCH,
    convertColorToHSL,
    convertColorToRGB,
} from './colorFormatConversionUtils';
import { getIsDarkWCAG } from './evalutationUtils';
import { getSanitizedHex } from './dataSanitizerUtils';
import { genColorScale } from './colorPaletteUtils';
import {
    COLOR_SCALE_LIGHTNESS_TOLERANCE,
    HIDDEN_COLOR_STEP_REASONS,
} from '../const/colorConst';

/**
 * Generate an array of numbers used to seed the lightness adjustments for a color's variants.
 * 0 and 100 are left out because they are pure black and pure white for
 * every color, so they say nothing about the color itself.
 * @param {number} step - Amount to increment lightness by
 * @returns {number[]} - Lightness values, lightest first
 */
const createVariantLightnessesArray = (step = 2) => {
    if (!step || step === 0) {
        return [];
    }

    const adjustedStep = Math.min(step, 40);
    const results = [];

    for (let i = adjustedStep; i < 100; i += adjustedStep) {
        results.push(i);
    }

    return results.reverse();
};

/**
 * Lightness a hex color actually has, for a pure black or pure white hex.
 * @type {Object<string, {lightness: number, reason: string}>}
 */
const PURE_BLACK_AND_WHITE = {
    '#000000': { lightness: 0, reason: HIDDEN_COLOR_STEP_REASONS.PURE_BLACK },
    '#ffffff': { lightness: 100, reason: HIDDEN_COLOR_STEP_REASONS.PURE_WHITE },
};

/**
 * Splits a color's scale steps into the ones that can be shown as their own
 * distinct color and the ones that can't.
 *
 * Why this is needed: hex codes only have 256 levels per channel, and near
 * black those levels are far apart to the eye. So very dark steps run out of
 * codes: some come out as pure black, some land at the wrong lightness, and
 * neighboring steps can round to the same code. Showing those would mean
 * swatches that look identical, or numbers that don't match the color.
 * Since lightness uses the OkLr correction (see OKLR_TOE) this is rare: in
 * practice only step 1 of some seeds (grays, greens, yellows, cyans) comes
 * out as pure black. The light end never has the problem.
 *
 * Rules, in order:
 * 1. A step that comes out pure black or pure white is hidden unless it is
 *    exactly 0 or 100, because that is the lightness those colors really
 *    have.
 * 2. When several steps share a hex code, the step whose number is closest to
 *    that code's real lightness is kept; the others are hidden as duplicates.
 * 3. If even the closest step is further than COLOR_SCALE_LIGHTNESS_TOLERANCE
 *    from the real lightness, every step with that code is hidden.
 * @param {Object} params
 * @param {string} params.hex - Seed color
 * @param {number[]} params.lightnessValues - Steps to check (0–100)
 * @returns {{
 *     visible: Array<{lightness: number, hex: string}>,
 *     hidden: Array<{lightness: number, hex: string, reason: string, sameAs?: number}>
 * }} - Both lists keep the order of lightnessValues
 */
export const getDistinctColorScaleSteps = ({ hex, lightnessValues = [] }) => {
    const scale = genColorScale(getSanitizedHex(hex));
    const steps = lightnessValues.map((lightness) => ({
        lightness,
        hex: scale(lightness),
    }));
    const stepsByHex = new Map();
    const hiddenByLightness = new Map();

    steps.forEach((step) => {
        stepsByHex.set(step.hex, [
            ...(stepsByHex.get(step.hex) ?? []),
            step.lightness,
        ]);
    });

    stepsByHex.forEach((lightnesses, stepHex) => {
        const pureColor = PURE_BLACK_AND_WHITE[stepHex];

        if (pureColor) {
            lightnesses
                .filter((lightness) => lightness !== pureColor.lightness)
                .forEach((lightness) => {
                    hiddenByLightness.set(lightness, {
                        reason: pureColor.reason,
                    });
                });

            return;
        }

        const realLightness = convertColorToLCH(stepHex).l;
        const closest = lightnesses.reduce((best, lightness) =>
            Math.abs(lightness - realLightness) < Math.abs(best - realLightness)
                ? lightness
                : best,
        );
        const isClosestAccurate =
            Math.abs(closest - realLightness) <=
            COLOR_SCALE_LIGHTNESS_TOLERANCE;

        lightnesses.forEach((lightness) => {
            if (!isClosestAccurate) {
                hiddenByLightness.set(lightness, {
                    reason: HIDDEN_COLOR_STEP_REASONS.INACCURATE_LIGHTNESS,
                });
            } else if (lightness !== closest) {
                hiddenByLightness.set(lightness, {
                    reason: HIDDEN_COLOR_STEP_REASONS.DUPLICATE,
                    sameAs: closest,
                });
            }
        });
    });

    return {
        visible: steps.filter((step) => !hiddenByLightness.has(step.lightness)),
        hidden: steps
            .filter((step) => hiddenByLightness.has(step.lightness))
            .map((step) => ({
                ...step,
                ...hiddenByLightness.get(step.lightness),
            })),
    };
};

export const genColorMetadata = (hex) => {
    const sanitizedHex = getSanitizedHex(hex);
    const lch = convertColorToLCH(sanitizedHex);

    return {
        hex: sanitizedHex,
        // TODO: Get rid of HSL and RGB if no longer needed
        hsl: convertColorToHSL(sanitizedHex),
        hslString: convertColorToHSL(sanitizedHex, true),
        lch,
        rgb: convertColorToRGB(sanitizedHex),
        rgbString: convertColorToRGB(sanitizedHex, true),
        isDark: getIsDarkWCAG(sanitizedHex),
    };
};

export const getNewColorByLightnessAdjustment = (hex, newLightness) => {
    const sanitizedHex = getSanitizedHex(hex);
    const variantScale = genColorScale(sanitizedHex);

    return variantScale(newLightness);
};

/**
 * Generates a color's variants (one per lightness step) with metadata.
 * Steps that can't be shown as their own distinct color are left out; see
 * getDistinctColorScaleSteps for why, and getHiddenColorVariants to list them.
 * @param {Object} params
 * @param {string} params.hex - Seed color
 * @param {number} [params.step] - Lightness increment between variants
 * @param {string} [params.tokenId] - Prefix for each variant's tokenId
 * @param {boolean} [params.shouldRemoveBaseColor] - Leave out a variant that matches hex
 * @returns {Array<Object>} - Variant metadata, lightest first
 */
export const genColorVariantsWithMetadata = ({
    hex,
    step = 2,
    tokenId,
    shouldRemoveBaseColor = false,
}) => {
    const sanitizedHex = getSanitizedHex(hex);
    const { visible } = getDistinctColorScaleSteps({
        hex: sanitizedHex,
        lightnessValues: createVariantLightnessesArray(step),
    });

    const variants = visible.map(({ lightness, hex: variantHex }) => ({
        tokenId: tokenId ? `${tokenId}.${lightness}` : `${lightness}`,
        ...genColorMetadata(variantHex),
    }));

    if (shouldRemoveBaseColor) {
        return variants.filter((variant) => variant.hex !== hex);
    }

    return variants;
};

/**
 * Lists the variants genColorVariantsWithMetadata leaves out for the same
 * inputs, with the reason each one was hidden. Useful for explaining to
 * people why a scale has gaps.
 * @param {Object} params
 * @param {string} params.hex - Seed color
 * @param {number} [params.step] - Lightness increment between variants
 * @returns {Array<{lightness: number, hex: string, reason: string, sameAs?: number}>} - Darkest first
 */
export const getHiddenColorVariants = ({ hex, step = 2 }) =>
    getDistinctColorScaleSteps({
        hex,
        lightnessValues: createVariantLightnessesArray(step),
    }).hidden.reverse();

export const genColorAndVariantsWithMetadata = ({
    hex,
    tokenId,
    step = 2,
    shouldRemoveBaseColorFromVariants = true,
}) => {
    const sanitizedHex = getSanitizedHex(hex);

    return {
        baseColor: {
            ...genColorMetadata(sanitizedHex),
            tokenId: tokenId ? `${tokenId}.base` : 'base',
        },
        variants: genColorVariantsWithMetadata({
            hex: sanitizedHex,
            step,
            tokenId,
            shouldRemoveBaseColor: shouldRemoveBaseColorFromVariants,
        }),
    };
};
