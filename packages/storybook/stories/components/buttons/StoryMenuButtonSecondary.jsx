import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionImplementation from './sections/menu-button/SectionImplementation';
import SectionPlayground from './sections/menu-button/SectionPlayground';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import {
    MENU_BTNS_STORY_SUB_TITLE,
    PKG_JSON,
    BUTTON_VARIANTS,
} from './const/storyConst';

const { SECONDARY } = BUTTON_VARIANTS;

const StoryMenuButtonSecondary = (props) => {
    const baseCls = genSBBaseCls('menu-button-secondary');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale(
                'stories.components.buttons.menuButtonSecondary.title',
            )}
            subTitle={MENU_BTNS_STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} variant={SECONDARY} />
            <SectionImplementation variant="Secondary" />
        </StoryLayout>
    );
};

export default StoryMenuButtonSecondary;
