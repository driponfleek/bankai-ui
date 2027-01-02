import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionImplementation from './sections/menu-button/SectionImplementation';
import SectionPlayground from './sections/menu-button/SectionPlayground';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import { MENU_BTNS_STORY_SUB_TITLE, PKG_JSON } from './const/storyConst';

const StoryMenuButton = (props) => {
    const baseCls = genSBBaseCls('menu-btn');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale('stories.components.buttons.menuButton.title')}
            subTitle={MENU_BTNS_STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} />
            <SectionImplementation />
        </StoryLayout>
    );
};

export default StoryMenuButton;
