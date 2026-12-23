import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Hyperlink } from '@driponfleek/bankai-ui-navigation';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import DataVisPaletteCategory from '../../components/DataVisPaletteCategory';
import { getLocale } from '../../../../../../utils/localeUtils';

// Utils
import { getCartoPaletteData } from '../../utils/dataVisStoryUtils';

const SectionCartoColors = () => {
    const { diverging, qualitative, sequential } = getCartoPaletteData();

    return (
        <StorySection>
            <SectionTitle>
                {getLocale('stories.foundation.color.dataVis.carto.title')}
            </SectionTitle>
            <Paragraph>
                <Hyperlink
                    href="https://carto.com/carto-colors/"
                    shouldOpenInNewWindow
                >
                    CARTOColors
                </Hyperlink>{' '}
                are palettes made by CARTO for maps and charts. The Safe palette
                is built for colorblind accessibility. CARTOColors are licensed
                under CC BY 4.0.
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

export default SectionCartoColors;
