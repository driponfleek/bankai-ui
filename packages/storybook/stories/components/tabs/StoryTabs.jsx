import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ExampleDynamicTabs from './components/ExampleDynamicTabs';
import SectionExamples from './sections/SectionExamples';
import SectionFurtherReading from './sections/SectionFurtherReading';
import SectionProps from './sections/SectionProps';
import SectionPlayground from './sections/SectionPlayground';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import { STORY_SUB_TITLE, PKG_JSON } from './const/storyConst';

// Styles
import './styles/story-tabs.scss';

const StoryTabs = (props) => {
    const {
        hasMicrointeractions,
        isAutomaticSelection,
        isVerticalTabs,
        variant,
    } = props;
    const baseCls = genSBBaseCls('tabs');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale('stories.components.tabViews.tabs.title')}
            subTitle={STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} baseCls={baseCls} />
            <SectionExamples {...props} baseCls={baseCls} />
            <SectionProps />
            <SectionFurtherReading />
            {/* Local dev only until tabs get a default context menu and visual polish */}
            {import.meta.env.DEV && (
                <ExampleDynamicTabs
                    baseCls={baseCls}
                    hasMicrointeractions={hasMicrointeractions}
                    isAutomaticSelection={isAutomaticSelection}
                    isVerticalTabs={isVerticalTabs}
                    variant={variant}
                />
            )}
        </StoryLayout>
    );
};

export default StoryTabs;
