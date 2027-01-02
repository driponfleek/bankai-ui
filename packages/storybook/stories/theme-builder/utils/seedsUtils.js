import { isValidHexColor } from '@driponfleek/bankai-lib-color-utils';
import {
    CORE_COLOR_NEUTRAL_SEED,
    SEMANTIC_COLOR_TOKEN_NAMES,
} from '@driponfleek/bankai-lib-theme-utils';
import { getAdjustedHex } from './findColorsUtils';
import { getResolvedSeed } from './themeBuilderStateUtils';
import { getLocale } from '../../../utils/localeUtils';
import {
    LOCALE_PREFIX,
    MAPPABLE_SEED_KEYS,
    SEED_FIELD_GROUPS,
    SEED_LINKS,
    STATUS_SUGGESTION_KEYS,
} from '../const/themeBuilderConst';

const {
    SEMANTIC_COLOR_AFFIRMATIVE,
    SEMANTIC_COLOR_BRAND,
    SEMANTIC_COLOR_CAUTIONARY,
    SEMANTIC_COLOR_DESTRUCTIVE,
    SEMANTIC_COLOR_ERROR,
    SEMANTIC_COLOR_INFO,
    SEMANTIC_COLOR_LINK,
    SEMANTIC_COLOR_PRIMARY,
} = SEMANTIC_COLOR_TOKEN_NAMES;

/**
 * Gets every seed with a field in Seeds, in display order.
 * @returns {string[]} Seed keys
 */
export const getSeedFieldKeys = () =>
    SEED_FIELD_GROUPS.flatMap(({ keys }) => keys);

/**
 * Checks whether a seed's field shows: a seed following another through a
 * checked option has none.
 * @param {Object} state - Theme Builder state
 * @param {string} key - Seed key
 * @returns {boolean} Whether the field shows
 */
export const getIsSeedFieldShown = (state, key) => {
    const link = SEED_LINKS[key];

    return !(link && state.seedOptions[link.option]);
};

/**
 * Checks whether a seed ends up with a valid color.
 * @param {Object} state - Theme Builder state
 * @param {string} key - Seed key
 * @returns {boolean} Whether it's set
 */
export const getIsSeedSet = (state, key) =>
    isValidHexColor(getResolvedSeed(state, key));

/**
 * Counts the seeds in Seeds: all of them, the empty ones, and how many of
 * those Auto-Map can fill.
 * @param {Object} state - Theme Builder state
 * @returns {{ total: number, empty: number, mappable: number, manual: number }} Counts
 */
export const getSeedCounts = (state) => {
    const keys = getSeedFieldKeys();
    const emptyKeys = keys.filter((key) => !getIsSeedSet(state, key));
    const mappable = emptyKeys.filter((key) =>
        MAPPABLE_SEED_KEYS.includes(key),
    ).length;

    return {
        total: keys.length,
        empty: emptyKeys.length,
        mappable,
        manual: emptyKeys.length - mappable,
    };
};

/**
 * Checks whether every seed in Seeds has a color, which unlocks the later steps.
 * @param {Object} state - Theme Builder state
 * @returns {boolean}
 */
export const getAreSeedsComplete = (state) => getSeedCounts(state).empty === 0;

/**
 * Gets a seed's own color when it's valid, else the fallback.
 * @param {Object} state - Theme Builder state
 * @param {string} key - Seed key
 * @param {string} fallback - Hex
 * @returns {string} Hex
 */
const getSeedOr = (state, key, fallback) =>
    isValidHexColor(state.seeds[key]) ? state.seeds[key] : fallback;

/**
 * Builds the colors Auto-Map offers each mappable seed. Primary and Link
 * follow Brand, and Destructive follows Error, using the user's own colors
 * where they've set them.
 * @param {Object} params
 * @param {Object} params.state - Theme Builder state
 * @param {Object<string, string>} params.statusColors - Status hexes keyed as generateStatusPalette returns them
 * @param {string} params.neutralColor - Neutral hex
 * @returns {Object<string, string>} Hexes keyed by seed; the reducer fills only the empty ones
 */
export const genAutoMappedSeeds = ({ state, statusColors, neutralColor }) => {
    const { adjustments, baseColor } = state.palette;
    const getAdjusted = (hex) => getAdjustedHex(hex, adjustments);
    const brand = getSeedOr(state, SEMANTIC_COLOR_BRAND, baseColor);
    const primary = getSeedOr(state, SEMANTIC_COLOR_PRIMARY, brand);
    const error = getSeedOr(
        state,
        SEMANTIC_COLOR_ERROR,
        getAdjusted(statusColors.error),
    );

    return {
        [SEMANTIC_COLOR_BRAND]: brand,
        [SEMANTIC_COLOR_PRIMARY]: primary,
        [SEMANTIC_COLOR_LINK]: primary,
        [SEMANTIC_COLOR_AFFIRMATIVE]: getAdjusted(statusColors.affirmative),
        [SEMANTIC_COLOR_CAUTIONARY]: getAdjusted(statusColors.cautionary),
        [SEMANTIC_COLOR_ERROR]: error,
        [SEMANTIC_COLOR_INFO]: getAdjusted(statusColors.info),
        [SEMANTIC_COLOR_DESTRUCTIVE]: error,
        [CORE_COLOR_NEUTRAL_SEED]: getAdjusted(neutralColor),
    };
};

/**
 * Builds the color options offered in each seed's field, grouped as in
 * Find Colors, with adjustments applied.
 * @param {Object} params
 * @param {string} params.baseColor - Base hex
 * @param {string[]} params.harmonyColors - Generated harmony hexes
 * @param {Object<string, string>} params.statusColors - Generated status hexes
 * @param {string} params.neutralColor - Generated neutral hex
 * @param {Object<string, string>} [params.adjustments] - Adjusted hexes, keyed by generated hex
 * @returns {Array<{ hex: string, group: string, note?: string }>} Options
 */
export const genSeedColorOptions = ({
    baseColor,
    harmonyColors = [],
    statusColors = {},
    neutralColor,
    adjustments = {},
}) => {
    const getGroup = (key) => getLocale(`${LOCALE_PREFIX}.seeds.groups.${key}`);
    const getAdjusted = (hex) => getAdjustedHex(hex, adjustments);

    return [
        { hex: baseColor, group: getGroup('base') },
        ...harmonyColors.map((hex) => ({
            hex: getAdjusted(hex),
            group: getGroup('harmony'),
        })),
        ...STATUS_SUGGESTION_KEYS.map((key) => ({
            hex: getAdjusted(statusColors[key]),
            group: getGroup('status'),
            note: getLocale(`${LOCALE_PREFIX}.findColors.status.${key}`),
        })),
        { hex: getAdjusted(neutralColor), group: getGroup('neutral') },
    ].filter(({ hex }) => isValidHexColor(hex));
};

/**
 * Gets an Auto-Map string with the seed counts filled in.
 * @param {string} key - String key under seeds.autoMap
 * @param {{ total: number, empty: number, mappable: number, manual: number }} counts - Seed counts
 * @returns {string} The string
 */
export const getAutoMapText = (key, counts) =>
    getLocale(`${LOCALE_PREFIX}.seeds.autoMap.${key}`, counts);

/**
 * Lists the names of the seeds Auto-Map fills.
 * @returns {string} Names, comma-separated
 */
export const getMappableSeedNames = () =>
    MAPPABLE_SEED_KEYS.map((key) =>
        getLocale(`${LOCALE_PREFIX}.seeds.labels.${key}`),
    ).join(', ');
