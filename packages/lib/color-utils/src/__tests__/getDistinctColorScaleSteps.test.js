import { getDistinctColorScaleSteps } from '../utils/colorDataUtils';
import { convertColorToLCH } from '../utils/colorFormatConversionUtils';
import {
    COLOR_SCALE_LIGHTNESS_TOLERANCE,
    HIDDEN_COLOR_STEP_REASONS,
} from '../const/colorConst';
import {
    NAMED_SEEDS,
    genRange,
    genSeedGrid,
} from '../mock-data/colorTestMockData';

const SEEDS = [
    ...NAMED_SEEDS,
    ...genSeedGrid({
        hueStep: 30,
        chromas: [0, 0.01, 0.06, 0.15, 0.3],
        lightnesses: [0.4, 0.7, 0.92],
    }),
];

describe('getDistinctColorScaleSteps', () => {
    it('should give every shown step the lightness its number says', () => {
        SEEDS.forEach((seed) => {
            const { visible } = getDistinctColorScaleSteps({
                hex: seed,
                lightnessValues: genRange(1, 99, 1),
            });

            visible.forEach(({ lightness, hex }) => {
                expect(
                    Math.abs(convertColorToLCH(hex).l - lightness),
                ).toBeLessThanOrEqual(COLOR_SCALE_LIGHTNESS_TOLERANCE);
            });
        });
    });

    it('should keep every core neutral step (0–100 in steps of 2) for any seed', () => {
        SEEDS.forEach((seed) => {
            const { hidden } = getDistinctColorScaleSteps({
                hex: seed,
                lightnessValues: genRange(0, 100, 2),
            });

            expect(hidden).toEqual([]);
        });
    });

    it('should keep pure black and white at 0 and 100', () => {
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

    it('should keep the step closest to the real lightness when steps share a color', () => {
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
