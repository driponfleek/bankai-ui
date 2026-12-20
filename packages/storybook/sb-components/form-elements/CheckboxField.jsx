import {
    FormFieldComposer,
    Checkbox,
    FORM_FIELD_COMP_VARIANTS,
} from '@driponfleek/bankai-ui-form-elements';

const { INLINE_RIGHT } = FORM_FIELD_COMP_VARIANTS;
const CheckboxWithLabel = FormFieldComposer(Checkbox);

/**
 * @param {Object} props
 * @param {string} [props.fieldId] - Field identifier passed as the second argument to onChange
 * @param {Function} [props.onChange] - Called with checkbox params and fieldId on change
 */
const CheckboxField = (props) => {
    const { onChange = CheckboxField.onChange, fieldId, ...rest } = props;
    const handleChange = (params) => {
        onChange(params, fieldId);
    };

    return (
        <CheckboxWithLabel
            {...rest}
            onChange={handleChange}
            variant={INLINE_RIGHT}
        />
    );
};

CheckboxField.onChange = () => Promise.resolve();

export default CheckboxField;
