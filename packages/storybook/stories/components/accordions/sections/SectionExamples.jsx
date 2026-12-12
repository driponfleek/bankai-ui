import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import ExampleExpandAll from '../components/ExampleExpandAll';
import ExampleHeaderActions from '../components/ExampleHeaderActions';
import ExampleKeepOne from '../components/ExampleKeepOne';
import ExampleMultiExpand from '../components/ExampleMultiExpand';
import ExampleTreeIcons from '../components/ExampleTreeIcons';
import ExampleTriggerBelow from '../components/ExampleTriggerBelow';
import ExampleUnstyled from '../components/ExampleUnstyled';
import ExampleVariants from '../components/ExampleVariants';

const SectionExamples = () => {
    return (
        <StorySection>
            <SectionTitle>Examples</SectionTitle>
            <ExampleVariants />
            <ExampleTreeIcons />
            <ExampleMultiExpand />
            <ExampleKeepOne />
            <ExampleExpandAll />
            <ExampleHeaderActions />
            <ExampleTriggerBelow />
            <ExampleUnstyled />
        </StorySection>
    );
};

export default SectionExamples;
