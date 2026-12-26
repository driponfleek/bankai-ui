/**
 * Color option in ColorPickerCombobox's list.
 * @param {Object} props
 * @param {string} props.baseCls - Base class name of the combobox
 * @param {{ hex: string, note?: string }} props.item - The color option
 */
const ColorPickerComboboxOption = (props) => {
    const { baseCls, item } = props;

    return (
        <span className={`${baseCls}__option`}>
            <span
                aria-hidden="true"
                className={`${baseCls}__option-swatch`}
                style={{ backgroundColor: item.hex }}
            />
            <span className={`${baseCls}__option-hex`}>{item.hex}</span>
            {item.note && (
                <span className={`${baseCls}__option-note`}>{item.note}</span>
            )}
        </span>
    );
};

export default ColorPickerComboboxOption;
