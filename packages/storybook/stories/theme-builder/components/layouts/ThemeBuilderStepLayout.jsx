import cx from 'classnames';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';

// Styles
import './styles/theme-builder-step-layout.scss';

const baseCls = genSBBaseCls('theme-builder-step-layout');

/**
 * Two-column layout shared by the Theme Builder steps. The first child is
 * the left column and the second is the right column; a column without
 * content isn't rendered.
 * @param {Object} props
 * @param {string} [props.mainLabel] - Accessible name for the right column
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {React.ReactNode} [props.children] - The left and right columns' content
 */
const ThemeBuilderStepLayout = (props) => {
    const { mainLabel, contextCls, children } = props;
    // Read by position, not Children.toArray, which drops an empty left column
    const [sidebarContent, mainContent] = [].concat(children);

    return (
        <div className={cx(baseCls, contextCls)}>
            {sidebarContent && (
                <div className={`${baseCls}__sidebar`}>{sidebarContent}</div>
            )}
            {mainContent && (
                <section aria-label={mainLabel} className={`${baseCls}__main`}>
                    {mainContent}
                </section>
            )}
        </div>
    );
};

export default ThemeBuilderStepLayout;
