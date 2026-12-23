import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionIntro from './sections/data/SectionIntro';
import SectionFoundationalColors from './sections/data/SectionFoundationalColors';
import SectionPaletteTypes from './sections/data/SectionPaletteTypes';
import SectionCartoColors from './sections/data/SectionCartoColors';
import SectionBrewerColors from './sections/data/SectionBrewerColors';
import StoryLayout from '../../../../sb-components/layout/StoryLayout';

import { getLocale } from '../../../../utils/localeUtils';
import { getFoundationTitle } from '../../../../utils/storiesConfigUtils';

const StoryColorDataVis = () => {
    const baseCls = genSBBaseCls('foundation-color-data-vis');

    return (
        <StoryLayout
            contextCls={baseCls}
            title={getLocale('stories.foundation.color.dataVis.title')}
            subTitle={getFoundationTitle(
                getLocale('titles.designTokens'),
                getLocale('stories.foundation.color.categoryTitle'),
            )}
        >
            <SectionIntro />
            <SectionFoundationalColors />
            <SectionPaletteTypes />
            <SectionCartoColors />
            <SectionBrewerColors />
        </StoryLayout>
    );
};

export default StoryColorDataVis;
