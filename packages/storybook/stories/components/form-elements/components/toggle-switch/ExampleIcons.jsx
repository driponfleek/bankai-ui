import { BankaiCheck, BankaiX } from '@driponfleek/bankai-ui-icons';
import {
    ToggleSwitchClassic,
    ToggleSwitchInset,
    ToggleSwitchOutlined,
    ToggleSwitchSquare,
} from '@driponfleek/bankai-ui-form-elements';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';
import LabeledSwitch from './LabeledSwitch';

// Constants
import { CODE_STR_ICONS } from '../../const/toggleSwitchCodeStrConst';

const ExampleIcons = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Icons</SectionTitle>
            <Paragraph>
                Pass a Bankai icon straight to renderOnIcon and renderOffIcon;
                each variant sizes and colors it in the track.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_ICONS}
                shouldCheckA11Y
                shouldShowCopy
            >
                <div className="bankai-sb-toggle-switch-examples">
                    <LabeledSwitch
                        Switch={ToggleSwitchClassic}
                        label="Classic"
                        renderOnIcon={BankaiCheck}
                        renderOffIcon={BankaiX}
                    />
                    <LabeledSwitch
                        Switch={ToggleSwitchInset}
                        label="Inset"
                        renderOnIcon={BankaiCheck}
                        renderOffIcon={BankaiX}
                    />
                    <LabeledSwitch
                        Switch={ToggleSwitchOutlined}
                        label="Outlined"
                        renderOnIcon={BankaiCheck}
                        renderOffIcon={BankaiX}
                    />
                    <LabeledSwitch
                        Switch={ToggleSwitchSquare}
                        label="Square"
                        renderOnIcon={BankaiCheck}
                        renderOffIcon={BankaiX}
                    />
                </div>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleIcons;
