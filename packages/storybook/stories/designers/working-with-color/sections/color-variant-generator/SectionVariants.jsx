import {
    BannerInfo,
    StorySection,
    ColorVariantsList,
} from '@driponfleek/bankai-lib-storybook';
import { getLocale } from '../../../../../utils/localeUtils';

const LOCALE_PREFIX =
    'stories.designers.workingWithColor.colorVariantsGenerator.hiddenVariants';

/**
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) forwarded to ColorVariantsList
 * @param {string} [props.bannerCls] - Additional CSS class name(s) for the hidden variants banner
 * @param {Array<Object>} [props.variants] - Array of color variant objects forwarded to ColorVariantsList
 * @param {string} [props.hiddenVariantsSummary] - Hidden variants and why; the explanation only shows when this isn't empty
 */
const SectionVariants = (props) => {
    const {
        contextCls,
        bannerCls,
        variants = [],
        hiddenVariantsSummary,
    } = props;
    const explanation = getLocale(`${LOCALE_PREFIX}.msg`);
    const hiddenLabel = getLocale(`${LOCALE_PREFIX}.hiddenLabel`);

    return (
        <StorySection>
            {hiddenVariantsSummary && (
                // TODO: Once Banner keeps its icon and title with custom
                // children, pass the explanation and hidden list as
                // Paragraph children instead of one string with line breaks
                // (and remove the white-space rule in the story styles).
                <BannerInfo
                    contextCls={bannerCls}
                    title={getLocale(`${LOCALE_PREFIX}.title`)}
                    msg={`${explanation}\n\n${hiddenLabel} ${hiddenVariantsSummary}`}
                />
            )}
            <ColorVariantsList
                contextCls={contextCls}
                variants={variants}
                shouldScrollList={false}
            />
        </StorySection>
    );
};

export default SectionVariants;
