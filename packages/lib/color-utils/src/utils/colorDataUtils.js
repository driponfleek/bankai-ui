import {
    convertColorToLCH,
    convertColorToHSL,
    convertColorToRGB,
} from './colorFormatConversionUtils';
import { getIsDarkWCAG } from './evalutationUtils';
import { getSanitizedHex } from './dataSanitizerUtils';
import { genColorScale } from './colorPaletteUtils';

/**
 * Generate an array of numbers used to seed the lightness adjustments for a color's variants.
 * @param {number} step - Amount to increment lightness by
 * @returns {array}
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

export const genColorMetadata = (hex) => {
    const sanitizedHex = getSanitizedHex(hex);
    const lch = convertColorToLCH(sanitizedHex);

    return {
        hex: sanitizedHex,
        // TODO: Get rid of HSL and RGB if no longer needed
        hsl: convertColorToHSL(sanitizedHex),
        hslString: convertColorToHSL(sanitizedHex, true),
        lch,
        lchString: convertColorToLCH(sanitizedHex, true),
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

export const genColorVariantsWithMetadata = ({
    hex,
    step = 2,
    tokenId,
    shouldRemoveBaseColor = false,
}) => {
    const sanitizedHex = getSanitizedHex(hex);
    const lightnessValues = createVariantLightnessesArray(step);
    const variantsScale = genColorScale(sanitizedHex);

    const variants = lightnessValues.map((lightnessValue) => {
        const variant = variantsScale(lightnessValue);

        return {
            tokenId: tokenId
                ? `${tokenId}.${lightnessValue}`
                : `${lightnessValue}`,
            ...genColorMetadata(variant),
        };
    });

    if (shouldRemoveBaseColor) {
        return variants.filter((variant) => variant.hex !== hex);
    }

    return variants;
};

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
