import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import ExampleIcons from '../../components/toggle-switch/ExampleIcons';
import ExampleStates from '../../components/toggle-switch/ExampleStates';
import ExampleText from '../../components/toggle-switch/ExampleText';
import ExampleUnstyled from '../../components/toggle-switch/ExampleUnstyled';
import ExampleVariants from '../../components/toggle-switch/ExampleVariants';

const SectionExamples = () => {
    return (
        <StorySection>
            <SectionTitle>Examples</SectionTitle>
            <ExampleVariants />
            <ExampleIcons />
            <ExampleText />
            <ExampleStates />
            <ExampleUnstyled />
        </StorySection>
    );
};

export default SectionExamples;
