import cx from 'classnames';
import ToggleSwitch from './ToggleSwitch';

// Styles
import './styles/toggle-switch-outlined.scss';

/**
 * ToggleSwitch with the outlined look. Takes the same props as ToggleSwitch.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 */
const ToggleSwitchOutlined = (props) => {
    const { contextCls, ...rest } = props;

    return (
        <ToggleSwitch
            {...rest}
            contextCls={cx('bankai-toggle-switch-outlined', contextCls)}
        />
    );
};

export default ToggleSwitchOutlined;
