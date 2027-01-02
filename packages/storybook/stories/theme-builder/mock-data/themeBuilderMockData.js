import {
    CORE_COLOR_NEUTRAL_SEED,
    SEMANTIC_COLOR_TOKEN_NAMES,
} from '@driponfleek/bankai-lib-theme-utils';
import { THEME_BUILDER_INITIAL_STATE } from '../state/themeBuilderInitialState';

// Constants
import { SEED_KEYS } from '../const/themeBuilderConst';

const {
    SEMANTIC_COLOR_BRAND,
    SEMANTIC_COLOR_ERROR,
    SEMANTIC_COLOR_LINK,
    SEMANTIC_COLOR_PRIMARY,
} = SEMANTIC_COLOR_TOKEN_NAMES;

export const mockBrandColor = '#006fa3';
export const mockErrorColor = '#ae4652';
export const mockNeutralColor = '#d7dde4';
export const mockOtherColor = '#7a3fb0';
export const mockGeneratedHex = '#0027d6';
export const mockAdjustedHex = '#1a3fe0';

/**
 * State with every seed set directly, so none rely on a "same as" link.
 * @type {Object}
 */
export const mockCompleteState = {
    ...THEME_BUILDER_INITIAL_STATE,
    seeds: SEED_KEYS.reduce(
        (acc, key) => ({ ...acc, [key]: mockOtherColor }),
        {},
    ),
};

/**
 * State where only the parents of the "same as" links have a color.
 * @type {Object}
 */
export const mockParentsOnlyState = {
    ...THEME_BUILDER_INITIAL_STATE,
    seeds: {
        ...THEME_BUILDER_INITIAL_STATE.seeds,
        [SEMANTIC_COLOR_BRAND]: mockBrandColor,
        [SEMANTIC_COLOR_ERROR]: mockErrorColor,
        [CORE_COLOR_NEUTRAL_SEED]: mockNeutralColor,
    },
};

/**
 * Same as mockParentsOnlyState, with Link set to its own color and its
 * "same as" link turned off.
 * @type {Object}
 */
export const mockUnlinkedLinkState = {
    ...mockParentsOnlyState,
    seeds: {
        ...mockParentsOnlyState.seeds,
        [SEMANTIC_COLOR_LINK]: mockOtherColor,
    },
    seedOptions: {
        ...mockParentsOnlyState.seedOptions,
        isLinkSameAsPrimary: false,
    },
};

/**
 * State with an adjustment made to one generated color.
 * @type {Object}
 */
export const mockAdjustedState = {
    ...THEME_BUILDER_INITIAL_STATE,
    palette: {
        ...THEME_BUILDER_INITIAL_STATE.palette,
        adjustments: { [mockGeneratedHex]: mockAdjustedHex },
    },
};

export const mockSeedKeys = {
    brand: SEMANTIC_COLOR_BRAND,
    error: SEMANTIC_COLOR_ERROR,
    link: SEMANTIC_COLOR_LINK,
    primary: SEMANTIC_COLOR_PRIMARY,
};

/**
 * A failing contrast check.
 * @type {Object}
 */
export const mockFailingCheck = {
    isPassing: false,
    contrast: 4.1,
    against: 'canvas',
    required: 4.5,
};

/**
 * A passing contrast check.
 * @type {Object}
 */
export const mockPassingCheck = {
    isPassing: true,
    contrast: 7.2,
    against: 'canvas-alt',
    required: 4.5,
};

/**
 * Generated status colors, keyed as generateStatusPalette returns them.
 * @type {Object<string, string>}
 */
export const mockStatusColors = {
    affirmative: '#00815c',
    cautionary: '#c2aa4d',
    error: mockGeneratedHex,
    info: '#006fa3',
};
