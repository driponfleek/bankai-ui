import { addons } from 'storybook/manager-api';

addons.setConfig({
    sidebar: {
        showRoots: true,
    },
    layoutCustomisations: {
        /**
         * Hides the addons panel (Controls, Actions, etc.) on stories tagged
         * 'no-panel', such as guidelines pages and the color and token
         * generators, which have nothing to control. Other stories follow
         * the user's own panel setting, so it comes back when they move on.
         * Replaces parameters.options.showPanel, which stayed hidden on every
         * story once one story hid it.
         * @param {Object} state - Storybook manager state
         * @param {boolean} defaultValue - The user's own panel setting
         * @returns {boolean}
         */
        showPanel(state, defaultValue) {
            const tags = state.index?.[state.storyId]?.tags ?? [];

            return tags.includes('no-panel') ? false : defaultValue;
        },
    },
});
