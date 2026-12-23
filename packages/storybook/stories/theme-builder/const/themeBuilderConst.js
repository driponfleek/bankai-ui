import {
    CORE_COLOR_NEUTRAL_SEED,
    SEMANTIC_COLOR_TOKEN_NAMES,
} from '@driponfleek/bankai-lib-theme-utils';

const {
    SEMANTIC_COLOR_ACCENT_PRIMARY,
    SEMANTIC_COLOR_ACCENT_SECONDARY,
    SEMANTIC_COLOR_ACCENT_TERTIARY,
    SEMANTIC_COLOR_AFFIRMATIVE,
    SEMANTIC_COLOR_BRAND,
    SEMANTIC_COLOR_CANVAS_ALT_SEED,
    SEMANTIC_COLOR_CANVAS_BRAND,
    SEMANTIC_COLOR_CANVAS_SEED,
    SEMANTIC_COLOR_CAUTIONARY,
    SEMANTIC_COLOR_DESTRUCTIVE,
    SEMANTIC_COLOR_ERROR,
    SEMANTIC_COLOR_INFO,
    SEMANTIC_COLOR_LINK,
    SEMANTIC_COLOR_PRIMARY,
    SEMANTIC_COLOR_SECONDARY,
} = SEMANTIC_COLOR_TOKEN_NAMES;

/**
 * Prefix for the Theme Builder's strings in the locale file.
 * @type {string}
 */
export const LOCALE_PREFIX = 'stories.builders.themeBuilder';

/**
 * DOM ID of the message saying how many seeds are left. Locked tabs point
 * to it with aria-describedby, so assistive technology says why they're
 * locked. One Theme Builder per page, so a fixed ID is safe.
 * @type {string}
 */
export const LOCK_MESSAGE_ID = 'bankai-sb-theme-builder-lock-message';

/**
 * IDs of the builder's steps, in order. They double as the tab IDs.
 * @type {{ SETUP: string, REFINE: string, REVIEW_AND_EXPORT: string }}
 */
export const STEP_IDS = {
    SETUP: 'setup',
    REFINE: 'refine',
    REVIEW_AND_EXPORT: 'review-and-export',
};

/**
 * Every seed the theme is generated from. All of them need a color, set
 * directly or through a "same as" link, before tokens can be generated.
 * @type {string[]}
 */
export const SEED_KEYS = [
    CORE_COLOR_NEUTRAL_SEED,
    SEMANTIC_COLOR_CANVAS_SEED,
    SEMANTIC_COLOR_CANVAS_ALT_SEED,
    SEMANTIC_COLOR_BRAND,
    SEMANTIC_COLOR_PRIMARY,
    SEMANTIC_COLOR_LINK,
    SEMANTIC_COLOR_SECONDARY,
    SEMANTIC_COLOR_ACCENT_PRIMARY,
    SEMANTIC_COLOR_ACCENT_SECONDARY,
    SEMANTIC_COLOR_ACCENT_TERTIARY,
    SEMANTIC_COLOR_CANVAS_BRAND,
    SEMANTIC_COLOR_AFFIRMATIVE,
    SEMANTIC_COLOR_CAUTIONARY,
    SEMANTIC_COLOR_ERROR,
    SEMANTIC_COLOR_DESTRUCTIVE,
    SEMANTIC_COLOR_INFO,
];

/**
 * Seeds that can take another seed's color. While the seed option is on,
 * the seed follows its parent and its own value is ignored.
 * @type {Object<string, { parent: string, option: string }>}
 */
export const SEED_LINKS = {
    [SEMANTIC_COLOR_PRIMARY]: {
        parent: SEMANTIC_COLOR_BRAND,
        option: 'isPrimarySameAsBrand',
    },
    [SEMANTIC_COLOR_LINK]: {
        parent: SEMANTIC_COLOR_PRIMARY,
        option: 'isLinkSameAsPrimary',
    },
    [SEMANTIC_COLOR_DESTRUCTIVE]: {
        parent: SEMANTIC_COLOR_ERROR,
        option: 'isDestructiveSameAsError',
    },
    [SEMANTIC_COLOR_CANVAS_SEED]: {
        parent: CORE_COLOR_NEUTRAL_SEED,
        option: 'isCanvasesSameAsNeutral',
    },
    [SEMANTIC_COLOR_CANVAS_ALT_SEED]: {
        parent: CORE_COLOR_NEUTRAL_SEED,
        option: 'isCanvasesSameAsNeutral',
    },
};
