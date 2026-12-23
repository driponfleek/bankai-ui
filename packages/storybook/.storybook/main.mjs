// import { dirname, join } from 'path';
import { mergeConfig } from 'vite';

// function getAbsolutePath(value) {
//     return dirname(require.resolve(join(value, 'package.json')));
// }

// Pages still being built show only in local dev (`storybook dev`), so the
// published Storybook, built with `storybook build`, leaves them out until
// they ship. Remove a folder from this list when its page is ready.
const WIP_STORY_DIRS = ['theme-builder'];
const isDevServer = process.argv.includes('dev');
const wipStories = WIP_STORY_DIRS.map(
    (dir) => `../stories/${dir}/**/*.stories.@(js|jsx)`,
);

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
    stories: [
        '../stories/**/**/*.mdx',
        `../stories/!(${WIP_STORY_DIRS.join('|')})/**/*.stories.@(js|jsx)`,
        ...(isDevServer ? wipStories : []),
    ],

    addons: [
        '@storybook/addon-links',
        '@storybook/addon-a11y',
        '@storybook/addon-docs',
        '@storybook-community/storybook-dark-mode',
        // getAbsolutePath('@storybook/addon-links'),
        // getAbsolutePath('@storybook/addon-a11y'),
        // getAbsolutePath("storybook-dark-mode"),
        // '@chromatic-com/storybook',
        // getAbsolutePath("@chromatic-com/storybook"),
        // getAbsolutePath('@storybook/addon-docs'),
    ],
    // addons: [
    //     getAbsolutePath('@storybook/addon-links'),
    //     getAbsolutePath('@storybook/addon-essentials'),
    //     getAbsolutePath('@storybook/addon-interactions'),
    //     {
    //         name: '@storybook/addon-styling',
    //         // options: {
    //         //     sass: {
    //         //         implementation: require('sass'),
    //         //     },
    //         // },
    //     },
    //     getAbsolutePath('@storybook/addon-a11y'),
    //     getAbsolutePath('storybook-dark-mode'),
    //     getAbsolutePath('@storybook/addon-mdx-gfm'),
    //     '@chromatic-com/storybook'
    // ],

    framework: {
        name: '@storybook/react-vite',
        // name: getAbsolutePath('@storybook/react-vite'),
        options: {},
    },

    docs: {},

    async viteFinal(config) {
        return mergeConfig(config, {
            resolve: {
                conditions: ['storybook-dev'],
            },
        });
    },

    typescript: {
        reactDocgen: 'react-docgen-typescript',
    },
    storySorts: [
        {
            method: 'alphabetical',
            order: [
                'Components',
                'Guides',
                'Foundation',
                [
                    'Guiding Principles',
                    'Accessibility',
                    'Color',
                    'Design Tokens',
                    'Iconography',
                    'Structure',
                ],
                'Builders',
                'Color Tools',
                // Pages the Theme Builder replaces; removed once it ships
                'Designers',
                'Everyone',
                '*',
            ],
        },
    ],
};

export default config;
