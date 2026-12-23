import { use } from 'react';
import ThemeBuilderContext from '../context/ThemeBuilderContext';
import { THEME_BUILDER_INITIAL_STATE } from '../state/themeBuilderInitialState';

/**
 * Used when a component calls the hook outside the Theme Builder, so it
 * still renders (with the starting state, and actions that do nothing)
 * instead of crashing the page.
 * @type {{ state: Object, dispatch: Function, resetBuilder: Function }}
 */
const FALLBACK_CONTEXT = {
    state: THEME_BUILDER_INITIAL_STATE,
    dispatch: () => {},
    resetBuilder: () => {},
};

/**
 * Reads the Theme Builder's state and dispatch from context.
 * @returns {{ state: Object, dispatch: Function, resetBuilder: Function }} The builder's state, dispatch, and a function that starts the builder over
 */
const useThemeBuilder = () => {
    const context = use(ThemeBuilderContext);

    if (!context) {
        // A wiring mistake, not something a user can cause: log it so it's
        // found in dev, and keep the page rendering
        // eslint-disable-next-line no-console
        console.error(
            'useThemeBuilder was called outside <ThemeBuilderContext>; using the starting state and ignoring actions.',
        );

        return FALLBACK_CONTEXT;
    }

    return context;
};

export default useThemeBuilder;
