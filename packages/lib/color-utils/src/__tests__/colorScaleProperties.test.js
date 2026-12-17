/**
 * Property tests for color scales.
 *
 * These check rules every generated color must follow, for many seed colors,
 * instead of comparing against hand-picked hex values. That way a change to
 * the engine can't quietly break a scale for colors nobody looked at.
 */
import { converter, differenceCiede2000, formatHex } from 'culori';
import { genColorScale } from '../utils/colorPaletteUtils';
import { convertColorToLCH } from '../utils/colorFormatConversionUtils';
import {
    genColorVariantsWithMetadata,
    getDistinctColorScaleSteps,
    getHiddenColorVariants,
} from '../utils/colorDataUtils';
import {
    COLOR_SCALE_LIGHTNESS_TOLERANCE,
    HIDDEN_COLOR_STEP_REASONS,
} from '../const/colorConst';

const getVisibleDifference = differenceCiede2000();
const toOklch = converter('oklch');

/**
 * Seeds the library actually uses, plus colors that are hard to scale:
 * very vivid ones (they don't fit on screen at most lightnesses) and grays.
 * @type {string[]}
 */
const NAMED_SEEDS = [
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
 * A spread of seeds across every hue (every 30°), from gray to very vivid.
 * @type {string[]}
 */
const GRID_SEEDS = [];

for (let hue = 0; hue < 360; hue += 30) {
    [0, 0.01, 0.06, 0.15, 0.3].forEach((chroma) => {
        [0.4, 0.7, 0.92].forEach((lightness) => {
            GRID_SEEDS.push(
                formatHex({ mode: 'oklch', l: lightness, c: chroma, h: hue }),
            );
        });
    });
}

const SEEDS = [...new Set([...NAMED_SEEDS, ...GRID_SEEDS])];

/**
 * @param {number} start
 * @param {number} end
 * @param {number} step
 * @returns {number[]}
 */
const range = (start, end, step) => {
    const values = [];

    for (let value = start; value <= end; value += step) {
        values.push(value);
    }

    return values;
};

const VARIANT_STEPS_OF_1 = range(1, 99, 1);
const CORE_NEUTRAL_STEPS = range(0, 100, 2);

describe('color scale properties', () => {
    it('gives every shown step the lightness its number says', () => {
        SEEDS.forEach((seed) => {
            const { visible } = getDistinctColorScaleSteps({
                hex: seed,
                lightnessValues: VARIANT_STEPS_OF_1,
            });

            visible.forEach(({ lightness, hex }) => {
                const difference = Math.abs(
                    convertColorToLCH(hex).l - lightness,
                );

                expect(difference).toBeLessThanOrEqual(
                    COLOR_SCALE_LIGHTNESS_TOLERANCE,
                );
            });
        });
    });

    it('keeps every step the same hue as its seed, as far as anyone can see', () => {
        SEEDS.forEach((seed) => {
            const seedLCH = convertColorToLCH(seed);

            // Grays have no meaningful hue to keep
            if (seedLCH.c < 1) {
                return;
            }

            const scale = genColorScale(seed);
            const seedHue = toOklch(seed).h;

            VARIANT_STEPS_OF_1.forEach((lightness) => {
                const step = toOklch(scale(lightness));

                // Black and white have no hue at all
                if (step.h === undefined) {
                    return;
                }

                // Compare the step with itself turned to the seed's hue. The
                // difference is how far the hue drifted, measured as visible
                // difference: under 1 can't be seen.
                const drift = getVisibleDifference(step, {
                    ...step,
                    h: seedHue,
                });

                expect(drift).toBeLessThan(1);
            });
        });
    });

    it('never shows two variants that are the same color', () => {
        SEEDS.forEach((seed) => {
            [1, 2, 5].forEach((step) => {
                const hexes = genColorVariantsWithMetadata({
                    hex: seed,
                    step,
                }).map(({ hex }) => hex);

                expect(new Set(hexes).size).toBe(hexes.length);
            });
        });
    });

    it('keeps every core neutral step (0–100 in steps of 2) for any seed', () => {
        SEEDS.forEach((seed) => {
            const { hidden } = getDistinctColorScaleSteps({
                hex: seed,
                lightnessValues: CORE_NEUTRAL_STEPS,
            });

            expect(hidden).toEqual([]);
        });
    });
});

describe('hidden variants', () => {
    it('hides step 1 of a gray because it comes out pure black', () => {
        expect(getHiddenColorVariants({ hex: '#808080', step: 1 })).toEqual([
            {
                lightness: 1,
                hex: '#000000',
                reason: HIDDEN_COLOR_STEP_REASONS.PURE_BLACK,
            },
        ]);
    });

    it('hides nothing for the neutral seed', () => {
        expect(getHiddenColorVariants({ hex: '#d7dde4', step: 1 })).toEqual([]);
    });

    it('keeps pure black and white at 0 and 100', () => {
        const { visible, hidden } = getDistinctColorScaleSteps({
            hex: '#d7dde4',
            lightnessValues: [100, 0],
        });

        expect(visible).toEqual([
            { lightness: 100, hex: '#ffffff' },
            { lightness: 0, hex: '#000000' },
        ]);
        expect(hidden).toEqual([]);
    });

    it('keeps the step closest to the real lightness when steps share a color', () => {
        // All three round to #161616, whose real lightness is about 9.93
        const { visible, hidden } = getDistinctColorScaleSteps({
            hex: '#808080',
            lightnessValues: [10.1, 10, 9.9],
        });

        expect(visible).toEqual([{ lightness: 9.9, hex: '#161616' }]);
        expect(hidden).toEqual([
            {
                lightness: 10.1,
                hex: '#161616',
                reason: HIDDEN_COLOR_STEP_REASONS.DUPLICATE,
                sameAs: 9.9,
            },
            {
                lightness: 10,
                hex: '#161616',
                reason: HIDDEN_COLOR_STEP_REASONS.DUPLICATE,
                sameAs: 9.9,
            },
        ]);
    });
});

describe('OkLr lightness', () => {
    it('puts black and white at 0 and 100', () => {
        expect(convertColorToLCH('#000000').l).toBeCloseTo(0, 5);
        expect(convertColorToLCH('#ffffff').l).toBeCloseTo(100, 5);
    });

    it('spreads dark shades out instead of squeezing them near 0', () => {
        // Plain OKLCH would make lightness 10 #030303, nearly black
        expect(genColorScale('#808080')(10)).toBe('#161616');
    });

    it('converts lightness in and out without drifting', () => {
        range(0, 100, 5).forEach((lightness) => {
            const hex = genColorScale('#808080')(lightness);

            expect(
                Math.abs(convertColorToLCH(hex).l - lightness),
            ).toBeLessThanOrEqual(COLOR_SCALE_LIGHTNESS_TOLERANCE);
        });
    });
});
