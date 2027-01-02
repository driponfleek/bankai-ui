import {
    Banner,
    BannerAffirmative,
    BannerCautionary,
    BannerDanger,
    BannerInfo,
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
    [AFFIRMATIVE]: BannerAffirmative,
    [CAUTIONARY]: BannerCautionary,
    [DANGER]: BannerDanger,
    [INFO]: BannerInfo,
};
const VARIANT_ICONS = {
    [AFFIRMATIVE]: BankaiCircleCheck,
    [CAUTIONARY]: BankaiTriangleAlert,
    [DANGER]: BankaiTriangleAlert,
    [INFO]: BankaiCircleInfo,
};

/**
 * @param {Object} props
 * @param {string} [props.variant] - Banner variant name used to resolve the playground component
 */
const SectionPlayground = (props) => {
    const { variant, ...rest } = props;
    const BannerComp = VARIANT_COMPS[variant] ?? Banner;
    const Icon = VARIANT_ICONS[variant] ?? BankaiCloud;
    const renderIcon = (iconProps) => <Icon {...iconProps} />;
    const compProps = {
        ...rest,
        renderIcon,
    };

    return (
        <StorySection>
            <ComponentPreview shouldCheckA11Y>
                <BannerComp {...compProps} />
            </ComponentPreview>
        </StorySection>
    );
};

export default SectionPlayground;
