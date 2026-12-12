import cx from 'classnames';
import ToggleSwitch from './ToggleSwitch';

// Styles
import './styles/toggle-switch-inset.scss';

/**
 * ToggleSwitch with the inset look. Takes the same props as ToggleSwitch.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 */
const ToggleSwitchInset = (props) => {
    const { contextCls, ...rest } = props;

    return (
        <ToggleSwitch
            {...rest}
            contextCls={cx('bankai-toggle-switch-inset', contextCls)}
        />
    );
};

export default ToggleSwitchInset;
