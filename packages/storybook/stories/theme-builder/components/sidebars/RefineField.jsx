import { IFLFormFieldComposer } from '@driponfleek/bankai-ui-form-elements';
import { Dropdown } from '@driponfleek/bankai-ui-form-elements-rw';
import { DynamicFormRow } from '@driponfleek/bankai-ui-layouts';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';

// Utils
import { getLocale } from '../../../../utils/localeUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

const DropdownField = IFLFormFieldComposer(Dropdown);
const baseCls = genSBBaseCls('theme-builder-refine-field');

/**
 * Seed dropdown for one Refine field.
 * @param {Object} props
 * @param {{ id: string, keys: string[] }} props.field - The field and the componentSeeds keys it sets
 * @param {string} [props.value] - Selected seed key
 * @param {Array<{ id: string, text: string }>} [props.options] - Seeds to pick from
 * @param {Function} [props.onChange] - Called with { keys, value } when a seed is picked
 * @returns {React.ReactElement} The field
 */
const RefineField = (props) => {
    const {
        field,
        value,
        options = [],
        onChange = RefineField.onChange,
    } = props;
    const label = getLocale(`${LOCALE_PREFIX}.refine.fields.${field.id}`);

    const handleChange = (option) => {
        onChange({ keys: field.keys, value: option.id });
    };

    return (
        <DynamicFormRow>
            <div className={baseCls}>
                {/* react-widgets puts the label's target on a div; aria-label names the control */}
                <DropdownField
                    aria-label={label}
                    data={options}
                    dataKey="id"
                    labelProps={{ content: label }}
                    textField="text"
                    value={value}
                    isLeftAlignedLabel
                    onChange={handleChange}
                />
                {/* TODO: Render the accessibility warning here when the component fails its contrast checks */}
            </div>
        </DynamicFormRow>
    );
};

RefineField.onChange = () => Promise.resolve();

export default RefineField;
