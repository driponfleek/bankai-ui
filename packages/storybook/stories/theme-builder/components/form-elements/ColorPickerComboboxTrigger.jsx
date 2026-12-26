import { getSwatchStyle } from '../../utils/colorSwatchUtils';

/**
 * Swatch button that opens ColorPickerCombobox's color picker.
 * Copied from form-elements' ColorPickerInputTrigger, which isn't exported.
 * @param {Object} props
 * @param {string} props.baseCls - Base class name of the combobox
 * @param {string} [props.color] - Current color
 * @param {boolean} [props.isDisabled] - Whether the trigger is disabled
 * @param {boolean} [props.isPickerOpen] - Whether the picker is open
 * @param {string} [props.ariaLabel] - Accessible name for the trigger
 * @param {Function} [props.onClick] - Click handler
 */
const ColorPickerComboboxTrigger = (props) => {
    const {
        baseCls,
        color,
        isDisabled = false,
        isPickerOpen = false,
        ariaLabel,
        onClick,
    } = props;

    return (
        <button
            aria-expanded={isPickerOpen}
            aria-label={ariaLabel}
            className={`${baseCls}__trigger`}
            disabled={isDisabled}
            type="button"
            onClick={onClick}
        >
            <span
                className={`${baseCls}__trigger-swatch`}
                style={getSwatchStyle(color, 'transparent')}
            />
        </button>
    );
};

export default ColorPickerComboboxTrigger;
