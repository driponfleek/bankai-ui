import {
    MenuButton,
    MenuButtonPrimary,
    MenuButtonSecondary,
} from '@driponfleek/bankai-ui-buttons';
import {
    StorySection,
    ComponentPreview,
} from '@driponfleek/bankai-lib-storybook';

// Constants
import { BUTTON_VARIANTS } from '../../const/storyConst';

const { PRIMARY, SECONDARY } = BUTTON_VARIANTS;
const VARIANT_COMPS = {
    [PRIMARY]: MenuButtonPrimary,
    [SECONDARY]: MenuButtonSecondary,
};

/**
 * @param {Object} props
 * @param {string} [props.variant] - MenuButton variant name used to resolve the playground component
 */
const SectionPlayground = (props) => {
    const { variant, ...rest } = props;
    const ButtonComp = VARIANT_COMPS[variant] ?? MenuButton;

    return (
        <StorySection>
            <ComponentPreview shouldCheckA11Y>
                <ButtonComp {...rest} />
            </ComponentPreview>
        </StorySection>
    );
};

export default SectionPlayground;
