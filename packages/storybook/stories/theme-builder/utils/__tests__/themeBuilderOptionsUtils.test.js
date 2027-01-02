import { COLOR_HARMONIES } from '@driponfleek/bankai-lib-color-utils';
import {
    getBrandSeedOptions,
    getDefaultShape,
    getHarmonyOptions,
    getShapeOptions,
    getStyleFamilyOptions,
} from '../themeBuilderOptionsUtils';
import {
    BRAND_TYPE_SEED_KEYS,
    CUT_SHAPES,
    RADIUS_SHAPES,
    STYLE_FAMILIES,
} from '../../const/themeBuilderConst';

describe('getHarmonyOptions', () => {
    it('should return one option per harmony, in order', () => {
        expect(getHarmonyOptions().map(({ id }) => id)).toEqual(
            Object.values(COLOR_HARMONIES),
        );
    });

    it('should label every option', () => {
        expect(getHarmonyOptions().every(({ text }) => text.length > 0)).toBe(
            true,
        );
    });
});

describe('getStyleFamilyOptions', () => {
    it('should return one option per style family, in order', () => {
        expect(getStyleFamilyOptions().map(({ id }) => id)).toEqual(
            Object.values(STYLE_FAMILIES),
        );
    });

    it('should label every option', () => {
        expect(
            getStyleFamilyOptions().every(({ text }) => text.length > 0),
        ).toBe(true);
    });
});

describe('getShapeOptions', () => {
    it('should return the radius shapes for a radius family', () => {
        expect(
            getShapeOptions(STYLE_FAMILIES.FLAT).map(({ id }) => id),
        ).toEqual(Object.values(RADIUS_SHAPES));
    });

    it('should return the cut patterns for Cyberpunk', () => {
        expect(
            getShapeOptions(STYLE_FAMILIES.CYBERPUNK).map(({ id }) => id),
        ).toEqual(Object.values(CUT_SHAPES));
    });

    it('should label every option', () => {
        expect(
            [
                ...getShapeOptions(STYLE_FAMILIES.FLAT),
                ...getShapeOptions(STYLE_FAMILIES.CYBERPUNK),
            ].every(({ text }) => text.length > 0),
        ).toBe(true);
    });
});

describe('getDefaultShape', () => {
    it('should start Bevel on None', () => {
        expect(getDefaultShape(STYLE_FAMILIES.BEVEL)).toBe(RADIUS_SHAPES.NONE);
    });

    it('should start Neubrutalism on Small', () => {
        expect(getDefaultShape(STYLE_FAMILIES.NEUBRUTALISM)).toBe(
            RADIUS_SHAPES.SMALL,
        );
    });

    it('should start Cyberpunk on a cut pattern', () => {
        expect(getDefaultShape(STYLE_FAMILIES.CYBERPUNK)).toBe(
            CUT_SHAPES.ALL_CORNERS,
        );
    });

    it('should start other families on Medium', () => {
        expect(getDefaultShape(STYLE_FAMILIES.FLAT)).toBe(RADIUS_SHAPES.MEDIUM);
    });
});

describe('getBrandSeedOptions', () => {
    it('should return one option per brand-type seed, in order', () => {
        expect(getBrandSeedOptions().map(({ id }) => id)).toEqual(
            BRAND_TYPE_SEED_KEYS,
        );
    });

    it('should label every option', () => {
        expect(getBrandSeedOptions().every(({ text }) => !!text)).toBe(true);
    });
});
