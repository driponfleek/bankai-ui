import { DynamicFormRow } from '@driponfleek/bankai-ui-layouts';
import ColorPickerComboboxField from '../form-elements/ColorPickerComboboxField';

// Utils
import { getLocale } from '../../../../utils/localeUtils';

// Constants
import {
    LOCALE_PREFIX,
    MAPPABLE_SEED_KEYS,
} from '../../const/themeBuilderConst';

/**
 * Color field for one seed.
 * @param {Object} props
 * @param {string} props.baseCls - Base class name of Seeds
 * @param {string} props.seedKey - Seed key
 * @param {string} [props.color] - The seed's color
 * @param {Array<{ hex: string, group: string, note?: string }>} [props.options] - Colors to pick from
 * @param {Function} [props.onChange] - Called with { key, value } when the color changes
 * @returns {React.ReactElement} The field
 */
const SeedField = (props) => {
    const {
        baseCls,
        seedKey,
        color = '',
        options = [],
        onChange = SeedField.onChange,
    } = props;
    const isMappable = MAPPABLE_SEED_KEYS.includes(seedKey);

    const handleChange = (value) => {
        onChange({ key: seedKey, value });
    };

    return (
        <DynamicFormRow>
            <div className={`${baseCls}__field-with-warning`}>
                <ColorPickerComboboxField
                    color={color}
                    contextCls={
                        isMappable ? `${baseCls}__mappable-field` : undefined
                    }
                    labelProps={{
                        content: getLocale(
                            `${LOCALE_PREFIX}.seeds.labels.${seedKey}`,
                        ),
                    }}
                    options={options}
                    isLeftAlignedLabel
                    onChange={handleChange}
                />
                {/* TODO: Render the accessibility warning here when the seed fails its contrast checks */}
            </div>
        </DynamicFormRow>
    );
};

SeedField.onChange = () => Promise.resolve();

export default SeedField;
