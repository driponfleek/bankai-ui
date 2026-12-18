import { formatHex } from 'culori';
import {
    convertColorToHex,
    convertColorToLCH,
} from '../utils/colorFormatConversionUtils';

/**
 * Seeds the library actually uses, plus colors that are hard to scale: very
 * vivid ones (they don't fit on screen at most lightnesses) and grays.
 * @type {string[]}
 */
export const NAMED_SEEDS = [
    '#d7dde4', // neutral seed
    '#0171b2', // brand
    '#0092d6', // primary
    '#ae4652', // error
    '#00d3a6', // affirmative
    '#f2b705', // cautionary
    '#cd609a', // accent primary
    '#0000ff',
    '#ff0000',
    '#00ff00',
    '#ffff00',
    '#00ffff',
    '#ff00ff',
    '#808080',
    '#ffffff',
    '#000000',
];

/**
 * Builds seed colors spread across the color wheel.
 * @param {Object} params
 * @param {number} params.hueStep - Degrees between hues
 * @param {number[]} params.chromas - OKLCH chroma values (0–0.4)
 * @param {number[]} params.lightnesses - OKLCH lightness values (0–1)
 * @returns {string[]} - hex, without duplicates
 */
export const genSeedGrid = ({ hueStep, chromas, lightnesses }) => {
    const seeds = [];

    for (let hue = 0; hue < 360; hue += hueStep) {
        chromas.forEach((chroma) => {
            lightnesses.forEach((lightness) => {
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
};

/**
 * @param {number} start
 * @param {number} end
 * @param {number} step
 * @returns {number[]} - From start to end, inclusive
 */
export const genRange = (start, end, step) => {
    const values = [];

    for (let value = start; value <= end; value += step) {
        values.push(value);
    }

    return values;
};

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
 * The most chroma the screen can show for a hue at any lightness.
 * @param {number} hue
 * @returns {number}
 */
export const getMaxShowableChroma = (hue) => {
    let max = 0;

    for (let lightness = 0; lightness <= 100; lightness += 1) {
        const { c } = convertColorToLCH(
            convertColorToHex({ l: lightness, c: 100, h: hue }),
        );

        max = Math.max(max, c);
    }

    return max;
};
