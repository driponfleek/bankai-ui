import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionExamples from './sections/toggle-switch/SectionExamples';
import SectionFurtherReading from './sections/toggle-switch/SectionFurtherReading';
import SectionImplementation from './sections/toggle-switch/SectionImplementation';
import SectionPlayground from './sections/toggle-switch/SectionPlayground';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import { STORY_SUB_TITLE, PKG_JSON } from './const/storyConst';

// Styles
import './styles/story-toggle-switch.scss';

const StoryToggleSwitch = (props) => {
    const baseCls = genSBBaseCls('toggle-switch');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale(
                'stories.components.formElements.toggleSwitch.title',
            )}
            subTitle={STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} />
            <SectionImplementation />
            <SectionExamples />
            <SectionFurtherReading />
        </StoryLayout>
    );
};

export default StoryToggleSwitch;
