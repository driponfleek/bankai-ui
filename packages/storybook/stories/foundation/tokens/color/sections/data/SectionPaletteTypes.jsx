import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import {
    Paragraph,
    OmniList,
    OmniListItem,
} from '@driponfleek/bankai-ui-typography';
import { getLocale } from '../../../../../../utils/localeUtils';

const SectionPaletteTypes = () => {
    return (
        <StorySection>
            <SectionTitle>
                {getLocale(
                    'stories.foundation.color.dataVis.paletteTypes.title',
                )}
            </SectionTitle>
            <StorySection>
                <SectionTitle headingLvl={3}>
                    {getLocale(
                        'stories.foundation.color.dataVis.diverging.title',
                    )}
                </SectionTitle>
                <Paragraph>
                    Diverging palettes are ideal for data that centers around a
                    meaningful midpoint—like zero, average, or a baseline—where
                    values can go above or below that point. They use
                    contrasting colors at each end with a neutral or lighter
                    tone in the middle, making it easy to spot positive vs.
                    negative trends or deviations from a norm.
                </Paragraph>
                <Paragraph>
                    Use diverging palettes when you want to&#58;
                </Paragraph>
                <OmniList>
                    <OmniListItem>
                        Show change, difference, or deviation (e.g., gain vs.
                        loss).
                    </OmniListItem>
                    <OmniListItem>
                        Emphasize values moving in two directions from a center
                        point.
                    </OmniListItem>
                    <OmniListItem>
                        Help users quickly identify which side of the midpoint a
                        value falls on.
                    </OmniListItem>
                </OmniList>
            </StorySection>
            <StorySection>
                <SectionTitle headingLvl={3}>
                    {getLocale(
                        'stories.foundation.color.dataVis.qualitative.title',
                    )}
                </SectionTitle>
                <Paragraph>
                    Qualitative palettes are designed for categorical data—where
                    colors represent distinct groups or labels without any
                    inherent order or progression. Each color is visually
                    distinct but carries equal weight, making these palettes
                    great for comparisons where no single item should stand out
                    more than another.
                </Paragraph>
                <Paragraph>
                    Use qualitative palettes when you want to&#58;
                </Paragraph>
                <OmniList>
                    <OmniListItem>
                        Represent categories, groups, or segments.
                    </OmniListItem>
                    <OmniListItem>
                        Show labels like departments, user types, or regions.
                    </OmniListItem>
                    <OmniListItem>
                        Avoid implying hierarchy or value with color.
                    </OmniListItem>
                </OmniList>
            </StorySection>
            <StorySection>
                <SectionTitle headingLvl={3}>
                    {getLocale(
                        'stories.foundation.color.dataVis.sequential.title',
                    )}
                </SectionTitle>
                <Paragraph>
                    Sequential palettes are meant for ordered data that
                    progresses from low to high. These palettes typically vary
                    in lightness, sometimes hue, to create a smooth gradient.
                    Lighter shades represent lower values; darker or more
                    intense shades represent higher values.
                </Paragraph>
                <Paragraph>
                    Use sequential palettes when you want to&#58;
                </Paragraph>
                <OmniList>
                    <OmniListItem>
                        Show magnitude or quantity (e.g., counts, percentages).
                    </OmniListItem>
                    <OmniListItem>
                        Highlight progression, intensity, or density.
                    </OmniListItem>
                    <OmniListItem>
                        Visualize values along a continuous scale.
                    </OmniListItem>
                </OmniList>
            </StorySection>
        </StorySection>
    );
};

export default SectionPaletteTypes;
