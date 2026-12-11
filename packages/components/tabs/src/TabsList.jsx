import cx from 'classnames';

// Styles
import './styles/tabs-list.scss';

/**
 * @param {Object} props
 * @param {Object} [props.ref] - Ref to the root element
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {boolean} [props.isVerticalTabs] - Whether the tab list is vertical; sets aria-orientation
 */
const TabsList = (props) => {
    const {
        contextCls,
        isVerticalTabs = false,
        ref,
        children,
        ...rest
    } = props;
    const baseCls = 'bankai-tabs-list';

    return (
        <div
            {...rest}
            ref={ref}
            className={cx(baseCls, contextCls)}
            role="tablist"
            aria-orientation={isVerticalTabs ? 'vertical' : undefined}
        >
            {children}
        </div>
    );
};

export default TabsList;
