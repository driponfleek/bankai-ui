import { ToggleSwitch } from '@driponfleek/bankai-ui-form-elements';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';
import LabeledSwitch from './LabeledSwitch';

// Constants
import { CODE_STR_UNSTYLED } from '../../const/toggleSwitchCodeStrConst';

const ExampleUnstyled = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Unstyled</SectionTitle>
            <Paragraph>
                ToggleSwitch on its own ships no styles: a native checkbox with
                role=&quot;switch&quot; and empty track, thumb and content
                elements to style yourself.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_UNSTYLED}
                shouldCheckA11Y
                shouldShowCopy
            >
                <div className="bankai-sb-toggle-switch-examples">
                    <LabeledSwitch Switch={ToggleSwitch} label="Unstyled" />
                </div>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleUnstyled;
