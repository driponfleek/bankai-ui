export const CONTRAST_RATIO_TEXT = {
    AA: 4.5,
    AAA: 7,
};
export const CONTRAST_RATIO_NON_TEXT = 3;

// In order to be valid, a hex must:
// 1. Start with a hash symbol
// 2. Have 3 or 6 characters following the hash when not using alpha
// 3. Have 4 or 8 characters following the hash when using alpha
// 4. Have each character range between 0 - 9 or A - F
export const VALID_HEX_REGEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
export const VALID_HEX_WITH_ALPHA_REGEX = /^#([0-9a-f]{4}|[0-9a-f]{8})$/i;

export const COLOR_HARMONIES = {
    ANALOGOUS: 'ANALOGOUS',
    COMPLEMENTARY: 'COMPLEMENTARY',
    COMPOUND: 'COMPOUND',
    MONOCHROMATIC: 'MONOCHROMATIC',
    SHADES: 'SHADES',
    SPLIT_COMPLEMENTARY: 'SPLIT_COMPLEMENTARY',
    SQUARE: 'SQUARE',
    TETRADIC: 'TETRADIC', // AKA RECTANGLE
    TINTS: 'TINTS',
    TONES: 'TONES',
    TRIAD: 'TRIAD',
};

/**
 * Raw OKLCH chroma that CSS treats as 100%. Raw chroma runs from 0 to about
 * 0.4, so this library shows it as 0–100 to match lightness and converts
 * with this value (defined by CSS Color 4).
 * @type {number}
 */
export const OKLCH_CHROMA_AT_100_PERCENT = 0.4;

/**
 * Binary search steps used when reducing chroma to fit sRGB.
 * @type {number}
 */
export const CHROMA_SEARCH_STEPS = 24;

/**
 * Color object formats, keyed by the object's channel keys sorted
 * alphabetically with alpha (a) excluded.
 * @type {Object<string, 'oklch'|'hsl'|'rgb'>}
 */
export const COLOR_OBJECT_FORMATS = { chl: 'oklch', hls: 'hsl', bgr: 'rgb' };

/**
 * culori color returned when a color input can't be recognized (black).
 * @type {{mode: 'rgb', r: number, g: number, b: number}}
 */
export const FALLBACK_CULORI_COLOR = { mode: 'rgb', r: 0, g: 0, b: 0 };
