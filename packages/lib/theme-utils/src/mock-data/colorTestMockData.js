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

/**
 * Tinted canvases inside the usual lightness range (a cream light theme and
 * a navy dark theme), used to check that canvas overrides keep every
 * contrast guarantee.
 * @type {Object<string, {canvas: string, canvasAlt: string}>}
 */
export const CUSTOM_CANVASES = {
    light: { canvas: '#fdf6e3', canvasAlt: '#eee8d5' },
    dark: { canvas: '#002b36', canvasAlt: '#073642' },
    // Canvas-alt slightly lighter than the default (95 vs 94), which once let
    // the ghost button's hover text drop just below 4.5:1
    lightLighterAlt: { canvas: '#ffffff', canvasAlt: '#f1f1f1' },
};

/**
 * Seeds for checking that the Link seed themes links on its own: a purple
 * link next to a red primary, so the two can't be confused in results.
 * @type {{link: string, primary: string}}
 */
export const LINK_TEST_SEEDS = {
    link: '#8e44ad',
    primary: '#c0392b',
};

/**
 * A warm sand tint for the Canvas seed, far enough from the cool neutral
 * seed that canvases made from it are easy to tell apart.
 * @type {string}
 */
export const CANVAS_TEST_SEED = '#d9c7a0';
