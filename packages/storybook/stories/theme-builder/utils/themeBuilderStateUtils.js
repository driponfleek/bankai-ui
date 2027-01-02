import { THEME_BUILDER_INITIAL_STATE } from '../state/themeBuilderInitialState';

// Constants
import { SEED_KEYS, SEED_LINKS } from '../const/themeBuilderConst';

/**
 * Gets a seed's color, following "same as" links.
 * @param {Object} state - Theme Builder state
 * @param {string} key - Seed key
 * @returns {string|undefined} The seed's color, if it has one
 */
export const getResolvedSeed = (state, key) => {
    const link = SEED_LINKS[key];

    if (link && state.seedOptions[link.option]) {
        return getResolvedSeed(state, link.parent);
    }

    return state.seeds[key];
};

/**
 * Gets every seed's color, with "same as" links applied.
 * @param {Object} state - Theme Builder state
 * @returns {Object<string, string|undefined>} Colors keyed by seed
 */
export const getResolvedSeeds = (state) =>
    SEED_KEYS.reduce(
        (acc, key) => ({ ...acc, [key]: getResolvedSeed(state, key) }),
        {},
    );

/**
 * Counts the seeds without a color.
 * @param {Object} state - Theme Builder state
 * @returns {number} How many seeds still need a color
 */
export const getUnsetSeedCount = (state) =>
    SEED_KEYS.filter((key) => !getResolvedSeed(state, key)).length;

/**
 * Checks whether every seed has a color.
 * @param {Object} state - Theme Builder state
 * @returns {boolean}
 */
export const getAreSeedsComplete = (state) => getUnsetSeedCount(state) === 0;

/**
 * Checks whether anything has changed from the initial state.
 * @param {Object} state - Theme Builder state
 * @returns {boolean}
 */
export const getHasAnySettings = (state) =>
    JSON.stringify(state) !== JSON.stringify(THEME_BUILDER_INITIAL_STATE);
