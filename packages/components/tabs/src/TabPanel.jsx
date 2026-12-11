import cx from 'classnames';

// Styles
import './styles/tab-panel.scss';

/**
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {boolean} [props.isActive] - Whether the panel belongs to the active tab
 * @param {string} [props.tabId] - The consumer's ID for the panel's tab
 */
const TabPanel = (props) => {
    // eslint-disable-next-line no-unused-vars
    const { contextCls, isActive, tabId, children, ...rest } = props;
    const baseCls = 'bankai-tab-panel';

    return (
        <div {...rest} className={cx(baseCls, contextCls)}>
            {children}
        </div>
    );
};

export default TabPanel;
