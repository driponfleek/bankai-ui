import { SEED_KEYS, SEED_LINKS } from '../const/themeBuilderConst';
import { THEME_BUILDER_INITIAL_STATE } from '../state/themeBuilderInitialState';

/**
 * Gets the color a seed ends up with: its own color, or, while its "same
 * as" option is on, the color of the seed it follows (links can chain,
 * e.g. Link → Primary → Brand).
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
 * Counts the seeds that still have no color. A linked seed counts as set
 * when the seed it follows is set.
 * @param {Object} state - Theme Builder state
 * @returns {number} How many seeds still need a color
 */
export const getUnsetSeedCount = (state) =>
    SEED_KEYS.filter((key) => !getResolvedSeed(state, key)).length;

/**
 * Whether every seed has a color. Refine and Review & Export unlock when
 * this is true, since there are no tokens to refine or export before then.
 * @param {Object} state - Theme Builder state
 * @returns {boolean}
 */
export const getAreSeedsComplete = (state) => getUnsetSeedCount(state) === 0;

/**
 * Whether the user has changed anything from the starting state. Export
 * Settings is available from then on, so work in progress can be saved.
 * @param {Object} state - Theme Builder state
 * @returns {boolean}
 */
export const getHasAnySettings = (state) =>
    JSON.stringify(state) !== JSON.stringify(THEME_BUILDER_INITIAL_STATE);
