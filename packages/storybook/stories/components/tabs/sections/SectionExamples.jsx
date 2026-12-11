import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import ExampleDisabledTabs from '../components/ExampleDisabledTabs';
import ExampleInlineContent from '../components/ExampleInlineContent';
import ExampleListAfterContent from '../components/ExampleListAfterContent';

/**
 * Examples follow the variant, orientation and selection settings from the controls.
 * @param {Object} props
 * @param {string} [props.baseCls] - Base BEM class applied to story elements
 * @param {boolean} [props.hasMicrointeractions] - Whether to enable microinteraction animations
 * @param {boolean} [props.isAutomaticSelection] - Whether arrow keys select tabs
 * @param {boolean} [props.isVerticalTabs] - Whether to render tabs vertically
 * @param {string} [props.variant] - Visual variant of the tabs
 */
const SectionExamples = (props) => {
    const {
        baseCls,
        hasMicrointeractions,
        isAutomaticSelection,
        isVerticalTabs,
        variant,
    } = props;
    const exampleProps = {
        baseCls,
        hasMicrointeractions,
        isAutomaticSelection,
        isVerticalTabs,
        variant,
    };

    return (
        <StorySection>
            <SectionTitle>Examples</SectionTitle>
            <ExampleDisabledTabs {...exampleProps} />
            <ExampleListAfterContent {...exampleProps} />
            <ExampleInlineContent {...exampleProps} />
        </StorySection>
    );
};

export default SectionExamples;
