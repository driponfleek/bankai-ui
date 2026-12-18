import StoryUILayout from './StoryUILayout';

const parameters = {
    a11y: {
        disable: true,
    },
    actions: {
        disable: true,
    },
};

export default {
    title: 'Foundation/Structure',
    tags: ['no-panel'],
};

export const ColorPalette = {
    name: 'Layout',
    render: StoryUILayout,
    parameters,
};
