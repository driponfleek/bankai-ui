import cx from 'classnames';
import ToggleSwitch from './ToggleSwitch';

// Styles
import './styles/toggle-switch-square.scss';

/**
 * ToggleSwitch with the square look. Takes the same props as ToggleSwitch.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 */
const ToggleSwitchSquare = (props) => {
    const { contextCls, ...rest } = props;

    return (
        <ToggleSwitch
            {...rest}
            contextCls={cx('bankai-toggle-switch-square', contextCls)}
        />
    );
};

export default ToggleSwitchSquare;
