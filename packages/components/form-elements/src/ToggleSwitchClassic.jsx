import cx from 'classnames';
import ToggleSwitch from './ToggleSwitch';

// Styles
import './styles/toggle-switch-classic.scss';

/**
 * ToggleSwitch with the classic look. Takes the same props as ToggleSwitch.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 */
const ToggleSwitchClassic = (props) => {
    const { contextCls, ...rest } = props;

    return (
        <ToggleSwitch
            {...rest}
            contextCls={cx('bankai-toggle-switch-classic', contextCls)}
        />
    );
};

export default ToggleSwitchClassic;
