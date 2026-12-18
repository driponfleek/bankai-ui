import {
    BannerInfo,
    StorySection,
    SectionTitle,
    genSBBaseCls,
} from '@driponfleek/bankai-lib-storybook';
import HarmonyColorPaletteListItem from '../../components/HarmonyColorPaletteListItem';
import ColorTokenTileList from '../../../../../sb-components/lists/ColorTokenTileList';
import { getLocale } from '../../../../../utils/localeUtils';

// Styles
import './styles/section-palette.scss';

const LOCALE_PREFIX =
    'stories.designers.workingWithColor.colorPaletteGenerator.fewerColors';

/**
 * @param {Object} props
 * @param {Array<Object>} [props.listData] - Array of color data objects to render as harmony color swatches
 * @param {number} [props.requestedCount] - How many colors were asked for, for harmonies that take a count; the explanation shows when fewer came back
 */
const SectionPalette = (props) => {
    const { listData = [], requestedCount } = props;
    const baseCls = genSBBaseCls('section-color-palette');
    const isMissingColors = Boolean(
        requestedCount && listData.length < requestedCount,
    );
    const fewerColorsMsg = getLocale(`${LOCALE_PREFIX}.msg`)
        .replace('{distinct}', listData.length)
        .replace('{requested}', requestedCount);

    return (
        <StorySection contextCls={baseCls}>
            <SectionTitle>Harmony Colors</SectionTitle>
            {isMissingColors && (
                <BannerInfo
                    contextCls={`${baseCls}__fewer-colors-banner`}
                    title={getLocale(`${LOCALE_PREFIX}.title`)}
                    msg={fewerColorsMsg}
                />
            )}
            <ColorTokenTileList
                data={listData}
                renderListItem={HarmonyColorPaletteListItem}
            />
        </StorySection>
    );
};

export default SectionPalette;
