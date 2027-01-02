import { THEME_BUILDER_INITIAL_STATE } from '../../state/themeBuilderInitialState';

// Utils
import {
    getHasAnySettings,
    getResolvedSeed,
    getResolvedSeeds,
} from '../themeBuilderStateUtils';

// Constants
import { SEED_KEYS } from '../../const/themeBuilderConst';

import {
    mockAdjustedState,
    mockBrandColor,
    mockCompleteState,
    mockOtherColor,
    mockParentsOnlyState,
    mockSeedKeys,
    mockUnlinkedLinkState,
} from '../../mock-data/themeBuilderMockData';

describe('getResolvedSeed', () => {
    it('should return the seed’s own color when it has no "same as" link', () => {
        expect(getResolvedSeed(mockParentsOnlyState, mockSeedKeys.brand)).toBe(
            mockBrandColor,
        );
    });

    it('should follow a chain of "same as" links to the first seed', () => {
        expect(getResolvedSeed(mockParentsOnlyState, mockSeedKeys.link)).toBe(
            mockBrandColor,
        );
    });

    it('should use the seed’s own color when its "same as" link is off', () => {
        expect(getResolvedSeed(mockUnlinkedLinkState, mockSeedKeys.link)).toBe(
            mockOtherColor,
        );
    });

    it('should return undefined for an empty seed', () => {
        expect(
            getResolvedSeed(THEME_BUILDER_INITIAL_STATE, mockSeedKeys.brand),
        ).toBeUndefined();
    });
});

describe('getResolvedSeeds', () => {
    it('should return a color for every seed key', () => {
        expect(Object.keys(getResolvedSeeds(mockCompleteState))).toEqual(
            SEED_KEYS,
        );
    });
});

describe('getHasAnySettings', () => {
    it('should return false for the starting state', () => {
        expect(getHasAnySettings(THEME_BUILDER_INITIAL_STATE)).toBe(false);
    });

    it('should return true once a seed is set', () => {
        expect(getHasAnySettings(mockParentsOnlyState)).toBe(true);
    });

    it('should return true once a color is adjusted', () => {
        expect(getHasAnySettings(mockAdjustedState)).toBe(true);
    });
});
