import { THEME_BUILDER_INITIAL_STATE } from './themeBuilderInitialState';

// Utils
import { getDefaultShape } from '../utils/themeBuilderOptionsUtils';

// Constants
import { THEME_BUILDER_ACTIONS } from '../const/themeBuilderActionTypesConst';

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

/**
 * Updates one value in the state: the key inside the given section.
 * @param {Object} state - Current state
 * @param {string} section - Section to update (e.g. 'settings')
 * @param {string} key - Key inside the section
 * @param {*} value - New value
 * @returns {Object} Updated state
 */
const updateState = (state, section, key, value) => ({
    ...state,
    [section]: { ...state[section], [key]: value },
});

/**
 * Fills only the seeds that are still empty, so auto-mapping never
 * replaces a color the user picked.
 * @param {Object} seeds - Current seeds
 * @param {Object<string, string>} mappedSeeds - Colors to fill, keyed by seed
 * @returns {Object} Updated seeds
 */
const fillEmptySeeds = (seeds, mappedSeeds = {}) =>
    Object.entries(mappedSeeds).reduce(
        (acc, [key, color]) =>
            acc[key] || !(key in acc) ? acc : { ...acc, [key]: color },
        seeds,
    );

/**
 * Merges imported settings over the initial state section by section, so a
 * settings file missing a key still leaves a complete state.
 * @param {Object} imported - State read from a settings file
 * @returns {Object} The new state
 */
const mergeImportedSettings = (imported = {}) =>
    Object.keys(THEME_BUILDER_INITIAL_STATE).reduce(
        (acc, section) => ({
            ...acc,
            [section]: {
                ...THEME_BUILDER_INITIAL_STATE[section],
                ...imported[section],
            },
        }),
        {},
    );

/**
 * The Theme Builder's reducer. All of the builder's state lives here, at
 * the page level, because the steps share most of it.
 * @param {Object} state - Current state
 * @param {{ type: string, payload?: Object }} action - Action to apply
 * @returns {Object} Updated state
 */
const themeBuilderReducer = (state, action) => {
    const { type, payload = {} } = action;

    switch (type) {
        case SET_SETTING:
            return updateState(state, 'settings', payload.key, payload.value);
        // Shapes differ by family, so a new family starts on its default shape
        case SET_STYLE_FAMILY:
            return {
                ...state,
                settings: {
                    ...state.settings,
                    styleFamily: payload.value,
                    shape: getDefaultShape(payload.value),
                },
            };
        case SET_PALETTE_INPUT:
            return updateState(state, 'palette', payload.key, payload.value);
        // A new base color starts over: adjustments made to the old base's
        // colors don't carry over. Importing settings is how to get them back.
        case SET_BASE_COLOR:
            return {
                ...state,
                palette: {
                    ...state.palette,
                    baseColor: payload.value,
                    adjustments: {},
                },
            };
        case ADJUST_COLOR:
            return {
                ...state,
                palette: {
                    ...state.palette,
                    adjustments: {
                        ...state.palette.adjustments,
                        [payload.generatedHex]: payload.value,
                    },
                },
            };
        case RESET_ADJUSTMENT: {
            const adjustments = { ...state.palette.adjustments };

            delete adjustments[payload.generatedHex];

            return { ...state, palette: { ...state.palette, adjustments } };
        }
        case SET_SEED:
            return updateState(state, 'seeds', payload.key, payload.value);
        case AUTO_MAP_SEEDS:
            return {
                ...state,
                seeds: fillEmptySeeds(state.seeds, payload.seeds),
            };
        case SET_SEED_OPTION:
            return updateState(
                state,
                'seedOptions',
                payload.key,
                payload.value,
            );
        case SET_COMPONENT_SEED:
            return updateState(
                state,
                'componentSeeds',
                payload.key,
                payload.value,
            );
        // Starting from scratch: everything goes back to how a first-time
        // visitor sees it, adjustments and component choices included
        case RESET:
            return THEME_BUILDER_INITIAL_STATE;
        case IMPORT_SETTINGS:
            return mergeImportedSettings(payload.settings);
        default:
            return state;
    }
};

export default themeBuilderReducer;
