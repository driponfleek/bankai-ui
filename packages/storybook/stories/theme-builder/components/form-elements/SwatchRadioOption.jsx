import { getSwatchStyle } from '../../utils/colorSwatchUtils';
import { getSwatchRadioOptionCls } from '../../utils/swatchRadioGroupUtils';

/**
 * Color option in a SwatchRadioGroup.
 * @param {Object} props
 * @param {string} props.baseCls - Base class name of the group
 * @param {string} props.name - Radio name shared by the group
 * @param {string} props.color - Hex color of the option
 * @param {string} [props.text] - Visible text under the swatch
 * @param {boolean} [props.isChecked] - Whether the option is selected
 * @param {Function} props.onChange - Native change handler
 */
const SwatchRadioOption = (props) => {
    const { baseCls, name, color, text, isChecked = false, onChange } = props;

    return (
        <label className={getSwatchRadioOptionCls(props, baseCls)}>
            <input
                checked={isChecked}
                className={`${baseCls}__input`}
                name={name}
                type="radio"
                value={color}
                onChange={onChange}
            />
            <span className={`${baseCls}__ring`}>
                <span
                    aria-hidden="true"
                    className={`${baseCls}__swatch`}
                    style={getSwatchStyle(color)}
                />
            </span>
            {!!text && (
                <span className={`${baseCls}__text`}>
                    {text}
                    {/* Pause between the text and the hex for screen readers */}
                    <span className={`${baseCls}__sr-only`}>,</span>
                </span>
            )}
            <span className={`${baseCls}__sr-only`}>{color}</span>
        </label>
    );
};

export default SwatchRadioOption;
