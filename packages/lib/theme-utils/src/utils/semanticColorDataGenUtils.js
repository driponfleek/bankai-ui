import {
    convertColorToLCH,
    convertColorToHex,
    genColorAtHueAndChroma,
    genEvaluatedColorMetadata,
    getControlVsOptionsA11yEvals,
    getSanitizedHex,
    genColorAndVariantsWithMetadata,
    genColorMetadata,
} from '@driponfleek/bankai-lib-color-utils';
import { sanitizeDataForSemanticColorOnly } from './dataSanitizerUtils';
import { massageConstToDotNotation } from './dataMassageUtils';
import {
    finalizeColorMetadata,
    getPrioritizedAppTextColor,
} from './helperUtils';
import {
    SEMANTIC_COLOR_TOKEN_NAMES,
    STATUS_COLOR_RULES,
} from '../const/tokens/semantic/semanticColorsConst';
import { PALETTE_NEUTRAL_SEED } from '../const/tokens/core/coreColorsConst';

const {
    SEMANTIC_COLOR_ACCENT_PRIMARY,
    SEMANTIC_COLOR_ACCENT_SECONDARY,
    SEMANTIC_COLOR_ACCENT_TERTIARY,
    SEMANTIC_COLOR_AFFIRMATIVE,
    SEMANTIC_COLOR_BRAND,
    SEMANTIC_COLOR_CANVAS,
    SEMANTIC_COLOR_CANVAS_ALT,
    SEMANTIC_COLOR_CANVAS_BRAND,
    SEMANTIC_COLOR_CAUTIONARY,
    SEMANTIC_COLOR_DESTRUCTIVE,
    SEMANTIC_COLOR_ERROR,
    SEMANTIC_COLOR_INFO,
    SEMANTIC_COLOR_LINK,
    SEMANTIC_COLOR_PRIMARY,
    SEMANTIC_COLOR_SECONDARY,
} = SEMANTIC_COLOR_TOKEN_NAMES;

/**
 * Picks the hue in a range that's closest to a given hue, going around the
 * color wheel. Status colors use the brand's hue when it's in the status's
 * range, otherwise the nearest edge, so they lean toward the brand while
 * still reading as their meaning.
 * @param {number} hue - In degrees
 * @param {{min: number, max: number}} range - In degrees
 * @returns {number}
 */
const getClosestHueInRange = (hue, { min, max }) => {
    const normalizedHue = ((hue % 360) + 360) % 360;

    if (normalizedHue >= min && normalizedHue <= max) {
        return normalizedHue;
    }

    const getDistance = (edge) => {
        const difference = Math.abs(normalizedHue - edge) % 360;

        return Math.min(difference, 360 - difference);
    };

    return getDistance(min) <= getDistance(max) ? min : max;
};

/**
 * Suggests one status color (seed) from the brand color's OKLCH values,
 * following that status's rules in STATUS_COLOR_RULES.
 * @param {{l: number, c: number, h: number}} brandLCH
 * @param {string} role - SEMANTIC_COLOR_TOKEN_NAMES status key
 * @returns {string} - hex
 */
const genStatusColor = (brandLCH, role) => {
    const { hue, minChroma, lightness } = STATUS_COLOR_RULES[role];

    return genColorAtHueAndChroma({
        hue: getClosestHueInRange(brandLCH.h, hue),
        chroma: Math.max(brandLCH.c, minChroma),
        preferredLightness: brandLCH.l,
        minLightness: lightness.min,
        maxLightness: lightness.max,
    });
};

const getCompatibleDecorativeAccentVariants = (variants) => {
    const results = variants.filter(
        (variant) => variant.evalsAgainstBGColor.isA11yUICompatible,
    );

    if (results > 0) {
        return results;
    }

    // Fall back to wcag eval only if no results
    return variants.filter(
        (variant) => variant.evalsAgainstBGColor.wcagContrast >= 3,
    );
};

const getSemanticDecorativeColors = (
    colorMetadata,
    preferredTextColors = {},
) => {
    const { variants, recommendedColor } = colorMetadata ?? {};
    const { decorativeColor, remainingVariants } = variants.reduce(
        (acc, variant) => {
            const { tokenId } = variant;
            const accClone = { ...acc };

            if (tokenId.includes('84')) {
                accClone.decorativeColor = variant;

                return accClone;
            }

            accClone.remainingVariants.push(variant);

            return accClone;
        },
        {
            decorativeColor: {},
            remainingVariants: [],
        },
    );

    const decorativeTextColor = {
        hex: getPrioritizedAppTextColor({
            baseHex: decorativeColor.hex,
            preferredDarkTextColor: preferredTextColors.dark,
            preferredLightTextColor: preferredTextColors.light,
        }),
    };

    const evaluatedColorMetadata = genEvaluatedColorMetadata(
        { baseColor: decorativeColor, variants: remainingVariants },
        [decorativeColor],
    );
    const { variants: evaluatedDecorativeAccents } = evaluatedColorMetadata;

    let { recommendedColorForNonText: decorativeAccentColor } =
        evaluatedColorMetadata;

    if (!decorativeAccentColor.evalsAgainstBGColor.isA11yUICompatible) {
        const compatibleVariants = getCompatibleDecorativeAccentVariants(
            evaluatedDecorativeAccents,
        );
        const variantColorLightnesses = [
            ...new Set(compatibleVariants.map((variant) => variant.lch.l)),
        ];
        const recommendedColorLightness = Math.max(...variantColorLightnesses);

        decorativeAccentColor =
            compatibleVariants.find(
                (variant) => variant.lch.l === recommendedColorLightness,
            ) ?? decorativeAccentColor;
    }

    const decorativeAccentTextColor = {
        hex: getPrioritizedAppTextColor({
            baseHex: decorativeAccentColor.hex,
            preferredDarkTextColor: preferredTextColors.dark,
            preferredLightTextColor: preferredTextColors.light,
        }),
    };

    const textColor = {
        hex: getPrioritizedAppTextColor({
            baseHex: recommendedColor.hex,
            preferredDarkTextColor: preferredTextColors.dark,
            preferredLightTextColor: preferredTextColors.light,
        }),
    };

    return {
        decorativeColor,
        decorativeTextColor,
        decorativeAccentColor,
        decorativeAccentTextColor,
        textColor,
    };
};

/**
 * Generates a semantic color's variants, evaluates them against both
 * canvases and picks the recommended color.
 * @param {Object} params
 * @param {string} params.hex - Seed color
 * @param {string} params.colorToken - Token id, e.g. semantic.color.primary
 * @param {Array<Object>} params.canvasBackgrounds - Canvas and canvas-alt color metadata
 * @param {boolean} [params.shouldEvalForText] - Recommended color must be readable as text (4.5:1)
 * @param {boolean} [params.shouldAutoCorrectColors]
 * @param {number} [params.variantsStep]
 * @returns {Object} - Finalized color metadata
 */
export const genEvaluatedSemanticColor = ({
    hex,
    colorToken,
    canvasBackgrounds,
    shouldEvalForText,
    shouldAutoCorrectColors,
    variantsStep,
}) => {
    const tokenMetadata = genColorAndVariantsWithMetadata({
        hex,
        tokenId: colorToken,
        step: variantsStep,
    });
    // Each color is judged against whichever canvas it has less contrast with
    const { evals } = getControlVsOptionsA11yEvals(canvasBackgrounds, [
        tokenMetadata.baseColor,
        ...tokenMetadata.variants,
    ]);
    const { [`${colorToken}.base`]: baseEval, ...variantEvals } = evals;
    tokenMetadata.baseColor.evalsAgainstBGColor = baseEval;
    tokenMetadata.variants = tokenMetadata.variants.map((variant) => ({
        ...variant,
        evalsAgainstBGColor: variantEvals[variant.tokenId],
    }));

    return finalizeColorMetadata(
        genEvaluatedColorMetadata(tokenMetadata, canvasBackgrounds),
        shouldEvalForText,
        shouldAutoCorrectColors,
    );
};

export const genSemanticColorsMetadata = ({
    presets = {},
    config = {},
    preferredTextColors,
}) => {
    const {
        evaluateForTextCompliance = {},
        shouldAutoCorrectColors = true,
        variantsStep = 2,
    } = config;
    const canvasToken = massageConstToDotNotation(SEMANTIC_COLOR_CANVAS);
    const canvasAltToken = massageConstToDotNotation(SEMANTIC_COLOR_CANVAS_ALT);
    const linkToken = massageConstToDotNotation(SEMANTIC_COLOR_LINK);
    const {
        [canvasToken]: canvasHex,
        [canvasAltToken]: canvasAltHex,
        [linkToken]: linkHex,
        ...presetsRest
    } = sanitizeDataForSemanticColorOnly(presets);
    const canvasColorMetadata = {
        baseColor: {
            ...genColorMetadata(canvasHex),
            tokenId: canvasToken,
        },
    };
    const canvasAltColorMetadata = {
        baseColor: {
            ...genColorMetadata(canvasAltHex),
            tokenId: canvasAltToken,
        },
    };
    const canvasBackgrounds = [
        canvasColorMetadata.baseColor,
        canvasAltColorMetadata.baseColor,
    ];
    const semanticColors = {
        [canvasToken]: canvasColorMetadata,
        [canvasAltToken]: canvasAltColorMetadata,
    };
    const semanticTokens = {
        [canvasToken]: canvasHex,
        [canvasAltToken]: canvasAltHex,
    };
    const semanticColorTokens = [
        massageConstToDotNotation(SEMANTIC_COLOR_ACCENT_PRIMARY),
        massageConstToDotNotation(SEMANTIC_COLOR_ACCENT_SECONDARY),
        massageConstToDotNotation(SEMANTIC_COLOR_ACCENT_TERTIARY),
        massageConstToDotNotation(SEMANTIC_COLOR_AFFIRMATIVE),
        massageConstToDotNotation(SEMANTIC_COLOR_BRAND),
        massageConstToDotNotation(SEMANTIC_COLOR_CAUTIONARY),
        massageConstToDotNotation(SEMANTIC_COLOR_CANVAS_BRAND),
        massageConstToDotNotation(SEMANTIC_COLOR_DESTRUCTIVE),
        massageConstToDotNotation(SEMANTIC_COLOR_ERROR),
        massageConstToDotNotation(SEMANTIC_COLOR_INFO),
        massageConstToDotNotation(SEMANTIC_COLOR_PRIMARY),
        massageConstToDotNotation(SEMANTIC_COLOR_SECONDARY),
        ...Object.keys(presetsRest),
    ];

    for (let index = 0; index < semanticColorTokens.length; index += 1) {
        const colorToken = semanticColorTokens[index];
        const finalizedMetadata = genEvaluatedSemanticColor({
            hex: presetsRest[colorToken],
            colorToken,
            canvasBackgrounds,
            shouldEvalForText: evaluateForTextCompliance[colorToken],
            shouldAutoCorrectColors,
            variantsStep,
        });

        semanticColors[colorToken] = finalizedMetadata;
        semanticTokens[colorToken] = finalizedMetadata.recommendedColor.hex;
        const decorativeToken = `${colorToken}.decorative`;
        const decorativeTextToken = `${decorativeToken}.text`;
        const decorativeAccentToken = `${decorativeToken}.accent`;
        const decorativeAccentTextToken = `${decorativeAccentToken}.text`;
        const colorTextToken = `${colorToken}.text`;
        const {
            decorativeColor,
            decorativeTextColor,
            decorativeAccentColor,
            decorativeAccentTextColor,
            textColor,
        } = getSemanticDecorativeColors(finalizedMetadata, preferredTextColors);
        semanticColors[decorativeToken] = decorativeColor;
        semanticTokens[decorativeToken] = decorativeColor.hex;
        semanticColors[decorativeTextToken] = decorativeTextColor;
        semanticTokens[decorativeTextToken] = decorativeTextColor.hex;
        semanticColors[decorativeAccentToken] = decorativeAccentColor;
        semanticTokens[decorativeAccentToken] = decorativeAccentColor.hex;
        semanticColors[decorativeAccentTextToken] = decorativeAccentTextColor;
        semanticTokens[decorativeAccentTextToken] =
            decorativeAccentTextColor.hex;
        semanticColors[colorTextToken] = textColor;
        semanticTokens[colorTextToken] = textColor.hex;
    }

    // Link is a seed only: its metadata feeds the link tokens, so it gets no
    // semantic token of its own and no decorative family
    semanticColors[linkToken] = genEvaluatedSemanticColor({
        hex: linkHex,
        colorToken: linkToken,
        canvasBackgrounds,
        shouldEvalForText: evaluateForTextCompliance[linkToken],
        shouldAutoCorrectColors,
        variantsStep,
    });

    return {
        semanticColorsMetadata: semanticColors,
        semanticColorTokens: semanticTokens,
    };
};

/**
 * Suggests status color seeds (affirmative, cautionary, error, info) for a
 * brand color, for the color palette generator. Each one keeps the brand's
 * chroma (vividness) and stays near its lightness, so a muted brand gets
 * muted status colors and a vivid brand gets vivid ones, while each hue stays
 * in the range that reads as its meaning. See STATUS_COLOR_RULES for limits.
 * @param {string} baseHex - Brand color
 * @returns {{affirmative: string, cautionary: string, error: string, info: string}} - hex
 */
export const generateStatusPalette = (baseHex) => {
    const brandLCH = convertColorToLCH(getSanitizedHex(baseHex));

    return {
        affirmative: genStatusColor(brandLCH, SEMANTIC_COLOR_AFFIRMATIVE),
        cautionary: genStatusColor(brandLCH, SEMANTIC_COLOR_CAUTIONARY),
        error: genStatusColor(brandLCH, SEMANTIC_COLOR_ERROR),
        info: genStatusColor(brandLCH, SEMANTIC_COLOR_INFO),
    };
};

/**
 * Suggests a neutral seed for a brand color, for the color palette
 * generator: the brand's hue with only a hint of chroma, so the grays lean
 * slightly toward the brand without looking colored. See
 * PALETTE_NEUTRAL_SEED.
 * @param {string} baseHex - Brand color
 * @returns {string} - hex
 */
export const generateNeutralSeed = (baseHex) => {
    const { c, h } = convertColorToLCH(getSanitizedHex(baseHex));

    return convertColorToHex({
        l: PALETTE_NEUTRAL_SEED.lightness,
        c: Math.min(c, PALETTE_NEUTRAL_SEED.maxChroma),
        h,
    });
};
