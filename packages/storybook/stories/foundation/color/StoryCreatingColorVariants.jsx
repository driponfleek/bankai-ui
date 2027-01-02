import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionIntro from './sections/creating-color-variants/SectionIntro';
import SectionWhyLCH from './sections/creating-color-variants/SectionWhyLCH';
import SectionHowWeGenerateVariants from './sections/creating-color-variants/SectionHowWeGenerateVariants';
import SectionFinalNoteToDesigners from './sections/creating-color-variants/SectionFinalNoteToDesigners';
import SectionFurtherReading from './sections/creating-color-variants/SectionFurtherReading';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import { STORY_SUB_TITLE } from './const/storyConst';

const StoryCreatingColorVariants = () => {
    const baseCls = genSBBaseCls('creating-color-variants');

    return (
        <StoryLayout
            contextCls={baseCls}
            title={getLocale(
                'stories.designers.workingWithColor.creatingColorVariants.title',
            )}
            subTitle={STORY_SUB_TITLE}
        >
            <SectionIntro />
            <SectionWhyLCH />
            <SectionHowWeGenerateVariants />
            <SectionFinalNoteToDesigners />
            <SectionFurtherReading />
        </StoryLayout>
    );
};

export default StoryCreatingColorVariants;
