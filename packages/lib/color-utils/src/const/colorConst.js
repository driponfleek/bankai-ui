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
 * Constants for Björn Ottosson's lightness "toe" (OkLr), which turns OKLCH
 * lightness into the lightness this library reports and builds scales from.
 * Plain OKLCH lightness squeezes dark shades into the bottom of the scale:
 * its lightness 10 is #030303, nearly black, and 2–5 are all #000000. The
 * toe spreads them back out so the numbers line up with how light colors
 * look (and with CIELab, which the library used before): 10 becomes about
 * #161616 and 50 a true middle gray. Light colors barely change. Values are
 * from Ottosson's "Two new color spaces for color picking" (2021).
 * @type {{K1: number, K2: number, K3: number}}
 */
export const OKLR_TOE = {
    K1: 0.206,
    K2: 0.03,
    K3: (1 + 0.206) / (1 + 0.03),
};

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

/**
 * How far a color's real lightness may be from the step it's named for
 * (lightness runs 0–100). Hex codes can't hit every lightness exactly, so a
 * step usually lands a little off; within 1, the difference can't be seen.
 * Further off than that, the step's number would describe the wrong color.
 * @type {number}
 */
export const COLOR_SCALE_LIGHTNESS_TOLERANCE = 1;

/**
 * Why a step in a color scale was hidden. Hex codes only have 256 levels per
 * channel, and near black those levels are far apart to the eye, so very
 * dark steps run out of codes:
 * - PURE_BLACK / PURE_WHITE: the step came out as #000000 or #ffffff, which
 *   are really lightness 0 and 100, not the step's own number.
 * - DUPLICATE: several steps rounded to the same hex code. The step whose
 *   number is closest to that code's real lightness is kept.
 * - INACCURATE_LIGHTNESS: the hex code's real lightness is further from the
 *   step's number than COLOR_SCALE_LIGHTNESS_TOLERANCE.
 * @type {{PURE_BLACK: string, PURE_WHITE: string, DUPLICATE: string, INACCURATE_LIGHTNESS: string}}
 */
export const HIDDEN_COLOR_STEP_REASONS = {
    PURE_BLACK: 'PURE_BLACK',
    PURE_WHITE: 'PURE_WHITE',
    DUPLICATE: 'DUPLICATE',
    INACCURATE_LIGHTNESS: 'INACCURATE_LIGHTNESS',
};

/**
 * How much less vivid (chroma, 0–100) a generated palette color may be than
 * the chroma it was asked for and still count as a match. Chroma is read
 * back from a hex code, which rounds a little, so an exact match is rarely
 * possible; a difference of 1 can't be seen.
 * @type {number}
 */
export const COLOR_FAMILY_CHROMA_TOLERANCE = 1;
