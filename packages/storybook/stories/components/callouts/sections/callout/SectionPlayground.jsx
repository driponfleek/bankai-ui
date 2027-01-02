import {
    Callout,
    CalloutAffirmative,
    CalloutCautionary,
    CalloutDanger,
    CalloutInfo,
} from '@driponfleek/bankai-ui-callouts';
import {
    BankaiCloud,
    BankaiCircleCheck,
    BankaiCircleInfo,
    BankaiTriangleAlert,
} from '@driponfleek/bankai-ui-icons';
import {
    StorySection,
    ComponentPreview,
} from '@driponfleek/bankai-lib-storybook';

// Constants
import { CALLOUT_VARIANTS } from '../../const/storyConst';

const { AFFIRMATIVE, CAUTIONARY, DANGER, INFO } = CALLOUT_VARIANTS;
const VARIANT_COMPS = {
    [AFFIRMATIVE]: CalloutAffirmative,
    [CAUTIONARY]: CalloutCautionary,
    [DANGER]: CalloutDanger,
    [INFO]: CalloutInfo,
};
const VARIANT_ICONS = {
    [AFFIRMATIVE]: BankaiCircleCheck,
    [CAUTIONARY]: BankaiTriangleAlert,
    [DANGER]: BankaiTriangleAlert,
    [INFO]: BankaiCircleInfo,
};

/**
 * @param {Object} props
 * @param {string} [props.variant] - Callout variant name used to resolve the playground component
 */
const SectionPlayground = (props) => {
    const { variant, ...rest } = props;
    const CalloutComp = VARIANT_COMPS[variant] ?? Callout;
    const Icon = VARIANT_ICONS[variant] ?? BankaiCloud;
    const renderIcon = (iconProps) => <Icon {...iconProps} />;
    const compProps = {
        ...rest,
        renderIcon,
    };

    return (
        <StorySection>
            <ComponentPreview shouldCheckA11Y>
                <CalloutComp {...compProps} />
            </ComponentPreview>
        </StorySection>
    );
};

export default SectionPlayground;
