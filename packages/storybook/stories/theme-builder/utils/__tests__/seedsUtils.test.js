import { THEME_BUILDER_INITIAL_STATE } from '../../state/themeBuilderInitialState';

// Utils
import {
    genAutoMappedSeeds,
    getAreSeedsComplete,
    getAutoMapText,
    getMappableSeedNames,
    genSeedColorOptions,
    getIsSeedFieldShown,
    getIsSeedSet,
    getSeedCounts,
    getSeedFieldKeys,
} from '../seedsUtils';

import {
    mockAdjustedHex,
    mockAdjustedState,
    mockBrandColor,
    mockCompleteState,
    mockNeutralColor,
    mockParentsOnlyState,
    mockSeedKeys,
    mockStatusColors,
    mockUnlinkedLinkState,
} from '../../mock-data/themeBuilderMockData';

describe('getSeedFieldKeys', () => {
    it('should list the 14 seeds with fields', () => {
        expect(getSeedFieldKeys().length).toBe(14);
    });
});

describe('getIsSeedFieldShown', () => {
    it('should hide a seed following another', () => {
        expect(
            getIsSeedFieldShown(THEME_BUILDER_INITIAL_STATE, mockSeedKeys.link),
        ).toBe(false);
    });

    it('should show a seed whose option is off', () => {
        expect(
            getIsSeedFieldShown(mockUnlinkedLinkState, mockSeedKeys.link),
        ).toBe(true);
    });

    it('should show a seed with no option', () => {
        expect(
            getIsSeedFieldShown(
                THEME_BUILDER_INITIAL_STATE,
                mockSeedKeys.brand,
            ),
        ).toBe(true);
    });
});

describe('getIsSeedSet', () => {
    it('should be true for a seed following a set seed', () => {
        expect(getIsSeedSet(mockParentsOnlyState, mockSeedKeys.link)).toBe(
            true,
        );
    });

    it('should be false for an empty seed', () => {
        expect(
            getIsSeedSet(THEME_BUILDER_INITIAL_STATE, mockSeedKeys.brand),
        ).toBe(false);
    });
});

describe('getSeedCounts', () => {
    it('should count every seed as empty at the start', () => {
        expect(getSeedCounts(THEME_BUILDER_INITIAL_STATE)).toEqual({
            total: 14,
            empty: 14,
            mappable: 9,
            manual: 5,
        });
    });

    it('should count seeds following a set seed as set', () => {
        expect(getSeedCounts(mockParentsOnlyState).mappable).toBe(3);
    });

    it('should count nothing empty when every seed is set', () => {
        expect(getSeedCounts(mockCompleteState).empty).toBe(0);
    });
});

describe('getAreSeedsComplete', () => {
    it('should return false while any seed is empty', () => {
        expect(getAreSeedsComplete(mockParentsOnlyState)).toBe(false);
    });

    it('should return true when every seed has a color', () => {
        expect(getAreSeedsComplete(mockCompleteState)).toBe(true);
    });
});

describe('genAutoMappedSeeds', () => {
    it('should use the base color for Brand when it is empty', () => {
        expect(
            genAutoMappedSeeds({
                state: THEME_BUILDER_INITIAL_STATE,
                statusColors: mockStatusColors,
                neutralColor: mockNeutralColor,
            })[mockSeedKeys.brand],
        ).toBe(THEME_BUILDER_INITIAL_STATE.palette.baseColor);
    });

    it("should have Link follow the user's Brand", () => {
        expect(
            genAutoMappedSeeds({
                state: mockParentsOnlyState,
                statusColors: mockStatusColors,
                neutralColor: mockNeutralColor,
            })[mockSeedKeys.link],
        ).toBe(mockBrandColor);
    });

    it('should use adjusted colors', () => {
        expect(
            genAutoMappedSeeds({
                state: mockAdjustedState,
                statusColors: mockStatusColors,
                neutralColor: mockNeutralColor,
            })[mockSeedKeys.error],
        ).toBe(mockAdjustedHex);
    });
});

describe('genSeedColorOptions', () => {
    it('should list the base, harmony, status and neutral colors', () => {
        expect(
            genSeedColorOptions({
                baseColor: mockBrandColor,
                harmonyColors: ['#00a3b6'],
                statusColors: mockStatusColors,
                neutralColor: mockNeutralColor,
            }).length,
        ).toBe(7);
    });

    it('should leave out invalid colors', () => {
        expect(genSeedColorOptions({ baseColor: '#12' }).length).toBe(0);
    });
});

describe('getAutoMapText', () => {
    it('should fill in the counts', () => {
        expect(
            getAutoMapText('empty', {
                total: 14,
                empty: 9,
                mappable: 4,
                manual: 5,
            }),
        ).toBe('9 of 14 Seeds Empty');
    });
});

describe('getMappableSeedNames', () => {
    it('should name every mappable seed', () => {
        expect(getMappableSeedNames().split(', ').length).toBe(9);
    });
});
