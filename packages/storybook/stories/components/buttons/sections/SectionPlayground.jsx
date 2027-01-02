import {
    Button,
    ButtonPrimary,
    ButtonSecondary,
} from '@driponfleek/bankai-ui-buttons';
import {
    StorySection,
    ComponentPreview,
} from '@driponfleek/bankai-lib-storybook';

// Constants
import { BUTTON_VARIANTS } from '../const/storyConst';

const { PRIMARY, SECONDARY } = BUTTON_VARIANTS;
const VARIANT_COMPS = {
    [PRIMARY]: ButtonPrimary,
    [SECONDARY]: ButtonSecondary,
};

/**
 * @param {Object} props
 * @param {string} [props.variant] - Button variant name used to resolve the playground component
 */
const SectionPlayground = (props) => {
    const { variant, ...rest } = props;
    const ButtonComp = VARIANT_COMPS[variant] ?? Button;

    return (
        <StorySection>
            <ComponentPreview shouldCheckA11Y>
                <ButtonComp {...rest} />
            </ComponentPreview>
        </StorySection>
    );
};

export default SectionPlayground;
