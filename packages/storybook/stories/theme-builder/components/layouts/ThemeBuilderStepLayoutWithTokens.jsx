import { useId } from 'react';
import { Heading } from '@driponfleek/bankai-ui-typography';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ThemeBuilderStepLayout from './ThemeBuilderStepLayout';

// Utils
import { getLocale } from '../../../../utils/localeUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

// Styles
import './styles/theme-builder-step-layout-with-tokens.scss';

const baseCls = genSBBaseCls('theme-builder-step-layout-with-tokens');

/**
 * Step layout with the theme's tokens in the right column.
 * @param {Object} props
 * @param {number} [props.headingLvl] - Heading level (1–6); defaults to 2
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {React.ReactNode} [props.children] - Content for the left column
 */
const ThemeBuilderStepLayoutWithTokens = (props) => {
    const { headingLvl = 2, contextCls, children } = props;
    const headingId = useId();
    const label = getLocale(`${LOCALE_PREFIX}.stepLayout.tokens`);

    return (
        <ThemeBuilderStepLayout contextCls={contextCls} mainLabel={label}>
            {children}
            <div className={`${baseCls}__tokens`}>
                <Heading
                    contextCls={`${baseCls}__title`}
                    headingLvl={headingLvl}
                    id={headingId}
                >
                    {label}
                </Heading>
            </div>
        </ThemeBuilderStepLayout>
    );
};

export default ThemeBuilderStepLayoutWithTokens;
