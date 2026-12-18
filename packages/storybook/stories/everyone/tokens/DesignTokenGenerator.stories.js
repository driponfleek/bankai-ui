import StoryDesignTokenGen from './StoryDesignTokenGen';

export default {
    title: 'Everyone/Design Tokens',
};

export const DesignTokenGenerator = {
    name: 'Design Token Generator',
    render: StoryDesignTokenGen,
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
