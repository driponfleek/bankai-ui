import { forwardRef } from 'react';
import cx from 'classnames';

// Styles
import './styles/tab.scss';

/**
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {boolean} [props.isActive] - Whether the tab is the active tab
 * @param {boolean} [props.isDisabled] - Whether the tab is disabled
 * @param {boolean} [props.isFocused] - Whether the tab has keyboard focus
 * @param {Function} [props.renderIcon] - Render function for the tab icon
 * @param {string} [props.tabId] - The consumer's ID for the tab
 * @param {string} [props.text] - Tab label text
 */
const Tab = forwardRef((props, ref) => {
    const {
        contextCls,
        isActive = false,
        isDisabled = false,
        // eslint-disable-next-line no-unused-vars
        isFocused,
        // eslint-disable-next-line no-unused-vars
        tabId,
        children,
        renderIcon,
        text,
        ...rest
    } = props;
    const baseCls = 'bankai-tab';
    const modCls = {
        [`${baseCls}--is-active`]: isActive,
        [`${baseCls}--is-disabled`]: isDisabled,
    };

    return (
        <div {...rest} ref={ref} className={cx(baseCls, modCls, contextCls)}>
            {!children && (
                <div className={`${baseCls}__content`}>
                    <div className={`${baseCls}__content-inner`}>
                        {!!renderIcon && (
                            <span className={`${baseCls}__icon-container`}>
                                <span className={`${baseCls}__icon-safe-space`}>
                                    {renderIcon({
                                        contextCls: `${baseCls}__icon`,
                                    })}
                                </span>
                            </span>
                        )}
                        {!!text && (
                            <span className={`${baseCls}__text-container`}>
                                <span className={`${baseCls}__text`}>
                                    {text}
                                </span>
                            </span>
                        )}
                    </div>
                </div>
            )}
            {children}
        </div>
    );
});

Tab.displayName = 'Tab';

export default Tab;
