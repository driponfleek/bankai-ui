import {
    getIsA11yReadable,
    getIsA11yForUI,
    convertColorToRGBA,
} from '@driponfleek/bankai-lib-color-utils';
import {
    CANVAS_LIGHTNESS_BANDS,
    CANVAS_LIGHTNESS_LIMITS,
} from '../const/tokens/semantic/semanticColorsConst';

const HOVER_MIN_LIGHTNESS_DIFFERENCE = 10;

export const getCorrectedLightnessAdjustment = (
    sourceLightness,
    threshold,
    isDarkMode,
) => {
    const lightnessModifier = isDarkMode ? threshold : threshold * -1;
    const lightness = sourceLightness + lightnessModifier;

    if (lightness >= 88) {
        return sourceLightness - threshold;
    }

    if (lightness <= 3) {
        return sourceLightness + threshold;
    }

    return lightness;
};

export const getAccessibleWhiteOrBlackColor = (baseHex, shouldEvalForText) => {
    const whiteHex = '#ffffff';
    const blackHex = '#000000';
    const wcagValidator = shouldEvalForText
        ? getIsA11yReadable
        : getIsA11yForUI;
    const isValidWCAGWithWhite = wcagValidator(whiteHex, baseHex);

    return isValidWCAGWithWhite ? whiteHex : blackHex;
};

export const getTextColor = (baseHex) => {
    return getAccessibleWhiteOrBlackColor(baseHex, true);
};

/**
 * Helper function used to prioritize returning the app text color (which may not always be black/white) color over the
 * evaluated color that is returned from getTextColor utility, which wiill be either black or white.
 * @param {string} baseHex
 * @param {string} preferredDarkTextColor
 * @param {string} preferredLightTextColor
 * @param {string} evalTextColor
 */
export const getPrioritizedAppTextColor = ({
    baseHex,
    preferredDarkTextColor,
    preferredLightTextColor,
}) => {
    const evalTextColor = getTextColor(baseHex);

    if (
        (evalTextColor === '#ffffff' && !preferredLightTextColor) ||
        (evalTextColor === '#000000' && !preferredDarkTextColor)
    ) {
        return evalTextColor;
    }

    const preferredTextColor =
        evalTextColor === '#ffffff'
            ? preferredLightTextColor
            : preferredDarkTextColor;

    const isValidWCAGWithAppTextColor = getIsA11yReadable(
        preferredTextColor,
        baseHex,
    );

    return isValidWCAGWithAppTextColor ? preferredTextColor : evalTextColor;
};

export const getFocusHaloRGBA = (colorHex) => {
    return convertColorToRGBA(colorHex, 0.4, true);
};

export const getDecorativeComplimentaryColor = (colorMetadata) => {
    const {
        baseColor = {},
        variants = [],
        recommendedColor = {},
        bgColor = {},
    } = colorMetadata ?? {};
    const { lch, isDark: isRecommendedColorDark } = recommendedColor;
    const { l: recommendedColorLightness } = lch ?? {};
    const sanitizedVariantIds =
        bgColor.compatibleNonTextColors?.filter(
            (tokenId) => tokenId !== recommendedColor.tokenId,
        ) ?? [];
    const ops = [
        ...(baseColor.hex !== recommendedColor.hex ? [baseColor] : []),
        ...variants.filter((variant) => variant.hex !== recommendedColor.hex),
    ].filter((variant) => sanitizedVariantIds.includes(variant.tokenId));
    const evaluatedVariants = ops.filter(
        (op) =>
            Math.abs((op.lch?.l ?? 0) - recommendedColorLightness) >=
            HOVER_MIN_LIGHTNESS_DIFFERENCE,
    );
    const sanitizedVariants = evaluatedVariants.filter(
        (variant) => variant.evalsAgainstBGColor.isA11yUICompatible,
    );
    const { lighterVariants, darkerVariants } = sanitizedVariants.reduce(
        (acc, variant) => {
            const accClone = { ...acc };
            const { lch: variantLCH } = variant;
            const { l: variantLightness } = variantLCH ?? {};

            if (variantLightness > recommendedColorLightness) {
                accClone.lighterVariants.push(variant);
            }

            if (variantLightness < recommendedColorLightness) {
                accClone.darkerVariants.push(variant);
            }

            return accClone;
        },
        {
            lighterVariants: [],
            darkerVariants: [],
        },
    );
    const shouldGetFromDarker =
        (isRecommendedColorDark && darkerVariants.length > 0) ||
        (!isRecommendedColorDark && lighterVariants.length === 0);
    const shouldGetFromLighter =
        (!isRecommendedColorDark && lighterVariants.length > 0) ||
        (isRecommendedColorDark && darkerVariants.length === 0);

    let variantOps = sanitizedVariants;
    let mathOp = Math.max;

    if (shouldGetFromDarker) {
        variantOps = darkerVariants;
    }

    if (shouldGetFromLighter) {
        variantOps = lighterVariants;
        mathOp = Math.min;
    }

    const variantColorLightnesses = [
        ...new Set(variantOps.map((variant) => variant.lch.l)),
    ];
    const recommendedHoverColorLightness = mathOp(...variantColorLightnesses);
    let result = recommendedColor;

    if (recommendedHoverColorLightness === undefined) {
        return result;
    }

    result = variantOps.find(
        (variant) => variant.lch.l === recommendedHoverColorLightness,
    );

    return result;
};

export const finalizeColorMetadata = (
    colorMetadata = {},
    shouldEvalForText = false,
    shouldAutoCorrectColors = true,
) => {
    const {
        baseColor = {},
        recommendedColorForText,
        recommendedColorForNonText,
        ...rest
    } = colorMetadata;

    const commonMetadata = {
        baseColor,
        recommendedColorForText,
        recommendedColorForNonText,
    };
    const recommendedColorTokenId = baseColor.tokenId.replace(
        'base',
        'recommended',
    );
    let recommendedColor = { ...baseColor, tokenId: recommendedColorTokenId };

    if (!shouldAutoCorrectColors) {
        return {
            ...rest,
            ...commonMetadata,
            recommendedColor,
        };
    }

    recommendedColor = shouldEvalForText
        ? recommendedColorForText
        : recommendedColorForNonText;

    return {
        ...rest,
        ...commonMetadata,
        recommendedColor: {
            ...recommendedColor,
            tokenId: recommendedColorTokenId,
        },
    };
};

/**
 * Keeps a lightness inside a range.
 * @param {number} lightness
 * @param {{min: number, max: number}} range
 * @returns {number}
 */
export const clampLightness = (lightness, { min, max }) =>
    Math.min(max, Math.max(min, lightness));

/**
 * The canvas lightness band for a mode: the band asked for (a style
 * family's), or the default band, kept inside the mode's limits so no
 * setting can reach a canvas lightness the contrast checks weren't verified
 * for.
 * @param {boolean} isDarkMode
 * @param {{min: number, max: number}} [band]
 * @returns {{min: number, max: number}}
 */
export const getCanvasLightnessBand = (isDarkMode, band) => {
    const mode = isDarkMode ? 'dark' : 'light';
    const limits = CANVAS_LIGHTNESS_LIMITS[mode];
    const requestedBand = band ?? CANVAS_LIGHTNESS_BANDS.default[mode];

    return {
        min: clampLightness(requestedBand.min, limits),
        max: clampLightness(requestedBand.max, limits),
    };
};
