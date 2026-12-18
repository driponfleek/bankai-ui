import {
    convertColorToLCH,
    COLOR_FAMILY_CHROMA_TOLERANCE,
} from '@driponfleek/bankai-lib-color-utils';
import { generateNeutralSeed, PALETTE_NEUTRAL_SEED } from '../../index';
import { BRAND_SEEDS, getHueDistance } from '../mock-data/colorTestMockData';

describe('generateNeutralSeed', () => {
    it('should keep only a hint of chroma', () => {
        BRAND_SEEDS.forEach((brand) => {
            expect(
                convertColorToLCH(generateNeutralSeed(brand)).c,
            ).toBeLessThanOrEqual(
                PALETTE_NEUTRAL_SEED.maxChroma + COLOR_FAMILY_CHROMA_TOLERANCE,
            );
        });
    });

    it("should lean toward the brand's hue", () => {
        // Hue only means something once there's some chroma to carry it
        const pairsWithHue = BRAND_SEEDS.map((brand) => ({
            brandLCH: convertColorToLCH(brand),
            seedLCH: convertColorToLCH(generateNeutralSeed(brand)),
        })).filter(({ brandLCH, seedLCH }) => brandLCH.c > 2 && seedLCH.c > 2);

        expect(pairsWithHue.length).toBeGreaterThan(0);
        pairsWithHue.forEach(({ brandLCH, seedLCH }) => {
            expect(getHueDistance(seedLCH.h, brandLCH.h)).toBeLessThan(10);
        });
    });

    it('should match the default neutral seed for the default brand hue', () => {
        const { l, c } = convertColorToLCH(generateNeutralSeed('#0092d6'));

        expect(l).toBeCloseTo(PALETTE_NEUTRAL_SEED.lightness, 0);
        expect(c).toBeLessThanOrEqual(PALETTE_NEUTRAL_SEED.maxChroma + 1);
    });
});
