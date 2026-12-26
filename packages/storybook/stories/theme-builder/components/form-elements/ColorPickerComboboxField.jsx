import cx from 'classnames';
import { IFLFormFieldComposer } from '@driponfleek/bankai-ui-form-elements';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ColorPickerCombobox from './ColorPickerCombobox';

// Styles
import './styles/color-picker-combobox-field.scss';

const ComposedColorPickerCombobox = IFLFormFieldComposer(ColorPickerCombobox);
const baseCls = genSBBaseCls('color-picker-combobox-field');

/**
 * ColorPickerCombobox in an infield-label form field.
 * @param {Object} props - IFLFormFieldComposer and ColorPickerCombobox props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @returns {React.ReactElement} The field
 */
const ColorPickerComboboxField = (props) => {
    const { contextCls } = props;

    return (
        <ComposedColorPickerCombobox
            {...props}
            contextCls={cx(baseCls, contextCls)}
        />
    );
};

export default ColorPickerComboboxField;
