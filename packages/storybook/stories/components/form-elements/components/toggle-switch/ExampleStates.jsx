import { BankaiCheck, BankaiX } from '@driponfleek/bankai-ui-icons';
import { ToggleSwitchClassic } from '@driponfleek/bankai-ui-form-elements';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';
import LabeledSwitch from './LabeledSwitch';

// Constants
import { CODE_STR_STATES } from '../../const/toggleSwitchCodeStrConst';

const ExampleStates = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Disabled and Busy</SectionTitle>
            <Paragraph>
                Both stay focusable and ignore changes. While busy, the busy
                icon replaces the track content; pass renderBusyIcon to use your
                own.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_STATES}
                shouldCheckA11Y
                shouldShowCopy
            >
                <div className="bankai-sb-toggle-switch-examples">
                    <LabeledSwitch
                        Switch={ToggleSwitchClassic}
                        label="Disabled"
                        isDisabled
                    />
                    <LabeledSwitch
                        Switch={ToggleSwitchClassic}
                        label="Busy, off"
                        isBusy
                        renderOnIcon={BankaiCheck}
                        renderOffIcon={BankaiX}
                    />
                    <LabeledSwitch
                        Switch={ToggleSwitchClassic}
                        label="Busy, on"
                        isBusy
                        isDefaultChecked
                        renderOnIcon={BankaiCheck}
                        renderOffIcon={BankaiX}
                    />
                </div>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleStates;
