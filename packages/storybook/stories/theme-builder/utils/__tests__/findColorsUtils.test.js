import { COLOR_HARMONIES } from '@driponfleek/bankai-lib-color-utils';
import {
    genAdjustOptions,
    getAdjustedHex,
    getHarmonySuggestions,
    getLimitedSpread,
    getMaxSpread,
    getShouldShowNumberOfColors,
    getShouldShowSpread,
    getStatusSuggestions,
    getSuggestionGroups,
} from '../findColorsUtils';
import {
    ADJUST_LIGHTNESS_STEPS,
    STATUS_SUGGESTION_KEYS,
    SUGGESTION_GROUPS,
} from '../../const/themeBuilderConst';
import {
    mockAdjustedHex,
    mockBrandColor,
    mockErrorColor,
    mockGeneratedHex,
    mockOtherColor,
} from '../../mock-data/themeBuilderMockData';

const { ANALOGOUS, COMPLEMENTARY, MONOCHROMATIC, TETRADIC } = COLOR_HARMONIES;

describe('getShouldShowSpread', () => {
    it('should be true for a harmony with a spread', () => {
        expect(getShouldShowSpread(ANALOGOUS)).toBe(true);
    });

    it('should be false for a harmony without a spread', () => {
        expect(getShouldShowSpread(COMPLEMENTARY)).toBe(false);
    });
});

describe('getShouldShowNumberOfColors', () => {
    it('should be true for a harmony with a number of colors', () => {
        expect(getShouldShowNumberOfColors(MONOCHROMATIC)).toBe(true);
    });

    it('should be false for a harmony without a number of colors', () => {
        expect(getShouldShowNumberOfColors(ANALOGOUS)).toBe(false);
    });
});

describe('getMaxSpread', () => {
    it('should cap tetradic at 80', () => {
        expect(getMaxSpread(TETRADIC)).toBe(80);
    });

    it('should allow 150 for other harmonies', () => {
        expect(getMaxSpread(ANALOGOUS)).toBe(150);
    });
});

describe('getLimitedSpread', () => {
    it('should cap a spread above the harmony limit', () => {
        expect(getLimitedSpread(120, TETRADIC)).toBe(80);
    });

    it('should keep a spread within the harmony limit', () => {
        expect(getLimitedSpread(30, TETRADIC)).toBe(30);
    });
});

describe('getAdjustedHex', () => {
    it('should return the adjustment for an adjusted color', () => {
        expect(
            getAdjustedHex(mockGeneratedHex, {
                [mockGeneratedHex]: mockAdjustedHex,
            }),
        ).toBe(mockAdjustedHex);
    });

    it('should return the color when it has no adjustment', () => {
        expect(getAdjustedHex(mockGeneratedHex, {})).toBe(mockGeneratedHex);
    });
});

describe('genAdjustOptions', () => {
    it('should return at most one option per lightness step', () => {
        expect(genAdjustOptions(mockBrandColor).length).toBeLessThanOrEqual(
            ADJUST_LIGHTNESS_STEPS.length,
        );
    });

    it('should not repeat options', () => {
        const options = genAdjustOptions(mockBrandColor);

        expect(new Set(options).size).toBe(options.length);
    });
});

describe('getHarmonySuggestions', () => {
    it('should keep each generated color', () => {
        expect(
            getHarmonySuggestions([mockBrandColor, mockOtherColor]).map(
                ({ hex }) => hex,
            ),
        ).toEqual([mockBrandColor, mockOtherColor]);
    });

    it('should number the labels from one', () => {
        expect(getHarmonySuggestions([mockBrandColor])[0].label).toContain('1');
    });
});

describe('getStatusSuggestions', () => {
    it('should return one suggestion per status, in order', () => {
        expect(getStatusSuggestions({}).length).toBe(
            STATUS_SUGGESTION_KEYS.length,
        );
    });

    it('should use the color for each status', () => {
        expect(getStatusSuggestions({ error: mockErrorColor })[2].hex).toBe(
            mockErrorColor,
        );
    });
});

describe('getSuggestionGroups', () => {
    it('should list the harmony, status and neutral groups, in order', () => {
        expect(
            getSuggestionGroups({
                harmonyColors: [mockBrandColor],
                statusColors: {},
                neutralColor: mockOtherColor,
            }).map(({ group }) => group),
        ).toEqual([
            SUGGESTION_GROUPS.HARMONY,
            SUGGESTION_GROUPS.STATUS,
            SUGGESTION_GROUPS.NEUTRAL,
        ]);
    });

    it('should use the neutral color for the neutral group', () => {
        expect(
            getSuggestionGroups({
                harmonyColors: [],
                statusColors: {},
                neutralColor: mockOtherColor,
            })[2].suggestions[0].hex,
        ).toBe(mockOtherColor);
    });
});
