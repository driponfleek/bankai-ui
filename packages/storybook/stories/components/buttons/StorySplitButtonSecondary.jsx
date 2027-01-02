import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionImplementation from './sections/split-button/SectionImplementation';
import SectionPlayground from './sections/split-button/SectionPlayground';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import {
    SPLIT_BTNS_STORY_SUB_TITLE,
    PKG_JSON,
    BUTTON_VARIANTS,
} from './const/storyConst';

const { SECONDARY } = BUTTON_VARIANTS;

const StorySplitButtonSecondary = (props) => {
    const baseCls = genSBBaseCls('split-button-secondary');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale(
                'stories.components.buttons.splitButtonSecondary.title',
            )}
            subTitle={SPLIT_BTNS_STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} variant={SECONDARY} />
            <SectionImplementation variant="Secondary" />
        </StoryLayout>
    );
};

export default StorySplitButtonSecondary;
