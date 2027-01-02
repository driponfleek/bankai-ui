import themeBuilderReducer from '../themeBuilderReducer';
import { THEME_BUILDER_INITIAL_STATE } from '../themeBuilderInitialState';

// Constants
import { THEME_BUILDER_ACTIONS } from '../../const/themeBuilderActionTypesConst';
import { CUT_SHAPES, STYLE_FAMILIES } from '../../const/themeBuilderConst';

import {
    mockAdjustedHex,
    mockAdjustedState,
    mockBrandColor,
    mockGeneratedHex,
    mockOtherColor,
    mockParentsOnlyState,
    mockSeedKeys,
} from '../../mock-data/themeBuilderMockData';

const {
    ADJUST_COLOR,
    AUTO_MAP_SEEDS,
    IMPORT_SETTINGS,
    RESET,
    RESET_ADJUSTMENT,
    SET_BASE_COLOR,
    SET_COMPONENT_SEED,
    SET_PALETTE_INPUT,
    SET_SEED,
    SET_SEED_OPTION,
    SET_SETTING,
    SET_STYLE_FAMILY,
} = THEME_BUILDER_ACTIONS;

describe('themeBuilderReducer', () => {
    it('should set a setting', () => {
        const state = themeBuilderReducer(THEME_BUILDER_INITIAL_STATE, {
            type: SET_SETTING,
            payload: { key: 'shouldUnderlineLinks', value: true },
        });

        expect(state.settings.shouldUnderlineLinks).toBe(true);
    });

    it('should set the style family and its default shape', () => {
        const state = themeBuilderReducer(THEME_BUILDER_INITIAL_STATE, {
            type: SET_STYLE_FAMILY,
            payload: { value: STYLE_FAMILIES.CYBERPUNK },
        });

        expect(state.settings).toMatchObject({
            styleFamily: STYLE_FAMILIES.CYBERPUNK,
            shape: CUT_SHAPES.ALL_CORNERS,
        });
    });

    it('should set a palette input', () => {
        const state = themeBuilderReducer(THEME_BUILDER_INITIAL_STATE, {
            type: SET_PALETTE_INPUT,
            payload: { key: 'offset', value: 45 },
        });

        expect(state.palette.offset).toBe(45);
    });

    it('should clear adjustments when the base color changes', () => {
        const state = themeBuilderReducer(mockAdjustedState, {
            type: SET_BASE_COLOR,
            payload: { value: mockOtherColor },
        });

        expect(state.palette).toEqual({
            ...mockAdjustedState.palette,
            baseColor: mockOtherColor,
            adjustments: {},
        });
    });

    it('should keep adjustments when another palette input changes', () => {
        const state = themeBuilderReducer(mockAdjustedState, {
            type: SET_PALETTE_INPUT,
            payload: { key: 'harmony', value: 'COMPOUND' },
        });

        expect(state.palette.adjustments).toEqual(
            mockAdjustedState.palette.adjustments,
        );
    });

    it('should store an adjustment under the generated color it replaces', () => {
        const state = themeBuilderReducer(THEME_BUILDER_INITIAL_STATE, {
            type: ADJUST_COLOR,
            payload: { generatedHex: mockGeneratedHex, value: mockAdjustedHex },
        });

        expect(state.palette.adjustments).toEqual({
            [mockGeneratedHex]: mockAdjustedHex,
        });
    });

    it('should remove an adjustment when it is reset', () => {
        const state = themeBuilderReducer(mockAdjustedState, {
            type: RESET_ADJUSTMENT,
            payload: { generatedHex: mockGeneratedHex },
        });

        expect(state.palette.adjustments).toEqual({});
    });

    it('should set a seed', () => {
        const state = themeBuilderReducer(THEME_BUILDER_INITIAL_STATE, {
            type: SET_SEED,
            payload: { key: mockSeedKeys.brand, value: mockBrandColor },
        });

        expect(state.seeds[mockSeedKeys.brand]).toBe(mockBrandColor);
    });

    it('should auto-map only the seeds that are empty', () => {
        const state = themeBuilderReducer(mockParentsOnlyState, {
            type: AUTO_MAP_SEEDS,
            payload: {
                seeds: {
                    [mockSeedKeys.brand]: mockOtherColor,
                    [mockSeedKeys.primary]: mockOtherColor,
                },
            },
        });

        expect([
            state.seeds[mockSeedKeys.brand],
            state.seeds[mockSeedKeys.primary],
        ]).toEqual([mockBrandColor, mockOtherColor]);
    });

    it('should ignore auto-mapped keys that are not seeds', () => {
        const state = themeBuilderReducer(THEME_BUILDER_INITIAL_STATE, {
            type: AUTO_MAP_SEEDS,
            payload: { seeds: { notASeed: mockOtherColor } },
        });

        expect(state.seeds).toEqual(THEME_BUILDER_INITIAL_STATE.seeds);
    });

    it('should set a seed option', () => {
        const state = themeBuilderReducer(THEME_BUILDER_INITIAL_STATE, {
            type: SET_SEED_OPTION,
            payload: { key: 'isLinkSameAsPrimary', value: false },
        });

        expect(state.seedOptions.isLinkSameAsPrimary).toBe(false);
    });

    it('should set a component seed', () => {
        const state = themeBuilderReducer(THEME_BUILDER_INITIAL_STATE, {
            type: SET_COMPONENT_SEED,
            payload: { key: 'tabs', value: mockSeedKeys.brand },
        });

        expect(state.componentSeeds.tabs).toBe(mockSeedKeys.brand);
    });

    it('should fill keys missing from imported settings with defaults', () => {
        const state = themeBuilderReducer(mockAdjustedState, {
            type: IMPORT_SETTINGS,
            payload: { settings: { settings: { shouldUnderlineLinks: true } } },
        });

        expect(state).toEqual({
            ...THEME_BUILDER_INITIAL_STATE,
            settings: {
                ...THEME_BUILDER_INITIAL_STATE.settings,
                shouldUnderlineLinks: true,
            },
        });
    });

    it('should return the starting state on reset', () => {
        const state = themeBuilderReducer(mockAdjustedState, { type: RESET });

        expect(state).toEqual(THEME_BUILDER_INITIAL_STATE);
    });

    it('should return the same state for an unknown action', () => {
        expect(
            themeBuilderReducer(THEME_BUILDER_INITIAL_STATE, {
                type: 'UNKNOWN',
            }),
        ).toBe(THEME_BUILDER_INITIAL_STATE);
    });
});
