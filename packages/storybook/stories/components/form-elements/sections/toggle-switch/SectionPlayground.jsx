import { ToggleSwitchClassic } from '@driponfleek/bankai-ui-form-elements';
import {
    StorySection,
    ComponentPreview,
} from '@driponfleek/bankai-lib-storybook';
import LabeledSwitch from '../../components/toggle-switch/LabeledSwitch';

const SectionPlayground = (props) => {
    return (
        <StorySection>
            <ComponentPreview shouldCheckA11Y>
                <LabeledSwitch
                    {...props}
                    Switch={ToggleSwitchClassic}
                    label="Wi-Fi"
                />
            </ComponentPreview>
        </StorySection>
    );
};

export default SectionPlayground;
