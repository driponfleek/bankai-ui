import { genColorVariantsWithMetadata } from '../utils/colorDataUtils';
import { NAMED_SEEDS, genSeedGrid } from '../mock-data/colorTestMockData';

const SEEDS = [
    ...NAMED_SEEDS,
    ...genSeedGrid({
        hueStep: 30,
        chromas: [0, 0.06, 0.3],
        lightnesses: [0.4, 0.92],
    }),
];

describe('genColorVariantsWithMetadata', () => {
    it.each([1, 2, 5])(
        'should never return two variants that are the same color (step %i)',
        (step) => {
            SEEDS.forEach((seed) => {
                const hexes = genColorVariantsWithMetadata({
                    hex: seed,
                    step,
                }).map(({ hex }) => hex);

                expect(new Set(hexes).size).toBe(hexes.length);
            });
        },
    );
});
