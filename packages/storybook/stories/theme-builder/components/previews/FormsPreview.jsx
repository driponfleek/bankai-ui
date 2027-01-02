import { Heading } from '@driponfleek/bankai-ui-typography';
import {
    Checkbox,
    IFLFormFieldComposer,
    FormFieldComposer,
    Radio,
    TextInput,
    Textarea,
    ToggleSwitchClassic,
    FORM_FIELD_COMP_VARIANTS,
} from '@driponfleek/bankai-ui-form-elements';
import {
    DatePicker,
    Dropdown,
    Multiselect,
} from '@driponfleek/bankai-ui-form-elements-rw';
import {
    DynamicFormLayout,
    DynamicFormSection,
    DynamicFormRow,
    RetainLayoutComposer,
} from '@driponfleek/bankai-ui-layouts';

const TextInputField = IFLFormFieldComposer(TextInput);
const TextareaField = IFLFormFieldComposer(Textarea);
const CheckboxField = FormFieldComposer(Checkbox);
const RadioField = FormFieldComposer(Radio);
const ToggleField = FormFieldComposer(ToggleSwitchClassic);
const DatePickerField = IFLFormFieldComposer(DatePicker);
const DropdownField = IFLFormFieldComposer(Dropdown);
const MultiselectField = IFLFormFieldComposer(Multiselect);
const FormSectionWithPassthrough = RetainLayoutComposer(DynamicFormSection);
const { INLINE_RIGHT } = FORM_FIELD_COMP_VARIANTS;
const fruits = ['Apple', 'Banana', 'Cherry', 'Pear'];

const FormsPreview = (props) => {
    const { baseCls, headingLvl = 2 } = props;

    return (
        <div className={`${baseCls}__example ${baseCls}__form-example`}>
            <Heading
                headingLvl={headingLvl + 1}
                contextCls={`${baseCls}__example-title`}
            >
                Forms
            </Heading>
            <DynamicFormLayout>
                <FormSectionWithPassthrough>
                    <DynamicFormRow>
                        <TextInputField
                            labelProps={{ content: 'Text Input' }}
                            isLeftAlignedLabel
                        />
                    </DynamicFormRow>
                    <DynamicFormRow>
                        <TextInputField
                            labelProps={{ content: 'Text Input Error' }}
                            isLeftAlignedLabel
                            hasError
                            shouldIncludeError
                            errorProps={{ children: 'This field is required.' }}
                        />
                    </DynamicFormRow>
                    <DynamicFormRow>
                        <TextInputField
                            labelProps={{ content: 'Disabled Text Input' }}
                            isLeftAlignedLabel
                            defaultValue="Dana Yu"
                            isDisabled
                        />
                    </DynamicFormRow>
                    <DynamicFormRow>
                        <TextareaField labelProps={{ content: 'Textarea' }} />
                    </DynamicFormRow>
                    <DynamicFormRow>
                        <DatePickerField
                            labelProps={{ content: 'Date Picker' }}
                            isLeftAlignedLabel
                        />
                    </DynamicFormRow>
                    {/* react-widgets puts the id on a div, which a <label for> can't name; remove the aria-labels once react-widgets is replaced */}
                    <DynamicFormRow>
                        <DropdownField
                            labelProps={{ content: 'Dropdown' }}
                            aria-label="Dropdown"
                            isLeftAlignedLabel
                            data={fruits}
                            defaultValue="Banana"
                        />
                    </DynamicFormRow>
                    <DynamicFormRow>
                        <MultiselectField
                            labelProps={{ content: 'Multiselect' }}
                            inputProps={{ 'aria-label': 'Multiselect' }}
                            isLeftAlignedLabel
                            data={fruits}
                            defaultValue={['Apple', 'Pear']}
                        />
                    </DynamicFormRow>
                    <DynamicFormRow>
                        <CheckboxField
                            labelProps={{ content: 'Checkbox' }}
                            variant={INLINE_RIGHT}
                        />
                        <CheckboxField
                            labelProps={{ content: 'Checkbox' }}
                            variant={INLINE_RIGHT}
                            isChecked
                        />
                        <CheckboxField
                            labelProps={{ content: 'Disabled Checkbox' }}
                            variant={INLINE_RIGHT}
                            isDisabled
                        />
                        <CheckboxField
                            labelProps={{ content: 'Disabled Checkbox' }}
                            variant={INLINE_RIGHT}
                            isChecked
                            isDisabled
                        />
                    </DynamicFormRow>
                    <DynamicFormRow>
                        <RadioField
                            labelProps={{ content: 'Radio' }}
                            variant={INLINE_RIGHT}
                        />
                        <RadioField
                            labelProps={{ content: 'Radio' }}
                            variant={INLINE_RIGHT}
                            isChecked
                        />
                        <RadioField
                            labelProps={{ content: 'Disabled Radio' }}
                            variant={INLINE_RIGHT}
                            isDisabled
                        />
                        <RadioField
                            labelProps={{ content: 'Disabled Radio' }}
                            variant={INLINE_RIGHT}
                            isChecked
                            isDisabled
                        />
                    </DynamicFormRow>
                    <DynamicFormRow>
                        <ToggleField
                            labelProps={{ content: 'Toggle' }}
                            variant={INLINE_RIGHT}
                            isChecked={false}
                        />
                        <ToggleField
                            labelProps={{ content: 'Toggle' }}
                            variant={INLINE_RIGHT}
                            isChecked
                        />
                        <ToggleField
                            labelProps={{ content: 'Disabled Toggle' }}
                            variant={INLINE_RIGHT}
                            isChecked={false}
                            isDisabled
                        />
                        <ToggleField
                            labelProps={{ content: 'Disabled Toggle' }}
                            variant={INLINE_RIGHT}
                            isChecked
                            isDisabled
                        />
                    </DynamicFormRow>
                </FormSectionWithPassthrough>
            </DynamicFormLayout>
        </div>
    );
};

export default FormsPreview;
