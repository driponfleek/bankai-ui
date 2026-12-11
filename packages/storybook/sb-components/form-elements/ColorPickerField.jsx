import { useState } from 'react';
import {
    ColorPickerInput,
    IFLFormFieldComposer,
} from '@driponfleek/bankai-ui-form-elements';

const CPIField = IFLFormFieldComposer(ColorPickerInput);

const formatColor = (colorVal) => (colorVal ?? '').toLowerCase();

/**
 * Color field for the generator stories. The field shows every change right
 * away, but onChange only fires once the color settles (after dragging stops
 * or typing pauses), so expensive token or palette generation doesn't run on
 * every pointer move.
 * @param {Object} props
 * @param {string} [props.color] - Current color value
 * @param {string} [props.fieldId] - Field identifier passed as the second argument to onChange
 * @param {string} [props.value] - Current input value
 * @param {Function} [props.onChange] - Called with the formatted color value and fieldId once the color settles
 */
const ColorPickerField = (props) => {
    const {
        color,
        fieldId,
        value,
        onChange = ColorPickerField.onChange,
        ...rest
    } = props;
    const [draftColor, setDraftColor] = useState();
    const displayColor = draftColor ?? color;
    const handleChange = (colorVal) => {
        setDraftColor(formatColor(colorVal));
    };
    const handleChangeComplete = (colorVal) => {
        setDraftColor();
        onChange(formatColor(colorVal), fieldId);
    };

    return (
        <CPIField
            {...rest}
            color={displayColor}
            value={draftColor ?? value}
            onChange={handleChange}
            onChangeComplete={handleChangeComplete}
        />
    );
};

ColorPickerField.onChange = () => Promise.resolve();

export default ColorPickerField;
