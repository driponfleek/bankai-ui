import StoryIconGuidelines from './StoryIconGuidelines';
import StoryIcons from './StoryIcons';

export default {
    title: 'Foundation/Iconography',
    tags: ['no-panel'],
};

const parameters = {
    a11y: {
        disable: true,
    },
    actions: {
        disable: true,
    },
};

export const IconGuidelines = {
    name: 'Icon Guidelines',
    render: StoryIconGuidelines,
    parameters,
};

export const Icons = {
    name: 'Icons',
    render: StoryIcons,
    parameters,
};
