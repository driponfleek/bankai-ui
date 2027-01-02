import {
    SplitButton,
    SplitButtonPrimary,
    SplitButtonSecondary,
} from '@driponfleek/bankai-ui-buttons';
import {
    StorySection,
    ComponentPreview,
} from '@driponfleek/bankai-lib-storybook';

// Constants
import { BUTTON_VARIANTS } from '../../const/storyConst';

const { PRIMARY, SECONDARY } = BUTTON_VARIANTS;
const VARIANT_COMPS = {
    [PRIMARY]: SplitButtonPrimary,
    [SECONDARY]: SplitButtonSecondary,
};

/**
 * @param {Object} props
 * @param {string} [props.variant] - SplitButton variant name used to resolve the playground component
 */
const SectionPlayground = (props) => {
    const { variant, ...rest } = props;
    const ButtonComp = VARIANT_COMPS[variant] ?? SplitButton;

    return (
        <StorySection>
            <ComponentPreview shouldCheckA11Y>
                <ButtonComp {...rest} />
            </ComponentPreview>
        </StorySection>
    );
};

export default SectionPlayground;
