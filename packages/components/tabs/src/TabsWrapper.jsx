import cx from 'classnames';

/**
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 */
const TabsWrapper = (props) => {
    const { contextCls, children, ...rest } = props;
    const baseCls = 'bankai-tabs-wrapper';

    return (
        <div {...rest} className={cx(baseCls, contextCls)}>
            {children}
        </div>
    );
};

export default TabsWrapper;
