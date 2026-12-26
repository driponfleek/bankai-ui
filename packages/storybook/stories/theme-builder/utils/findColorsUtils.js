import {
    COLOR_HARMONIES,
    genColorScale,
} from '@driponfleek/bankai-lib-color-utils';
import { getNormalizedHex } from './colorSwatchUtils';
import { getLocale } from '../../../utils/localeUtils';
import {
    ADJUST_LIGHTNESS_STEPS,
    HARMONIES_WITH_NUMBER_OF_COLORS,
    HARMONIES_WITH_SPREAD,
    LOCALE_PREFIX,
    SPREAD_LIMITS,
    STATUS_SUGGESTION_KEYS,
    SUGGESTION_GROUPS,
} from '../const/themeBuilderConst';

/**
 * Checks whether a harmony takes a spread.
 * @param {string} harmony - COLOR_HARMONIES value
 * @returns {boolean} Whether the spread input shows
 */
export const getShouldShowSpread = (harmony) =>
    HARMONIES_WITH_SPREAD.includes(harmony);

/**
 * Checks whether a harmony takes a number of colors.
 * @param {string} harmony - COLOR_HARMONIES value
 * @returns {boolean} Whether the number of colors input shows
 */
export const getShouldShowNumberOfColors = (harmony) =>
    HARMONIES_WITH_NUMBER_OF_COLORS.includes(harmony);

/**
 * Gets the largest spread a harmony can use.
 * @param {string} harmony - COLOR_HARMONIES value
 * @returns {number} Degrees
 */
export const getMaxSpread = (harmony) =>
    harmony === COLOR_HARMONIES.TETRADIC
        ? SPREAD_LIMITS.MAX_TETRADIC
        : SPREAD_LIMITS.MAX;

/**
 * Gets the spread capped at the harmony's limit. Switching harmonies can
 * leave a spread above the new harmony's limit.
 * @param {number} spread - Spread in state, in degrees
 * @param {string} harmony - COLOR_HARMONIES value
 * @returns {number} Degrees
 */
export const getLimitedSpread = (spread, harmony) =>
    Math.min(spread, getMaxSpread(harmony));

/**
 * Gets the color shown for a suggestion: its adjustment, if it has one.
 * @param {string} hex - Generated hex
 * @param {Object<string, string>} [adjustments] - Adjusted hexes, keyed by generated hex
 * @returns {string} Hex
 */
export const getAdjustedHex = (hex, adjustments = {}) =>
    adjustments[hex] ?? hex;

/**
 * Generates the lighter and darker options for adjusting a color. Each
 * keeps the color's hue and chroma; repeats are dropped.
 * @param {string} hex - Generated hex
 * @returns {string[]} Hexes, lightest first
 */
export const genAdjustOptions = (hex) => {
    const scale = genColorScale(hex);

    return [
        ...new Set(
            ADJUST_LIGHTNESS_STEPS.map((lightness) =>
                getNormalizedHex(scale(lightness)),
            ),
        ),
    ];
};

/**
 * Builds the harmony suggestions, labelled by position.
 * @param {string[]} colors - Generated hexes
 * @returns {Array<{ hex: string, label: string }>} Suggestions
 */
export const getHarmonySuggestions = (colors = []) =>
    colors.map((hex, index) => ({
        hex,
        // TODO: Switch to i18next interpolation
        label: getLocale(`${LOCALE_PREFIX}.findColors.harmonyColor`).replace(
            '{number}',
            index + 1,
        ),
    }));

/**
 * Builds the status suggestions from generateStatusPalette's result.
 * @param {Object<string, string>} statusColors - Hexes keyed by status
 * @returns {Array<{ hex: string, label: string }>} Suggestions, in display order
 */
export const getStatusSuggestions = (statusColors = {}) =>
    STATUS_SUGGESTION_KEYS.map((key) => ({
        hex: statusColors[key],
        label: getLocale(`${LOCALE_PREFIX}.findColors.status.${key}`),
    }));

/**
 * Builds Find Colors' suggestion groups, in display order.
 * @param {Object} params
 * @param {string[]} params.harmonyColors - Generated harmony hexes
 * @param {Object<string, string>} params.statusColors - Generated status hexes
 * @param {string} params.neutralColor - Generated neutral hex
 * @returns {Array<{ group: string, legendKey: string, suggestions: Array<{ hex: string, label: string }> }>} Groups
 */
export const getSuggestionGroups = ({
    harmonyColors,
    statusColors,
    neutralColor,
}) => [
    {
        group: SUGGESTION_GROUPS.HARMONY,
        legendKey: 'harmonySuggestions',
        suggestions: getHarmonySuggestions(harmonyColors),
    },
    {
        group: SUGGESTION_GROUPS.STATUS,
        legendKey: 'statusSuggestions',
        suggestions: getStatusSuggestions(statusColors),
    },
    {
        group: SUGGESTION_GROUPS.NEUTRAL,
        legendKey: 'neutralSuggestion',
        suggestions: [
            {
                hex: neutralColor,
                label: getLocale(`${LOCALE_PREFIX}.findColors.neutral`),
            },
        ],
    },
];
