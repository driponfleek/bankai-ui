import { converter, differenceCiede2000 } from 'culori';
import { genColorScale } from '../utils/colorPaletteUtils';
import { convertColorToLCH } from '../utils/colorFormatConversionUtils';
import { COLOR_SCALE_LIGHTNESS_TOLERANCE } from '../const/colorConst';
import {
    NAMED_SEEDS,
    genRange,
    genSeedGrid,
} from '../mock-data/colorTestMockData';

const getVisibleDifference = differenceCiede2000();
const toOklch = converter('oklch');
const SEEDS = [
    ...NAMED_SEEDS,
    ...genSeedGrid({
        hueStep: 30,
        chromas: [0.01, 0.06, 0.15, 0.3],
        lightnesses: [0.4, 0.7, 0.92],
    }),
];

describe('genColorScale', () => {
    it('should keep every step the same hue as its seed, as far as anyone can see', () => {
        SEEDS.forEach((seed) => {
            // Grays have no meaningful hue to keep
            if (convertColorToLCH(seed).c < 1) {
                return;
            }

            const scale = genColorScale(seed);
            const seedHue = toOklch(seed).h;

            genRange(1, 99, 1).forEach((lightness) => {
                const step = toOklch(scale(lightness));

                // Black and white have no hue at all
                if (step.h === undefined) {
                    return;
                }

                // Compare the step with itself turned to the seed's hue. The
                // difference is how far the hue drifted, measured as visible
                // difference: under 1 can't be seen.
                expect(
                    getVisibleDifference(step, { ...step, h: seedHue }),
                ).toBeLessThan(1);
            });
        });
    });

    it('should spread dark shades out instead of squeezing them near 0', () => {
        // Plain OKLCH lightness would make 10 #030303, nearly black
        expect(genColorScale('#808080')(10)).toBe('#161616');
    });

    it('should give back the lightness it was asked for', () => {
        genRange(0, 100, 5).forEach((lightness) => {
            const hex = genColorScale('#808080')(lightness);

            expect(
                Math.abs(convertColorToLCH(hex).l - lightness),
            ).toBeLessThanOrEqual(COLOR_SCALE_LIGHTNESS_TOLERANCE);
        });
    });
});
