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
import { CODE_STR_VARIANTS } from '../../const/toggleSwitchCodeStrConst';

const ExampleVariants = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Variants</SectionTitle>
            <Paragraph>
                Each variant is its own component and brings only its own
                styles, so unused variants never ship. They all take the same
                props.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_VARIANTS}
                shouldCheckA11Y
                shouldShowCopy
            >
                <div className="bankai-sb-toggle-switch-examples">
                    <LabeledSwitch
                        Switch={ToggleSwitchClassic}
                        label="Classic"
                    />
                    <LabeledSwitch Switch={ToggleSwitchInset} label="Inset" />
                    <LabeledSwitch
                        Switch={ToggleSwitchOutlined}
                        label="Outlined"
                    />
                    <LabeledSwitch Switch={ToggleSwitchSquare} label="Square" />
                </div>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleVariants;
