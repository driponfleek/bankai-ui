import { useId } from 'react';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';

/**
 * A toggle switch with a visible label, for the examples.
 * @param {Object} props
 * @param {Function} props.Switch - ToggleSwitch component to render
 * @param {string} props.label - Visible label text
 */
const LabeledSwitch = (props) => {
    const { Switch, label, ...rest } = props;
    const id = useId();
    const baseCls = genSBBaseCls('labeled-switch');

    return (
        <span className={baseCls}>
            <Switch {...rest} id={id} />
            <label className={`${baseCls}__label`} htmlFor={id}>
                {label}
            </label>
        </span>
    );
};

export default LabeledSwitch;
