import {
    Badge,
    BadgeAffirmative,
    BadgeCautionary,
    BadgeDanger,
    BadgeInfo,
} from '@driponfleek/bankai-ui-badges';
import {
    StorySection,
    ComponentPreview,
} from '@driponfleek/bankai-lib-storybook';

// Constants
import { BADGE_VARIANTS } from '../const/storyConst';

const { AFFIRMATIVE, CAUTIONARY, DANGER, INFO } = BADGE_VARIANTS;
const VARIANT_COMPS = {
    [AFFIRMATIVE]: BadgeAffirmative,
    [CAUTIONARY]: BadgeCautionary,
    [DANGER]: BadgeDanger,
    [INFO]: BadgeInfo,
};

/**
 * @param {Object} props
 * @param {string} [props.variant] - Badge variant name used to resolve the playground component
 */
const SectionPlayground = (props) => {
    const { variant, ...rest } = props;
    const BadgeComp = VARIANT_COMPS[variant] ?? Badge;

    return (
        <StorySection>
            <ComponentPreview shouldCheckA11Y>
                <BadgeComp {...rest}>10</BadgeComp>
            </ComponentPreview>
        </StorySection>
    );
};

export default SectionPlayground;
