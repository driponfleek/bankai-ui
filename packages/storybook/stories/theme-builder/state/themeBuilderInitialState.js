/* eslint-disable import-x/prefer-default-export */
import { COLOR_HARMONIES } from '@driponfleek/bankai-lib-color-utils';
import { SEMANTIC_COLOR_TOKEN_NAMES } from '@driponfleek/bankai-lib-theme-utils';
import {
    RADIUS_SHAPES,
    SEED_KEYS,
    STYLE_FAMILIES,
} from '../const/themeBuilderConst';

const {
    SEMANTIC_COLOR_CANVAS_BRAND,
    SEMANTIC_COLOR_PRIMARY,
    SEMANTIC_COLOR_SECONDARY,
    SEMANTIC_COLOR_ACCENT_PRIMARY,
} = SEMANTIC_COLOR_TOKEN_NAMES;

/**
 * The Theme Builder's state before the user changes anything. Seeds start
 * empty; everything else starts at the builder's defaults.
 *
 * - settings: theme-wide settings
 * - palette: Find colors inputs; adjustments are keyed by the generated hex
 *   they replace
 * - seeds: the user's color for each seed
 * - seedOptions: the "same as" links between seeds (see SEED_LINKS)
 * - componentSeeds: which seed themes each component, keyed by the
 *   component's config name in genDesignTokens. Status components and the
 *   destructive buttons aren't here: their seeds are fixed. universalFocus
 *   is set in Setup; the rest in Refine.
 * @type {Object}
 */
export const THEME_BUILDER_INITIAL_STATE = {
    settings: {
        styleFamily: STYLE_FAMILIES.MODERN,
        shape: RADIUS_SHAPES.MEDIUM,
        shouldAutoCorrectForA11y: true,
        shouldUnderlineLinks: false,
    },
    palette: {
        baseColor: '#006fa3',
        harmony: COLOR_HARMONIES.ANALOGOUS,
        offset: 30,
        numberOfColors: 5,
        adjustments: {},
    },
    seeds: SEED_KEYS.reduce((acc, key) => ({ ...acc, [key]: undefined }), {}),
    seedOptions: {
        isPrimarySameAsBrand: true,
        isLinkSameAsPrimary: true,
        isDestructiveSameAsError: true,
        isCanvasesSameAsNeutral: true,
    },
    componentSeeds: {
        avatar: SEMANTIC_COLOR_CANVAS_BRAND,
        btnPrimary: SEMANTIC_COLOR_PRIMARY,
        btnSecondary: SEMANTIC_COLOR_SECONDARY,
        formInputs: SEMANTIC_COLOR_PRIMARY,
        formMenus: SEMANTIC_COLOR_PRIMARY,
        loadingIconPrimary: SEMANTIC_COLOR_PRIMARY,
        loadingIconSecondary: SEMANTIC_COLOR_SECONDARY,
        // The library's loadingIconAccent until it's renamed to tertiary
        loadingIconTertiary: SEMANTIC_COLOR_ACCENT_PRIMARY,
        tabs: SEMANTIC_COLOR_PRIMARY,
        toggleInputs: SEMANTIC_COLOR_PRIMARY,
        toggleSwitch: SEMANTIC_COLOR_PRIMARY,
        universalFocus: SEMANTIC_COLOR_PRIMARY,
    },
};
