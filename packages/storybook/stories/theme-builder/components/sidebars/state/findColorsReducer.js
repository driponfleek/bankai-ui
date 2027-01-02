/**
 * Find Colors' local state before anything is opened.
 * - openSuggestion: the suggestion being adjusted ({ group, hex, label })
 * @type {Object}
 */
export const initialState = {
    openSuggestion: undefined,
};

/**
 * Merges updates into Find Colors' local state.
 * @param {Object} state - Current state
 * @param {Object} updatedState - Values to merge
 * @returns {Object} Updated state
 */
export const findColorsReducer = (state, updatedState) => {
    return { ...state, ...updatedState };
};
