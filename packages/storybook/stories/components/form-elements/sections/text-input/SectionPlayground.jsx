import {
    TextInput,
    Textarea,
    ProtectedInput,
} from '@driponfleek/bankai-ui-form-elements';
import {
    StorySection,
    ComponentPreview,
} from '@driponfleek/bankai-lib-storybook';

// Constants
import { INPUTS } from '../../const/storyConst';

const INPUT_COMPS = {
    [INPUTS.PROTECTED]: ProtectedInput,
    [INPUTS.TEXTAREA]: Textarea,
};

/**
 * @param {Object} props
 * @param {string} [props.compName] - Component name key used to resolve the playground component
 */
const SectionPlayground = (props) => {
    const { compName, ...rest } = props;
    const InputComp = INPUT_COMPS[compName] ?? TextInput;

    return (
        <StorySection>
            <ComponentPreview shouldCheckA11Y>
                <InputComp {...rest} />
            </ComponentPreview>
        </StorySection>
    );
};

export default SectionPlayground;
