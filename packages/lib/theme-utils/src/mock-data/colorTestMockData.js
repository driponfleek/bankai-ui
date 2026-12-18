import {
    convertColorToHex,
    convertColorToLCH,
} from '@driponfleek/bankai-lib-color-utils';
import { formatHex } from 'culori';

/**
 * Brand colors across the color wheel, from gray to vivid.
 * @type {string[]}
 */
export const BRAND_SEEDS = (() => {
    const seeds = [];

    for (let hue = 0; hue < 360; hue += 45) {
        [0, 0.03, 0.1, 0.18].forEach((chroma) => {
            [0.45, 0.65, 0.85].forEach((lightness) => {
                seeds.push(
                    formatHex({
                        mode: 'oklch',
                        l: lightness,
                        c: chroma,
                        h: hue,
                    }),
                );
            });
        });
    }

    return [...new Set(seeds)];
})();

/**
 * Neutral seeds for theme tests: the default cold gray, a plain gray and a
 * warm gray.
 * @type {string[]}
 */
export const NEUTRAL_SEEDS = ['#d7dde4', '#808080', '#e4dbd7'];

/**
 * @param {number} a - Degrees
 * @param {number} b - Degrees
 * @returns {number} - Shortest distance around the color wheel
 */
export const getHueDistance = (a, b) => {
    const difference = Math.abs(a - b) % 360;

    return Math.min(difference, 360 - difference);
};

/**
 * The most chroma the screen can show for a hue within a lightness range.
 * @param {number} hue
 * @param {{min: number, max: number}} lightness
 * @returns {number}
 */
export const getMaxShowableChroma = (hue, lightness) => {
    let max = 0;

    for (let l = lightness.min; l <= lightness.max; l += 1) {
        const { c } = convertColorToLCH(
            convertColorToHex({ l, c: 100, h: hue }),
        );

        max = Math.max(max, c);
    }

    return max;
};

/**
 * @param {*} value
 * @returns {boolean} - Whether the value is a plain hex color
 */
export const getIsHex = (value) =>
    typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
