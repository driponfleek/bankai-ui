import { ToggleSwitchClassic } from '@driponfleek/bankai-ui-form-elements';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';
import LabeledSwitch from './LabeledSwitch';

// Constants
import { CODE_STR_TEXT } from '../../const/toggleSwitchCodeStrConst';

const renderOnText = ({ contextCls }) => <span className={contextCls}>On</span>;
const renderOffText = ({ contextCls }) => (
    <span className={contextCls}>Off</span>
);

const ExampleText = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Text in the Track</SectionTitle>
            <Paragraph>
                The track content can be anything, such as short text. Keep it
                to two or three characters so it fits.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_TEXT}
                shouldCheckA11Y
                shouldShowCopy
            >
                <div className="bankai-sb-toggle-switch-examples">
                    <LabeledSwitch
                        Switch={ToggleSwitchClassic}
                        label="Classic"
                        renderOnIcon={renderOnText}
                        renderOffIcon={renderOffText}
                    />
                </div>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleText;
