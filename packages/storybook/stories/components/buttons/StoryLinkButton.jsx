import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionImplementation from './sections/link-button/SectionImplementation';
import SectionPlayground from './sections/link-button/SectionPlayground';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import { STORY_SUB_TITLE, PKG_JSON } from './const/storyConst';

const StoryLinkButton = (props) => {
    const baseCls = genSBBaseCls('link-btn');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale('stories.components.buttons.linkButton.title')}
            subTitle={STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} />
            <SectionImplementation />
        </StoryLayout>
    );
};

export default StoryLinkButton;
