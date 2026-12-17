import { formatHex, interpolate } from 'culori';
import {
    convertColorToHex,
    convertColorToLCH,
    convertColorToHSL,
} from './colorFormatConversionUtils';
import { getSanitizedHex } from './dataSanitizerUtils';
import { COLOR_HARMONIES } from '../const/colorConst';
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
 * Mixes two colors in HSL.
 * @param {string} hex1
 * @param {string} hex2
 * @param {number} ratio - 0 returns hex1, 1 returns hex2
 * @returns {string} - hex
 */
const mixColors = (hex1, hex2, ratio) =>
    formatHex(interpolate([hex1, hex2], 'hsl')(ratio));

export const getHuesForExistingColors = (existingColors) => {
    if (!existingColors) {
        return [];
    }

    return existingColors.map((color) => {
        const { h: hue } = convertColorToLCH(color);

        return hue;
    });
};

const generateColorAdjustmentIncrements = (
    numberOfColors = 1,
    shouldReverse = true,
    min = 1,
    max = 99,
) => {
    const step = (max - min) / (numberOfColors + 1);
    const increments = Array.from({ length: numberOfColors }, (_, i) =>
        Math.round(min + (i + 1) * step),
    );

    if (!shouldReverse) {
        return increments;
    }

    return increments.reverse();
};

export const genAnalogousColors = (baseHex, offset = 30) => {
    const sanitizedHex = getSanitizedHex(baseHex);
    const baseHSL = convertColorToHSL(sanitizedHex);
    const { h: baseHue } = baseHSL;
    const color1Hue = getShiftedHue(baseHue, offset * -1);
    const color2Hue = getShiftedHue(baseHue, offset);

    return [
        convertColorToHex({ ...baseHSL, h: color1Hue }),
        convertColorToHex({ ...baseHSL, h: color2Hue }),
    ];
};

export const genMonochromaticColors = (baseHex, numberOfColors = 1) => {
    if (numberOfColors < 1) {
        return [];
    }

    const sanitizedHex = getSanitizedHex(baseHex);

    const baseHSL = convertColorToHSL(sanitizedHex);

    return generateColorAdjustmentIncrements(numberOfColors).map((lightness) =>
        convertColorToHex({ ...baseHSL, l: lightness / 100 }),
    );
};

export const genTriadicColors = (baseHex) => {
    const sanitizedHex = getSanitizedHex(baseHex);
    const baseHSL = convertColorToHSL(sanitizedHex);
    const { h: baseHue } = baseHSL;
    const color1Hue = getShiftedHue(baseHue, -120);
    const color2Hue = getShiftedHue(baseHue, 120);

    return [
        convertColorToHex({ ...baseHSL, h: color1Hue }),
        convertColorToHex({ ...baseHSL, h: color2Hue }),
    ];
};

export const genComplementaryColor = (baseHex) => {
    const sanitizedHex = getSanitizedHex(baseHex);
    const baseHSL = convertColorToHSL(sanitizedHex);
    const { h: baseHue } = baseHSL;

    return convertColorToHex({ ...baseHSL, h: getShiftedHue(baseHue, 180) });
};

export const genSplitComplementaryColors = (baseHex, offset = 30) => {
    const sanitizedHex = getSanitizedHex(baseHex);
    const complimentaryColor = genComplementaryColor(sanitizedHex);

    return genAnalogousColors(complimentaryColor, offset);
};

export const genSquareColors = (baseHex) => {
    const sanitizedHex = getSanitizedHex(baseHex);
    const baseHSL = convertColorToHSL(sanitizedHex);
    const { h: baseHue } = baseHSL;
    const color1Hue = getShiftedHue(baseHue, 90);
    const color2Hue = getShiftedHue(baseHue, 180);
    const color3Hue = getShiftedHue(baseHue, 270);

    return [
        convertColorToHex({ ...baseHSL, h: color1Hue }),
        convertColorToHex({ ...baseHSL, h: color2Hue }),
        convertColorToHex({ ...baseHSL, h: color3Hue }),
    ];
};

export const genTetradicColors = (baseHex) => {
    const sanitizedHex = getSanitizedHex(baseHex);
    const analogousColors = genAnalogousColors(sanitizedHex);

    return [
        ...analogousColors,
        genComplementaryColor(analogousColors[0]),
        genComplementaryColor(analogousColors[1]),
    ];
};

export const genCompoundColors = (baseHex, offset = 30) => {
    const sanitizedHex = getSanitizedHex(baseHex);
    const complimentaryColor = genComplementaryColor(sanitizedHex);
    const analogousColors = genAnalogousColors(sanitizedHex, offset);

    return [complimentaryColor, ...analogousColors];
};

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

    switch (mode) {
        case COLOR_HARMONIES.SHADES:
            return adjustmentIncrements.map((amount) =>
                mixColors(sanitizedHex, '#000000', amount / 100),
            );
        case COLOR_HARMONIES.TONES:
            return adjustmentIncrements.map((amount) =>
                mixColors(sanitizedHex, grayColor, amount / 100),
            );
        case COLOR_HARMONIES.TINTS:
        default:
            return adjustmentIncrements.map((amount) =>
                mixColors(sanitizedHex, '#ffffff', amount / 100),
            );
    }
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
            return genTetradicColors(baseHex);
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
