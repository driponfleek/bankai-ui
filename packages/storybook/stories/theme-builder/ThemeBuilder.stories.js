import StoryThemeBuilder from './StoryThemeBuilder';

export default {
    title: 'Builders/Theme Builder',
};

export const ThemeBuilder = {
    name: 'Theme Builder',
    render: StoryThemeBuilder,
    tags: ['no-panel'],
    parameters: {
        a11y: {
            disable: true,
        },
        actions: {
            disable: true,
        },
    },
};
