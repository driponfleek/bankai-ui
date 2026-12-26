import { useId } from 'react';
import AccordionsPreview from './AccordionsPreview';
import AvatarsPreview from './AvatarsPreview';
import BadgesPreview from './BadgesPreview';
import BannersPreview from './BannersPreview';
import ButtonsPreview from './ButtonsPreview';
import CalloutsPreview from './CalloutsPreview';
import FormsPreview from './FormsPreview';
import LoadingPreview from './LoadingPreview';
import TabsPreview from './TabsPreview';
import TooltipsPreview from './TooltipsPreview';
import TypographyPreview from './TypographyPreview';
import { Heading, Paragraph } from '@driponfleek/bankai-ui-typography';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';

// Utils
import { getLocale } from '../../../../utils/localeUtils';
import { getThemeBuilderPreviewCls } from '../../utils/themeBuilderPreviewUtils';

// Constants
import { LOCALE_PREFIX, STYLE_FAMILIES } from '../../const/themeBuilderConst';

// Styles
import './styles/theme-builder-preview.scss';

const PREVIEW_PREFIX = `${LOCALE_PREFIX}.preview`;
const baseCls = genSBBaseCls('theme-builder-preview');

/**
 * Preview of the theme being built, in one mode.
 * @param {Object} props
 * @param {boolean} [props.isDarkMode] - Whether to show the dark theme; defaults to light
 * @param {string} [props.styleFamily] - The theme's style family, from STYLE_FAMILIES; defaults to Modern
 * @param {string} [props.shape] - The theme's shape, from RADIUS_SHAPES or CUT_SHAPES; defaults to the family's default
 * @param {number} [props.headingLvl] - Heading level (1–6); defaults to 2
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 */
const ThemeBuilderPreview = (props) => {
    const {
        isDarkMode = false,
        styleFamily = STYLE_FAMILIES.MODERN,
        shape,
        headingLvl = 2,
        contextCls,
    } = props;
    const titleId = useId();
    const sharedProps = { baseCls, headingLvl };

    return (
        <section
            aria-labelledby={titleId}
            className={getThemeBuilderPreviewCls(
                { isDarkMode, styleFamily, shape, contextCls },
                baseCls,
            )}
        >
            <Heading
                contextCls={`${baseCls}__title`}
                headingLvl={headingLvl}
                id={titleId}
            >
                {getLocale(
                    `${PREVIEW_PREFIX}.${isDarkMode ? 'dark' : 'light'}`,
                )}
            </Heading>
            <div className={`${baseCls}__content`}>
                <TypographyPreview {...sharedProps} />
                <ButtonsPreview {...sharedProps} />
                <FormsPreview {...sharedProps} />
                <AvatarsPreview {...sharedProps} />
                <BadgesPreview {...sharedProps} />
                <LoadingPreview {...sharedProps} />
                <BannersPreview {...sharedProps} />
                <CalloutsPreview {...sharedProps} />
                <TabsPreview {...sharedProps} />
                <AccordionsPreview {...sharedProps} />
                <TooltipsPreview {...sharedProps} />
            </div>
        </section>
    );
};

export default ThemeBuilderPreview;
