import { useState } from 'react';
import cx from 'classnames';
import ToggleSwitchBusyIcon from './ToggleSwitchBusyIcon';

// Utils
import {
    getToggleSwitchContentRenderer,
    getToggleSwitchExtantProps,
} from './utils/inputUtils';

/**
 * Unstyled switch: a native checkbox with role="switch", a track and a thumb.
 * Use a styled variant (ToggleSwitchClassic, ToggleSwitchInset,
 * ToggleSwitchSquare, ToggleSwitchOutlined) for the Bankai look.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {string} [props.id] - ID for the switch input
 * @param {string} [props.name] - Name attribute for the switch input; left off while disabled or busy so the value isn't submitted
 * @param {string} [props.value] - Value passed back in the onChange callback
 * @param {boolean} [props.isBusy] - Whether to show the busy state; the switch stays focusable but ignores changes
 * @param {boolean} [props.isChecked] - Whether the switch is on (controlled)
 * @param {boolean} [props.isDefaultChecked] - Initial state (uncontrolled)
 * @param {boolean} [props.isDisabled] - Whether the switch is disabled; it stays focusable but ignores changes
 * @param {Function} [props.onChange] - Called with { id, name, value, isChecked, evt }; isChecked is the new state
 * @param {Function} [props.renderBusyIcon] - Renders the track content while busy; replaces the on/off content
 * @param {Function} [props.renderOffIcon] - Renders the track content while off, e.g. a Bankai icon
 * @param {Function} [props.renderOnIcon] - Renders the track content while on, e.g. a Bankai icon
 */
const ToggleSwitch = (props) => {
    const {
        contextCls,
        id,
        name,
        value,
        isBusy = false,
        isChecked,
        isDefaultChecked = false,
        isDisabled = false,
        onChange = ToggleSwitch.onChange,
        renderBusyIcon = ToggleSwitchBusyIcon,
        renderOffIcon,
        renderOnIcon,
    } = props;
    const baseCls = 'bankai-toggle-switch';
    const [uncontrolledIsChecked, setUncontrolledIsChecked] =
        useState(isDefaultChecked);
    const isControlled = isChecked !== undefined;
    const isOn = isControlled ? isChecked : uncontrolledIsChecked;
    const isInactive = isBusy || isDisabled;
    const inputProps = getToggleSwitchExtantProps(props);
    const modCls = {
        [`${baseCls}--is-checked`]: isOn,
        [`${baseCls}--is-busy`]: isBusy,
        [`${baseCls}--is-disabled`]: isDisabled,
    };
    const renderContent = getToggleSwitchContentRenderer({
        isBusy,
        isOn,
        renderBusyIcon,
        renderOffIcon,
        renderOnIcon,
    });
    const content = renderContent?.({ contextCls: `${baseCls}__icon` });
    const handleChange = (evt) => {
        // The input is always controlled, so ignoring the change leaves it as is
        if (isInactive) {
            return;
        }

        const nextIsChecked = evt.target.checked;

        if (!isControlled) {
            setUncontrolledIsChecked(nextIsChecked);
        }

        onChange({ id, name, value, isChecked: nextIsChecked, evt });
    };

    return (
        <span className={cx(baseCls, modCls, contextCls)}>
            <input
                {...inputProps}
                className={`${baseCls}__input`}
                type="checkbox"
                role="switch"
                id={id}
                name={isInactive ? undefined : name}
                value={value}
                checked={isOn}
                aria-busy={isBusy || undefined}
                aria-disabled={isInactive || undefined}
                onChange={handleChange}
            />
            <span className={`${baseCls}__track`} aria-hidden="true">
                {content && (
                    <span className={`${baseCls}__content`}>{content}</span>
                )}
                <span className={`${baseCls}__thumb`} />
            </span>
        </span>
    );
};

ToggleSwitch.onChange = () => Promise.resolve();

export default ToggleSwitch;
