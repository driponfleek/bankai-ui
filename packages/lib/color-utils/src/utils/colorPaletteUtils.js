import { formatHex, interpolate } from 'culori';
import {
    convertColorToHex,
    convertColorToLCH,
} from './colorFormatConversionUtils';
import { getSanitizedHex } from './dataSanitizerUtils';
import {
    COLOR_FAMILY_CHROMA_TOLERANCE,
    COLOR_HARMONIES,
} from '../const/colorConst';
import {
    DATA_VIS_CATEGORY,
    BREWER_DIVERGING_PALETTE,
    BREWER_QUALITATIVE_PALETTE,
    BREWER_SEQUENTIAL_PALETTE,
} from '../const/brewerConst';
import {
    BREWER_DIVERGING_COLORS,
    BREWER_QUALITATIVE_COLORS,
    BREWER_SEQUENTIAL_COLORS,
} from '../const/brewerPaletteColorsConst';

export const getShiftedHue = (baseHue, shiftAmount) => {
    let adjustedHue = (baseHue + shiftAmount) % 360;

    if (adjustedHue < 0) {
        adjustedHue += 360;
    }

    return adjustedHue;
};

/**
 * Creates a function that returns the color at a given lightness (0–100,
 * OkLr: see OKLR_TOE), keeping the base color's OKLCH chroma and hue, so each
 * step's name is its real lightness. Very light or dark steps can't be as vivid as the base on a
 * screen, so they're toned down instead of shifting hue (see
 * reduceChromaToFitSRGB).
 * @param {string} hex
 * @returns {function(number): string} - lightness => hex
 */
export const genColorScale = (hex) => {
    const sanitizedHex = getSanitizedHex(hex);
    const { c, h } = convertColorToLCH(sanitizedHex);

    return (lightness) => convertColorToHex({ l: lightness, c, h });
};

/**
 * Mixes two colors in OKLab. Mixing in HSL shifts the hue partway through
 * (a blue mixed with white can pass through purple); OKLab keeps the mix
 * looking like the same color getting lighter, darker or grayer.
 * @param {string} hex1
 * @param {string} hex2
 * @param {number} ratio - 0 returns hex1, 1 returns hex2
 * @returns {string} - hex
 */
const mixColors = (hex1, hex2, ratio) =>
    formatHex(interpolate([hex1, hex2], 'oklab')(ratio));

/**
 * Builds a color with an exact hue and chroma (vividness), at the lightness
 * closest to the one preferred where the screen can show that chroma.
 *
 * Color harmonies are defined by hue alone: each color sits at a set angle
 * around the color wheel from the base. Keeping the base's chroma as well
 * makes the colors read as one set, since colors of very different
 * vividness clash. Lightness isn't part of a harmony's definition, so it's
 * the value that gives way: some hues can't be very vivid at some
 * lightnesses (a light blue can't be as vivid as a light yellow), so the
 * lightness moves as little as needed to reach the chroma. If no lightness
 * in range can reach it, the most vivid version possible is used.
 * @param {Object} params
 * @param {number} params.hue - OKLCH hue, in degrees
 * @param {number} params.chroma - Chroma to match, 0–100
 * @param {number} params.preferredLightness - Lightness to stay closest to, 0–100 (OkLr)
 * @param {number} [params.minLightness] - Lowest lightness allowed
 * @param {number} [params.maxLightness] - Highest lightness allowed
 * @returns {string} - hex
 */
export const genColorAtHueAndChroma = ({
    hue,
    chroma,
    preferredLightness,
    minLightness = 0,
    maxLightness = 100,
}) => {
    const startLightness = Math.min(
        maxLightness,
        Math.max(minLightness, preferredLightness),
    );
    let mostVivid;

    for (let distance = 0; distance <= 100; distance += 1) {
        const lightnesses = [
            startLightness - distance,
            startLightness + distance,
        ];

        for (const lightness of lightnesses) {
            if (lightness >= minLightness && lightness <= maxLightness) {
                const hex = convertColorToHex({
                    l: lightness,
                    c: chroma,
                    h: hue,
                });
                const { c: shownChroma } = convertColorToLCH(hex);

                if (shownChroma >= chroma - COLOR_FAMILY_CHROMA_TOLERANCE) {
                    return hex;
                }

                if (!mostVivid || shownChroma > mostVivid.chroma) {
                    mostVivid = { hex, chroma: shownChroma };
                }
            }
        }
    }

    return mostVivid.hex;
};

/**
 * Turns a color around the OKLCH color wheel by a number of degrees,
 * keeping its chroma and staying as close to its lightness as the screen
 * allows (see genColorAtHueAndChroma). Every harmony color is made this
 * way. OKLCH is used because its hues are evenly spaced to the eye, so a
 * harmony's angles look the way they're meant to.
 * @param {string} hex
 * @param {number} degrees
 * @returns {string} - hex
 */
const genRotatedColor = (hex, degrees) => {
    const { l, c, h } = convertColorToLCH(getSanitizedHex(hex));

    return genColorAtHueAndChroma({
        hue: getShiftedHue(h, degrees),
        chroma: c,
        preferredLightness: l,
    });
};

export const getHuesForExistingColors = (existingColors) => {
    if (!existingColors) {
        return [];
    }

    return existingColors.map((color) => {
        const { h: hue } = convertColorToLCH(color);

        return hue;
    });
};

/**
 * Evenly spaced values between min and max, for spreading a number of colors
 * across a range. Values aren't rounded: rounding made neighbors land on the
 * same number once there were more colors than whole numbers in the range.
 * @param {number} [numberOfColors]
 * @param {boolean} [shouldReverse] - Return highest first
 * @param {number} [min]
 * @param {number} [max]
 * @returns {number[]}
 */
const generateColorAdjustmentIncrements = (
    numberOfColors = 1,
    shouldReverse = true,
    min = 1,
    max = 99,
) => {
    const step = (max - min) / (numberOfColors + 1);
    const increments = Array.from(
        { length: numberOfColors },
        (_, i) => min + (i + 1) * step,
    );

    if (!shouldReverse) {
        return increments;
    }

    return increments.reverse();
};

/**
 * Removes repeated colors, the base color itself, and pure black or white,
 * keeping the order.
 * Hex codes have a limited number of values, so when a color has little room
 * to change (a light color getting lighter, a dark one getting darker, a
 * gray getting grayer) neighboring steps round to the same code. Pure black
 * and white aren't shades or tints of anything; they're where every color
 * ends up. The base color is already in the palette, so it isn't a new
 * option either. Showing any of these would mean swatches that look
 * identical.
 * @param {string[]} colors - hex
 * @param {string} baseHex
 * @returns {string[]} - hex
 */
const getDistinctColors = (colors, baseHex) => {
    // Matches the lowercase, 6-digit form the generators return
    const normalizedBaseHex = convertColorToHex(baseHex, false);

    return [...new Set(colors)].filter(
        (color) =>
            color !== '#000000' &&
            color !== '#ffffff' &&
            color !== normalizedBaseHex,
    );
};

/**
 * Analogous: the two neighbors on either side of the base color.
 * @param {string} baseHex
 * @param {number} [offset] - Degrees between the base and each neighbor
 * @returns {string[]} - hex
 */
export const genAnalogousColors = (baseHex, offset = 30) => [
    genRotatedColor(baseHex, offset * -1),
    genRotatedColor(baseHex, offset),
];

/**
 * Monochromatic: the base color's hue and chroma at evenly spaced
 * lightnesses. Can return fewer colors than asked for; see
 * getDistinctColors.
 * @param {string} baseHex
 * @param {number} [numberOfColors]
 * @returns {string[]} - hex, lightest first
 */
export const genMonochromaticColors = (baseHex, numberOfColors = 1) => {
    if (numberOfColors < 1) {
        return [];
    }

    const sanitizedHex = getSanitizedHex(baseHex);
    const scale = genColorScale(sanitizedHex);

    return getDistinctColors(
        generateColorAdjustmentIncrements(numberOfColors).map((lightness) =>
            scale(lightness),
        ),
        sanitizedHex,
    );
};

/**
 * Triad: three colors evenly spaced around the wheel (120° apart).
 * @param {string} baseHex
 * @returns {string[]} - hex
 */
export const genTriadicColors = (baseHex) => [
    genRotatedColor(baseHex, -120),
    genRotatedColor(baseHex, 120),
];

/**
 * Complementary: the color opposite the base (180°).
 * @param {string} baseHex
 * @returns {string} - hex
 */
export const genComplementaryColor = (baseHex) => genRotatedColor(baseHex, 180);

/**
 * Split-complementary: the two neighbors of the base color's opposite.
 * @param {string} baseHex
 * @param {number} [offset] - Degrees between the opposite and each neighbor
 * @returns {string[]} - hex
 */
export const genSplitComplementaryColors = (baseHex, offset = 30) => [
    genRotatedColor(baseHex, 180 - offset),
    genRotatedColor(baseHex, 180 + offset),
];

/**
 * Square: four colors evenly spaced around the wheel (90° apart).
 * @param {string} baseHex
 * @returns {string[]} - hex
 */
export const genSquareColors = (baseHex) => [
    genRotatedColor(baseHex, 90),
    genRotatedColor(baseHex, 180),
    genRotatedColor(baseHex, 270),
];

/**
 * Tetradic (rectangle): two complementary pairs, the base's neighbors on
 * either side and their opposites. Keep offset under 90: at 90 the two pairs
 * land on the same hues.
 * @param {string} baseHex
 * @param {number} [offset] - Degrees between the base and each neighbor
 * @returns {string[]} - hex
 */
export const genTetradicColors = (baseHex, offset = 30) => [
    genRotatedColor(baseHex, offset * -1),
    genRotatedColor(baseHex, offset),
    genRotatedColor(baseHex, 180 - offset),
    genRotatedColor(baseHex, 180 + offset),
];

/**
 * Compound: the base color's opposite plus its two neighbors.
 * @param {string} baseHex
 * @param {number} [offset] - Degrees between the base and each neighbor
 * @returns {string[]} - hex
 */
export const genCompoundColors = (baseHex, offset = 30) => [
    genComplementaryColor(baseHex),
    ...genAnalogousColors(baseHex, offset),
];

/**
 * Tints, shades and tones: the base color mixed in steps toward white
 * (tints), black (shades) or a gray of the same lightness (tones). Can
 * return fewer colors than asked for; see getDistinctColors.
 * @param {string} baseHex
 * @param {number} [numberOfColors]
 * @param {string} [mode] - COLOR_HARMONIES.TINTS, SHADES or TONES
 * @returns {string[]} - hex
 */
const genTintsShadesTones = (
    baseHex,
    numberOfColors = 5,
    mode = COLOR_HARMONIES.SHADES,
) => {
    if (numberOfColors < 1) {
        return [];
    }

    const sanitizedHex = getSanitizedHex(baseHex);
    const baseLCH = convertColorToLCH(sanitizedHex);
    const grayColor = convertColorToHex({ ...baseLCH, c: 0 });
    const adjustmentIncrements =
        generateColorAdjustmentIncrements(numberOfColors);

    const targetColors = {
        [COLOR_HARMONIES.SHADES]: '#000000',
        [COLOR_HARMONIES.TONES]: grayColor,
        [COLOR_HARMONIES.TINTS]: '#ffffff',
    };
    const targetColor = targetColors[mode] ?? targetColors.TINTS;

    return getDistinctColors(
        adjustmentIncrements.map((amount) =>
            mixColors(sanitizedHex, targetColor, amount / 100),
        ),
        sanitizedHex,
    );
};

export const genColorShades = (baseHex, numberOfColors = 5) => {
    return genTintsShadesTones(baseHex, numberOfColors, COLOR_HARMONIES.SHADES);
};

export const genColorTints = (baseHex, numberOfColors = 5) => {
    return genTintsShadesTones(baseHex, numberOfColors, COLOR_HARMONIES.TINTS);
};

export const genColorTones = (baseHex, numberOfColors = 5) => {
    return genTintsShadesTones(baseHex, numberOfColors, COLOR_HARMONIES.TONES);
};

export const genHarmonyColors = (harmony, ops) => {
    const { baseHex, numberOfColors, offset } = ops ?? {};

    switch (harmony) {
        case COLOR_HARMONIES.COMPLEMENTARY:
            return [genComplementaryColor(baseHex)];
        case COLOR_HARMONIES.COMPOUND:
            return genCompoundColors(baseHex, offset);
        case COLOR_HARMONIES.MONOCHROMATIC:
            return genMonochromaticColors(baseHex, numberOfColors);
        case COLOR_HARMONIES.SHADES:
            return genColorShades(baseHex, numberOfColors);
        case COLOR_HARMONIES.SPLIT_COMPLEMENTARY:
            return genSplitComplementaryColors(baseHex, offset);
        case COLOR_HARMONIES.SQUARE:
            return genSquareColors(baseHex);
        case COLOR_HARMONIES.TETRADIC:
            return genTetradicColors(baseHex, offset);
        case COLOR_HARMONIES.TINTS:
            return genColorTints(baseHex, numberOfColors);
        case COLOR_HARMONIES.TONES:
            return genColorTones(baseHex, numberOfColors);
        case COLOR_HARMONIES.TRIAD:
            return genTriadicColors(baseHex);
        case COLOR_HARMONIES.ANALOGOUS:
        default:
            return genAnalogousColors(baseHex, offset);
    }
};

/**
 * Returns a copy of a ColorBrewer diverging palette, keyed by step.
 * Unknown palettes fall back to RdBu.
 * @param {string} palette - BREWER_DIVERGING_PALETTE value
 * @returns {Object<string, string>} - step ('01'…) => hex
 */
const genBrewerDivergingColors = (palette) => ({
    ...(BREWER_DIVERGING_COLORS[palette] ??
        BREWER_DIVERGING_COLORS[BREWER_DIVERGING_PALETTE.RDBU]),
});

/**
 * Returns a copy of a ColorBrewer qualitative palette, keyed by step.
 * Unknown palettes fall back to Set2.
 * @param {string} palette - BREWER_QUALITATIVE_PALETTE value
 * @returns {Object<string, string>} - step ('01'…) => hex
 */
const genBrewerQualitativeColors = (palette) => ({
    ...(BREWER_QUALITATIVE_COLORS[palette] ??
        BREWER_QUALITATIVE_COLORS[BREWER_QUALITATIVE_PALETTE.SET2]),
});

/**
 * Returns a copy of a ColorBrewer sequential palette, keyed by step.
 * Unknown palettes fall back to Blues.
 * @param {string} palette - BREWER_SEQUENTIAL_PALETTE value
 * @returns {Object<string, string>} - step ('01'…) => hex
 */
const genBrewerSequentialColors = (palette) => ({
    ...(BREWER_SEQUENTIAL_COLORS[palette] ??
        BREWER_SEQUENTIAL_COLORS[BREWER_SEQUENTIAL_PALETTE.BLUES]),
});

export const genBrewerColors = (category, palette) => {
    const { DIVERGING, QUALITATIVE, SEQUENTIAL } = DATA_VIS_CATEGORY;

    switch (category) {
        case DIVERGING:
            return genBrewerDivergingColors(palette);
        case QUALITATIVE:
            return genBrewerQualitativeColors(palette);
        case SEQUENTIAL:
            return genBrewerSequentialColors(palette);
        default:
            return [];
    }
};
