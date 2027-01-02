import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ExampleDynamicItems from './components/ExampleDynamicItems';
import SectionExamples from './sections/SectionExamples';
import SectionFurtherReading from './sections/SectionFurtherReading';
import SectionImplementation from './sections/SectionImplementation';
import SectionPlayground from './sections/SectionPlayground';
import SectionProps from './sections/SectionProps';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import { STORY_SUB_TITLE, PKG_JSON } from './const/storyConst';

// Styles
import './styles/story-accordions.scss';

const StoryAccordion = (props) => {
    const { isMultiExpand, shouldKeepOneExpanded } = props;
    const baseCls = genSBBaseCls('accordions');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale('stories.components.accordions.accordion.title')}
            subTitle={STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} />
            <SectionImplementation />
            <SectionExamples />
            <SectionProps />
            <SectionFurtherReading />
            {import.meta.env.DEV && (
                <ExampleDynamicItems
                    isMultiExpand={isMultiExpand}
                    shouldKeepOneExpanded={shouldKeepOneExpanded}
                />
            )}
        </StoryLayout>
    );
};

export default StoryAccordion;
