import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionImplementation from './sections/split-button/SectionImplementation';
import SectionPlayground from './sections/split-button/SectionPlayground';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import { SPLIT_BTNS_STORY_SUB_TITLE, PKG_JSON } from './const/storyConst';

const StorySplitButton = (props) => {
    const baseCls = genSBBaseCls('split-btn');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale('stories.components.buttons.splitButton.title')}
            subTitle={SPLIT_BTNS_STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} />
            <SectionImplementation />
        </StoryLayout>
    );
};

export default StorySplitButton;
