import { COLOR_HARMONIES } from '@driponfleek/bankai-lib-color-utils';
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
 * Whether the style family and shape settings show. Local dev only until
 * every component's variants are settled.
 * @type {boolean}
 */
export const SHOULD_SHOW_STYLE_SETTINGS =
    process.env.NODE_ENV === 'development';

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

/**
 * Style families a theme can use. One family applies to every component.
 * @type {Object<string, string>}
 */
export const STYLE_FAMILIES = {
    FLAT: 'FLAT',
    MODERN: 'MODERN',
    CHUNKY_3D: 'CHUNKY_3D',
    SOFT_SKEUOMORPHIC: 'SOFT_SKEUOMORPHIC',
    NEUBRUTALISM: 'NEUBRUTALISM',
    BEVEL: 'BEVEL',
    CLAYMORPHISM: 'CLAYMORPHISM',
    NEUMORPHISM: 'NEUMORPHISM',
    GLASS: 'GLASS',
    CYBERPUNK: 'CYBERPUNK',
};

/**
 * Corner shapes for the radius-based families, smallest to largest. Each
 * maps to one radius for controls and one for containers.
 * @type {Object<string, string>}
 */
export const RADIUS_SHAPES = {
    NONE: 'NONE',
    SMALL: 'SMALL',
    MEDIUM: 'MEDIUM',
    FULL: 'FULL',
};

/**
 * Cyberpunk's shapes: cut-corner patterns instead of radii. Candidates
 * until the component style families work settles them.
 * @type {Object<string, string>}
 */
export const CUT_SHAPES = {
    OPPOSITE_CORNERS: 'OPPOSITE_CORNERS',
    SINGLE_CORNER: 'SINGLE_CORNER',
    ALL_CORNERS: 'ALL_CORNERS',
    ANGLED_ENDS: 'ANGLED_ENDS',
};

/**
 * The shape each family starts on. The user can change it; families not
 * listed start on Medium.
 * @type {Object<string, string>}
 */
export const DEFAULT_SHAPE_BY_FAMILY = {
    [STYLE_FAMILIES.BEVEL]: RADIUS_SHAPES.NONE,
    [STYLE_FAMILIES.NEUBRUTALISM]: RADIUS_SHAPES.SMALL,
    [STYLE_FAMILIES.CYBERPUNK]: CUT_SHAPES.ALL_CORNERS,
};

/**
 * Harmonies defined by a spread angle.
 * @type {string[]}
 */
export const HARMONIES_WITH_SPREAD = [
    COLOR_HARMONIES.ANALOGOUS,
    COLOR_HARMONIES.COMPOUND,
    COLOR_HARMONIES.SPLIT_COMPLEMENTARY,
    COLOR_HARMONIES.TETRADIC,
];

/**
 * Harmonies that take a number of colors.
 * @type {string[]}
 */
export const HARMONIES_WITH_NUMBER_OF_COLORS = [
    COLOR_HARMONIES.MONOCHROMATIC,
    COLOR_HARMONIES.SHADES,
    COLOR_HARMONIES.TINTS,
    COLOR_HARMONIES.TONES,
];

/**
 * Spread limits, in degrees. Tetradic stops at 80: at 90 or more its two
 * pairs land on the same hues.
 * @type {{ MIN: number, MAX: number, MAX_TETRADIC: number }}
 */
export const SPREAD_LIMITS = { MIN: 10, MAX: 150, MAX_TETRADIC: 80 };

/**
 * Number of colors limits.
 * @type {{ MIN: number, MAX: number }}
 */
export const NUMBER_OF_COLORS_LIMITS = { MIN: 2, MAX: 99 };

/**
 * Lightnesses (OKLCH) offered when adjusting a suggested color, lightest
 * first.
 * @type {number[]}
 */
export const ADJUST_LIGHTNESS_STEPS = [95, 85, 75, 65, 50, 35, 20];

/**
 * Groups of suggested colors in Find Colors.
 * @type {{ HARMONY: string, STATUS: string, NEUTRAL: string }}
 */
export const SUGGESTION_GROUPS = {
    HARMONY: 'HARMONY',
    STATUS: 'STATUS',
    NEUTRAL: 'NEUTRAL',
};

/**
 * Status colors suggested in Find Colors, keyed as generateStatusPalette
 * returns them, in display order.
 * @type {string[]}
 */
export const STATUS_SUGGESTION_KEYS = [
    'affirmative',
    'cautionary',
    'error',
    'info',
];

/**
 * Seed fields in Seeds, by group, in display order. The canvas seeds aren't
 * listed: they follow Neutral.
 * @type {Array<{ id: string, keys: string[] }>}
 */
export const SEED_FIELD_GROUPS = [
    {
        id: 'main',
        keys: [
            SEMANTIC_COLOR_BRAND,
            SEMANTIC_COLOR_PRIMARY,
            SEMANTIC_COLOR_SECONDARY,
            SEMANTIC_COLOR_LINK,
        ],
    },
    {
        id: 'accents',
        keys: [
            SEMANTIC_COLOR_ACCENT_PRIMARY,
            SEMANTIC_COLOR_ACCENT_SECONDARY,
            SEMANTIC_COLOR_ACCENT_TERTIARY,
        ],
    },
    {
        id: 'status',
        keys: [
            SEMANTIC_COLOR_AFFIRMATIVE,
            SEMANTIC_COLOR_CAUTIONARY,
            SEMANTIC_COLOR_ERROR,
            SEMANTIC_COLOR_INFO,
            SEMANTIC_COLOR_DESTRUCTIVE,
        ],
    },
    {
        id: 'neutral',
        keys: [CORE_COLOR_NEUTRAL_SEED, SEMANTIC_COLOR_CANVAS_BRAND],
    },
];

/**
 * Seeds Auto-Map fills when they're empty.
 * @type {string[]}
 */
export const MAPPABLE_SEED_KEYS = [
    SEMANTIC_COLOR_BRAND,
    SEMANTIC_COLOR_PRIMARY,
    SEMANTIC_COLOR_LINK,
    SEMANTIC_COLOR_AFFIRMATIVE,
    SEMANTIC_COLOR_CAUTIONARY,
    SEMANTIC_COLOR_ERROR,
    SEMANTIC_COLOR_INFO,
    SEMANTIC_COLOR_DESTRUCTIVE,
    CORE_COLOR_NEUTRAL_SEED,
];

/**
 * Seed options shown as checkboxes in Seeds, in display order.
 * @type {string[]}
 */
export const SEED_OPTION_KEYS = [
    'isPrimarySameAsBrand',
    'isLinkSameAsPrimary',
    'isDestructiveSameAsError',
];

/**
 * Seeds a component can be themed with in Refine. Status seeds carry
 * meaning, so they're never a choice.
 * @type {string[]}
 */
export const BRAND_TYPE_SEED_KEYS = [
    SEMANTIC_COLOR_BRAND,
    SEMANTIC_COLOR_PRIMARY,
    SEMANTIC_COLOR_SECONDARY,
    SEMANTIC_COLOR_CANVAS_BRAND,
    SEMANTIC_COLOR_ACCENT_PRIMARY,
    SEMANTIC_COLOR_ACCENT_SECONDARY,
    SEMANTIC_COLOR_ACCENT_TERTIARY,
];

/**
 * Refine's sections, in display order. Each field sets the componentSeeds
 * keys it lists.
 * @type {Array<{ id: string, fields: Array<{ id: string, keys: string[] }> }>}
 */
export const REFINE_SECTIONS = [
    {
        id: 'buttons',
        fields: [
            { id: 'btnPrimary', keys: ['btnPrimary'] },
            { id: 'btnSecondary', keys: ['btnSecondary'] },
        ],
    },
    {
        id: 'forms',
        fields: [
            {
                id: 'formStates',
                keys: [
                    'formInputs',
                    'formMenus',
                    'toggleInputs',
                    'toggleSwitch',
                ],
            },
        ],
    },
    {
        id: 'loading',
        fields: [
            { id: 'loadingIconPrimary', keys: ['loadingIconPrimary'] },
            { id: 'loadingIconSecondary', keys: ['loadingIconSecondary'] },
            { id: 'loadingIconTertiary', keys: ['loadingIconTertiary'] },
        ],
    },
    { id: 'tabs', fields: [{ id: 'tabs', keys: ['tabs'] }] },
    { id: 'users', fields: [{ id: 'avatar', keys: ['avatar'] }] },
];
