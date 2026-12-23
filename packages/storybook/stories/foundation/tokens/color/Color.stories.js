import StoryColorCore from './StoryColorCore';
import StoryColorDataVis from './StoryColorDataVis';
import StoryColorSemantic from './StoryColorSemantic';

const parameters = {
    a11y: {
        disable: true,
    },
    actions: {
        disable: true,
    },
};

export default {
    title: 'Foundation/Design Tokens/Color',
    tags: ['no-panel'],
};

export const Core = {
    name: 'Core',
    render: StoryColorCore,
    parameters,
};

export const Semantic = {
    name: 'Semantic',
    render: StoryColorSemantic,
    parameters,
};

export const DataVisualization = {
    name: 'Data Visualization',
    render: StoryColorDataVis,
    parameters,
};
