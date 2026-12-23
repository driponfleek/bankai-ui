import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import ColorTokenTileList from '../../../../../sb-components/lists/ColorTokenTileList';
import DataVisPaletteListItem from './DataVisPaletteListItem';

/**
 * @param {Object} props
 * @param {string} [props.title] - Category heading (e.g. Diverging Colors)
 * @param {Array<{id: string, title: string, colors: Array<{mainContent: string, color: string}>}>} [props.palettes] - Palettes in the category, each rendered under its own heading
 */
const DataVisPaletteCategory = (props) => {
    const { title, palettes = [] } = props;

    return (
        <StorySection>
            <SectionTitle headingLvl={3}>{title}</SectionTitle>
            {palettes.map(({ id, title: paletteTitle, colors }) => (
                <StorySection key={id}>
                    <SectionTitle headingLvl={4}>{paletteTitle}</SectionTitle>
                    <ColorTokenTileList
                        data={colors}
                        renderListItem={DataVisPaletteListItem}
                    />
                </StorySection>
            ))}
        </StorySection>
    );
};

export default DataVisPaletteCategory;
