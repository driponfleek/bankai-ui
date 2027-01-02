import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ThemeBuilderStepLayout from './ThemeBuilderStepLayout';
import ThemeBuilderPreview from '../previews/ThemeBuilderPreview';

// Utils
import { getLocale } from '../../../../utils/localeUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

// Styles
import './styles/theme-builder-step-layout-with-preview.scss';

const baseCls = genSBBaseCls('theme-builder-step-layout-with-preview');

/**
 * Step layout with the light and dark theme previews in the right column.
 * @param {Object} props
 * @param {string} [props.styleFamily] - The theme's style family
 * @param {string} [props.shape] - The theme's shape
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {React.ReactNode} [props.children] - Content for the left column
 */
const ThemeBuilderStepLayoutWithPreview = (props) => {
    const { styleFamily, shape, contextCls, children } = props;

    return (
        <ThemeBuilderStepLayout
            contextCls={contextCls}
            mainLabel={getLocale(`${LOCALE_PREFIX}.stepLayout.preview`)}
        >
            {children}
            <div className={`${baseCls}__previews`}>
                <ThemeBuilderPreview shape={shape} styleFamily={styleFamily} />
                <ThemeBuilderPreview
                    isDarkMode
                    shape={shape}
                    styleFamily={styleFamily}
                />
            </div>
        </ThemeBuilderStepLayout>
    );
};

export default ThemeBuilderStepLayoutWithPreview;
