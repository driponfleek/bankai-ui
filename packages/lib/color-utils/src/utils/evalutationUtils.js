import { wcagLuminance } from 'culori';
import { getRecommendedColor } from './recommendationUtils';
import { isValidHexColor } from './validationUtils';

/**
 * WCAG AA minimum contrast for text.
 * @type {number}
 */
const TEXT_CONTRAST = 4.5;

/**
 * WCAG AA minimum contrast for non-text UI (and large text).
 * @type {number}
 */
const NON_TEXT_CONTRAST = 3;

/**
 *
 * @param {number} contrast
 * @returns {number} - sanitized contrast value
 */
export const getContrastAsFloat = (contrast) => {
    if (contrast === undefined) {
        return contrast;
    }

    return parseFloat(contrast.toString().match(/^-?\d+(?:\.\d{0,2})?/)[0]);
};

/**
 * Computed luminances by hex code. The generator compares the
 * same colors (canvases, text colors, variants) thousands of times per
 * theme, and parsing a hex code is the expensive part of each comparison.
 * @type {Map<string, number>}
 */
const luminanceCache = new Map();

/**
 * Upper bound for luminanceCache, so a long session can't grow it forever.
 * @type {number}
 */
const LUMINANCE_CACHE_LIMIT = 10000;

/**
 * WCAG relative luminance of a hex color, cached by hex code.
 * @param {string} hex - Valid hex color (must include hash)
 * @returns {number}
 */
const getCachedLuminance = (hex) => {
    const cached = luminanceCache.get(hex);

    if (cached !== undefined) {
        return cached;
    }

    if (luminanceCache.size >= LUMINANCE_CACHE_LIMIT) {
        luminanceCache.clear();
    }

    const luminance = wcagLuminance(hex);
    luminanceCache.set(hex, luminance);

    return luminance;
};

/**
 * Use to get contrast ratio between 2 colors.
 * @param {string} hex1 - 4 or 7 digit hex (must include hash)
 * @param {string} hex2 - 4 or 7 digit hex (must include hash)
 * @param {boolean} isSanatized
 * @returns {number} - contrast value
 */
export const getColorContrast = (hex1, hex2, isSanatized = false) => {
    const isHex1Valid = isValidHexColor(hex1);
    const isHex2Valid = isValidHexColor(hex2);

    if (!isHex1Valid || !isHex2Valid) {
        return 0;
    }

    // Same formula as culori's wcagContrast, using cached luminances
    const luminance1 = getCachedLuminance(hex1);
    const luminance2 = getCachedLuminance(hex2);
    const contrast =
        (Math.max(luminance1, luminance2) + 0.05) /
        (Math.min(luminance1, luminance2) + 0.05);

    return isSanatized ? getContrastAsFloat(contrast) : contrast;
};

/**
 * Get a user-friendly contrast ratio to display to end users.
 * @param {string} hex1 - 4 or 7 digit hex (must include hash)
 * @param {string} hex2 - 4 or 7 digit hex (must include hash)
 */
export const getReadableContrastRatio = (hex1, hex2) => {
    const contrast = getColorContrast(hex1, hex2);
    const contrastAsFloat = getContrastAsFloat(contrast);
    const isInteger = Number.isInteger(parseFloat(contrastAsFloat));

    return `${isInteger ? Math.floor(contrastAsFloat) : contrastAsFloat}:1`;
};

/**
 * Use to determine if colors have sufficient text
 * foreground/background contrast.
 * @param {string} hex1 - 4 or 7 digit hex (must include hash)
 * @param {string} hex2 - 4 or 7 digit hex (must include hash)
 * @param {object} config
 * @param {boolean} config.isAAA - Change from `AA` to `AAA` compliance check
 * @param {boolean} config.isLargeText - Adjust passing contrast threshold based on text size
 * @returns {boolean}
 */
export const getIsA11yReadable = (
    hex1,
    hex2,
    config = { isAAA: false, isLargeText: false },
) => {
    const isHex1Valid = isValidHexColor(hex1);
    const isHex2Valid = isValidHexColor(hex2);

    if (!isHex1Valid || !isHex2Valid) {
        return false;
    }

    const { isAAA = false, isLargeText = false } = config;
    const colorContrast = getColorContrast(hex1, hex2);
    let passingContrast = isLargeText ? 3 : 4.5;

    if (isAAA) {
        passingContrast = isLargeText ? 4.5 : 7;
    }

    return colorContrast >= passingContrast;
};

/**
 * Use to determine if colors have sufficient non-text
 * foreground/background contrast.
 * @param {string} hex1 - 4 or 7 digit hex (must include hash)
 * @param {string} hex2 - 4 or 7 digit hex (must include hash)
 * @returns {boolean}
 */
export const getIsA11yForUI = (hex1, hex2) => {
    // Contrast ratio for non-text is the same as Large Text (3.0)
    return getIsA11yReadable(hex1, hex2, { isLargeText: true });
};

/**
 * Use to evaluate control colors against a list of options for accessible text/UI pairing compatibilities.
 * Control colors are whatever the options will be paired with (usually a
 * background, but not always). Always a list, even for one color. With
 * several (e.g. canvas and canvas-alt), each option is judged against the
 * control color it has the least contrast with, so it only counts as
 * compatible if it works with all of them.
 * @param {Array<object>} controlColors - Color data to evaluate against (at least one)
 * @param {array} options
 * @returns {object}
 * @returns {array} object.controlColor.compatibleTextColors
 * @returns {array} object.controlColor.compatibleNonTextColors
 * @returns {object} object.evals - Per option tokenId: isA11yReadable, isA11yUICompatible, wcagContrast (against its worst control color)
 */
export const getControlVsOptionsA11yEvals = (
    controlColors = [],
    options = [],
) => {
    const { compatibleTextColors, compatibleNonTextColors, evals } =
        options.reduce(
            (acc, op) => {
                const accClone = { ...acc };
                const { hex: opHex, tokenId } = op;
                const worstEval = controlColors
                    .map(({ hex: bgHex } = {}) => {
                        // Contrast is measured once per pair; both checks
                        // and the stored ratio come from it
                        const contrast = getColorContrast(opHex, bgHex);

                        return {
                            isA11yReadable: contrast >= TEXT_CONTRAST,
                            isA11yUICompatible: contrast >= NON_TEXT_CONTRAST,
                            wcagContrast: contrast
                                ? getContrastAsFloat(contrast)
                                : 0,
                        };
                    })
                    .reduce((worst, current) =>
                        current.wcagContrast < worst.wcagContrast
                            ? current
                            : worst,
                    );
                accClone.evals[tokenId] = worstEval;

                if (worstEval.isA11yReadable) {
                    accClone.compatibleTextColors.push(tokenId);
                    accClone.compatibleNonTextColors.push(tokenId);
                }

                if (!worstEval.isA11yReadable && worstEval.isA11yUICompatible) {
                    accClone.compatibleNonTextColors.push(tokenId);
                }

                return accClone;
            },
            {
                compatibleTextColors: [],
                compatibleNonTextColors: [],
                evals: {},
            },
        );

    return {
        controlColor: {
            ...controlColors[0],
            compatibleTextColors,
            compatibleNonTextColors,
        },
        evals,
    };
};

/**
 * Use to evaluate a list of colors against each other for accessible text/UI compatabilities.
 * @param {object} sourceColor
 * @param {array of objects} otherColors
 * @returns {object}
 * @returns {array} object.compatibleTextColors
 * @returns {array} object.compatibleNonTextColors
 */
export const getColorsA11yEvals = (colors = []) => {
    const opsLength = colors.length;
    // Clone the list and add compatibilities to each color
    const results = colors.map((colorOp) => {
        const compatibilities = {
            compatibleTextColors: [],
            compatibleNonTextColors: [],
        };

        return {
            ...colorOp,
            ...compatibilities,
        };
    });

    // Do the evals
    results.forEach((controlColor, idx) => {
        const { id: controlColorId } = controlColor;

        if (idx !== opsLength - 1) {
            for (let index = idx + 1; index < opsLength; index += 1) {
                const colorOp = results[index];
                const { id: colorOpId } = colorOp;

                switch (true) {
                    case getIsA11yReadable(controlColor.hex, colorOp.hex):
                        controlColor.compatibleTextColors.push(colorOpId);
                        controlColor.compatibleNonTextColors.push(colorOpId);
                        colorOp.compatibleTextColors.push(controlColorId);
                        colorOp.compatibleNonTextColors.push(controlColorId);
                        break;
                    case getIsA11yForUI(controlColor.hex, colorOp.hex):
                        controlColor.compatibleNonTextColors.push(colorOpId);
                        colorOp.compatibleNonTextColors.push(controlColorId);
                        break;
                    default:
                        break;
                }
            }
        }
    });

    return results;
};

/**
 * Use to evaluate a preferred color against a list of variants.
 * @param {object} preferredColorData
 * @param {array} options
 * @returns {object} - Evaulated preferred color data
 */
export const getColorCorrelations = (preferredColorData, options) => {
    return getControlVsOptionsA11yEvals([preferredColorData], options);
};

/**
 * Evaluates a color's base and variants against control colors and stores
 * each result on the color (evalsAgainstBGColor), so consumers can reuse it
 * instead of evaluating again.
 * @param {object} colorMetadata - Color data with baseColor and variants
 * @param {Array<object>} controlColors - Color data to evaluate against (at least one); see getControlVsOptionsA11yEvals
 * @returns {object} The color data with evaluation results added
 */
export const genEvaluatedColorMetadata = (
    colorMetadata = {},
    controlColors = [],
) => {
    const { baseColor, variants = [] } = colorMetadata;

    const { tokenId: baseColorTokenId } = baseColor ?? {};
    // Evaluate the color against the background color
    const { controlColor, evals } = getControlVsOptionsA11yEvals(
        controlColors,
        [
            // TODO: Check what is passing an empty object to this and remove Object.keys check once fixed.
            ...(baseColor ? [baseColor] : []),
            ...variants,
        ],
    );
    // Separate the base color eval from the variant colors
    const { [baseColorTokenId]: baseEval, ...variantEvals } = evals;
    // Update the base color to include the eval result against canvas alt
    const evaluatedBaseColor = { ...baseColor, evalsAgainstBGColor: baseEval };
    // Update all the variants to include the eval result against canvas alt
    const evaluatedVariants = [...variants].map((variant) => ({
        ...variant,
        evalsAgainstBGColor: variantEvals[variant.tokenId],
    }));

    const recommendedColorForText = getRecommendedColor(
        evaluatedBaseColor,
        evaluatedVariants,
        true,
    );

    const recommendedColorForNonText = getRecommendedColor(
        evaluatedBaseColor,
        evaluatedVariants,
    );

    return {
        baseColor: evaluatedBaseColor,
        variants: evaluatedVariants,
        recommendedColorForNonText,
        recommendedColorForText,
        bgColor: controlColor,
    };
};

export const getIsDarkWCAG = (color) => {
    const luminance = wcagLuminance(color);

    return luminance < 0.179;
};
