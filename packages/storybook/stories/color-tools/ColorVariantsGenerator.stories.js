import StoryColorVariantsGen from './StoryColorVariantsGen';

export default {
    title: 'Color Tools/Color Variants Generator',
};

export const ColorVariantsGenerator = {
    name: 'Color Variants Generator',
    render: StoryColorVariantsGen,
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
