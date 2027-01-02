import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionPlayground from './sections/form-layout/SectionPlayground';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import { STORY_SUB_TITLE, PKG_JSON } from './const/storyConst';

// Styles
import './styles/story-form-layout.scss';

const StoryFormLayout = (props) => {
    const baseCls = genSBBaseCls('form-layout');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale('stories.components.layouts.formLayout.title')}
            subTitle={STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} />
        </StoryLayout>
    );
};

export default StoryFormLayout;
