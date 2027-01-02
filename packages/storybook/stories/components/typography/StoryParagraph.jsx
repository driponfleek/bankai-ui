import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionPlayground from './sections/paragraph/SectionPlayground';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import { STORY_SUB_TITLE, PKG_JSON } from './const/storyConst';

const StoryParagraph = (props) => {
    const baseCls = genSBBaseCls('paragraph');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale('stories.components.typography.paragraph.title')}
            subTitle={STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} />
        </StoryLayout>
    );
};

export default StoryParagraph;
