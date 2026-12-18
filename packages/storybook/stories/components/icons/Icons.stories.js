import StoryIcons from './StoryIcons';

export default {
    title: 'Components/Iconography',
};

export const Icons = {
    name: 'Icons',
    render: StoryIcons,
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
