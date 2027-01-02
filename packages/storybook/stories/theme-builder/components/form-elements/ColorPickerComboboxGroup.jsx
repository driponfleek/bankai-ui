/**
 * Group heading in ColorPickerCombobox's list.
 * @param {Object} props
 * @param {string} props.baseCls - Base class name of the combobox
 * @param {string} props.group - The group's name
 */
const ColorPickerComboboxGroup = (props) => {
    const { baseCls, group } = props;

    return <span className={`${baseCls}__group`}>{group}</span>;
};

export default ColorPickerComboboxGroup;
