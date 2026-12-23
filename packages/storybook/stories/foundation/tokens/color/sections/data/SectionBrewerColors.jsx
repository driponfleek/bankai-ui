import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Hyperlink } from '@driponfleek/bankai-ui-navigation';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import DataVisPaletteCategory from '../../components/DataVisPaletteCategory';
import { getLocale } from '../../../../../../utils/localeUtils';

// Utils
import { getBrewerPaletteData } from '../../utils/dataVisStoryUtils';

const SectionBrewerColors = () => {
    const { diverging, qualitative, sequential } = getBrewerPaletteData();

    return (
        <StorySection>
            <SectionTitle>
                {getLocale('stories.foundation.color.dataVis.brewer.title')}
            </SectionTitle>
            <Paragraph>
                <Hyperlink
                    href="https://colorbrewer2.org/"
                    shouldOpenInNewWindow
                >
                    ColorBrewer
                </Hyperlink>{' '}
                palettes are designed to be colorblind-friendly—meaning the
                colors are easier to tell apart for people with common forms of
                color vision deficiency. Each one sticks to the number of colors
                recommended by ColorBrewer for that purpose.
            </Paragraph>
            <DataVisPaletteCategory
                title={getLocale(
                    'stories.foundation.color.dataVis.diverging.title',
                )}
                palettes={diverging}
            />
            <DataVisPaletteCategory
                title={getLocale(
                    'stories.foundation.color.dataVis.qualitative.title',
                )}
                palettes={qualitative}
            />
            <DataVisPaletteCategory
                title={getLocale(
                    'stories.foundation.color.dataVis.sequential.title',
                )}
                palettes={sequential}
            />
        </StorySection>
    );
};

export default SectionBrewerColors;
