import { converter, formatHex, formatHex8, inGamut, parse } from 'culori';
import {
    CHROMA_SEARCH_STEPS,
    COLOR_OBJECT_FORMATS,
    FALLBACK_CULORI_COLOR,
    OKLCH_CHROMA_AT_100_PERCENT,
} from '../const/colorConst';

const toOklch = converter('oklch');
const toRgb = converter('rgb');
const toHsl = converter('hsl');
const toHsv = converter('hsv');
const getIsInSRGB = inGamut('rgb');

/**
 * Fits an OKLCH color into sRGB, the range of colors screens can show.
 * OKLCH can describe colors more vivid than any screen can display. Converting
 * one straight to hex clips each channel separately, which shifts its hue
 * (a strong blue can turn cyan). Lowering only the chroma (vividness) keeps
 * the color's lightness and hue, so scale steps stay true to their names.
 * Colors already in sRGB are returned unchanged.
 * @param {{mode: 'oklch', l: number, c: number, h: number, alpha?: number}} oklchColor - culori OKLCH color
 * @returns {{mode: 'oklch', l: number, c: number, h: number, alpha?: number}}
 */
const reduceChromaToFitSRGB = (oklchColor) => {
    if (getIsInSRGB(oklchColor)) {
        return oklchColor;
    }

    let fittingChroma = 0;
    let tooMuchChroma = oklchColor.c;

    for (let step = 0; step < CHROMA_SEARCH_STEPS; step += 1) {
        const chroma = (fittingChroma + tooMuchChroma) / 2;

        if (getIsInSRGB({ ...oklchColor, c: chroma })) {
            fittingChroma = chroma;
        } else {
            tooMuchChroma = chroma;
        }
    }

    return { ...oklchColor, c: fittingChroma };
};

/**
 * Identifies a color object's format from its channel keys. Alpha (a) is
 * optional and ignored; any other key set is unrecognized.
 * @param {object} color - { l, c, h }, { h, s, l } or { r, g, b }
 * @returns {'oklch'|'hsl'|'rgb'|undefined}
 */
const getColorObjectFormat = (color) =>
    COLOR_OBJECT_FORMATS[
        Object.keys(color)
            .filter((key) => key !== 'a')
            .sort()
            .join('')
    ];

/**
 * Converts any supported color input to a culori color object.
 * Unrecognized input returns black.
 * @param {string|object} color - CSS color string, { r, g, b, a? } (0–255), { h, s, l, a? } (s and l 0–1) or { l, c, h, a? } (OKLCH, l and c 0–100)
 * @returns {object} - culori color with a mode
 */
const toCuloriColor = (val) => {
    if (typeof val === 'string') {
        return parse(val) ?? FALLBACK_CULORI_COLOR;
    }

    if (!val || typeof val !== 'object') {
        return FALLBACK_CULORI_COLOR;
    }

    switch (getColorObjectFormat(val)) {
        case 'oklch':
            return {
                mode: 'oklch',
                l: val.l / 100,
                c: (val.c / 100) * OKLCH_CHROMA_AT_100_PERCENT,
                h: val.h,
                alpha: val.a,
            };
        case 'hsl':
            return { mode: 'hsl', h: val.h, s: val.s, l: val.l, alpha: val.a };
        case 'rgb':
            return {
                mode: 'rgb',
                r: val.r / 255,
                g: val.g / 255,
                b: val.b / 255,
                alpha: val.a,
            };
        default:
            return FALLBACK_CULORI_COLOR;
    }
};

/**
 * Use to get the HSL format of a provided color.
 * @param {string|object} val
 * @param {boolean} isString - Use to return string instead of object
 * @returns {string|{h: number, s: number, l: number}} - s and l are 0–1
 */
export const convertColorToHSL = (val = '#000000', isString = false) => {
    const { h = 0, s = 0, l = 0 } = toHsl(toCuloriColor(val));

    return isString ? `hsl(${h}, ${s * 100}%, ${l * 100}%)` : { h, s, l };
};

/**
 * Use to get the OKLCH format of a provided color: lightness (l), chroma
 * (c, how vivid it is) and hue (h, in degrees). OKLCH is used because the
 * same lightness number looks equally light in every hue, which HSL and LCH
 * don't manage. l and c are returned as 0–100, the way CSS writes oklch()
 * percentages, instead of the raw 0–1 and 0–0.4.
 * @param {string|object} val
 * @param {boolean} isString - Use to return a CSS oklch() string instead of object
 * @returns {string|{l: number, c: number, h: number}}
 */
export const convertColorToLCH = (val = '#000000', isString = false) => {
    const { l: rawL = 0, c: rawC = 0, h = 0 } = toOklch(toCuloriColor(val));
    const l = rawL * 100;
    const c = (rawC / OKLCH_CHROMA_AT_100_PERCENT) * 100;

    return isString ? `oklch(${l}% ${c}% ${h})` : { l, c, h };
};

/**
 * Use to get the HSB (HSV) format of a provided color.
 * @param {string|object} val
 * @param {boolean} isString - Use to return string instead of object
 * @returns {string|{h: number, s: number, b: number}} - s and b are 0–1
 */
export const convertColorToHSB = (val = '#000000', isString = false) => {
    const { h = 0, s = 0, v: b = 0 } = toHsv(toCuloriColor(val));

    return isString ? `hsb(${h}, ${s * 100}%, ${b * 100}%)` : { h, s, b };
};

/**
 * Use to get the Hex format of a provided color. OKLCH input ({ l, c, h })
 * too vivid for a screen to show is toned down without shifting its hue
 * (see reduceChromaToFitSRGB).
 * Colors with transparency return an 8-digit hex unless shouldIncludeAlpha is false.
 * @param {string|object} val - Color string, { r, g, b, a } (0–255), { h, s, l } or { l, c, h }
 * @param {boolean} [shouldIncludeAlpha]
 * @returns {string}
 */
export const convertColorToHex = (
    val = { r: 0, g: 0, b: 0 },
    shouldIncludeAlpha = true,
) => {
    const color = toCuloriColor(val);
    const mappedColor =
        color.mode === 'oklch' ? reduceChromaToFitSRGB(color) : color;
    const hasTransparency = (mappedColor.alpha ?? 1) < 1;

    return shouldIncludeAlpha && hasTransparency
        ? formatHex8(mappedColor)
        : formatHex(mappedColor);
};

/**
 * Use to get the RGB format of a provided color.
 * @param {string|object} val
 * @param {boolean} isString - Use to return string instead of object
 * @returns {string|{r: number, g: number, b: number, a?: number}} - r, g and b are 0–255
 */
export const convertColorToRGB = (val = '#000000', isString = false) => {
    const { r: rawR, g: rawG, b: rawB, alpha } = toRgb(toCuloriColor(val));
    const [r, g, b] = [rawR, rawG, rawB].map((channel) =>
        Math.round(Math.min(Math.max(channel, 0), 1) * 255),
    );
    const a = alpha ?? 1;

    return isString
        ? `rgb${a < 1 ? 'a' : ''}(${r}, ${g}, ${b}${a < 1 ? `, ${a}` : ''})`
        : { r, g, b, ...(a < 1 && { a }) };
};

/**
 * Use to convert hex value that need alpha transperancy to RGBA
 * @param {*} val
 * @param {number} alpha - alpha transparency (0 - 1)
 * @param {boolean} isString - When true will return rgba string instead of object
 * @returns string if isString is true, otherwise object { r, g, b, a }
 */
export const convertColorToRGBA = (
    val = '#000000',
    alpha = 1,
    isString = false,
) => {
    const { r, g, b } = convertColorToRGB(val);

    return convertColorToRGB({ r, g, b, a: alpha }, isString);
};

/**
 * Use to get the alpha transparency of a provided color.
 * @param {string|object} val
 * @returns {number} - 0–1
 */
export const getColorAlpha = (val = '#000000') => {
    return toCuloriColor(val).alpha ?? 1;
};
