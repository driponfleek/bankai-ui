import {
    Checkbox,
    FormFieldComposer,
    FORM_FIELD_COMP_VARIANTS,
    IFLFormFieldComposer,
    TextInput,
} from '@driponfleek/bankai-ui-form-elements';
import { Dropdown } from '@driponfleek/bankai-ui-form-elements-rw';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';

// Utils
import { getLocale } from '../../../../utils/localeUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

// Styles
import './styles/token-filters.scss';

const SearchField = IFLFormFieldComposer(TextInput);
const DropdownField = IFLFormFieldComposer(Dropdown);
const CheckboxField = FormFieldComposer(Checkbox);
const { INLINE_RIGHT } = FORM_FIELD_COMP_VARIANTS;
const FILTERS_PREFIX = `${LOCALE_PREFIX}.tokenFilters`;
const baseCls = genSBBaseCls('token-filters');

/**
 * Search and filters for the token tables.
 * @param {Object} props
 * @param {string} [props.query] - Search text
 * @param {string} [props.group] - ID of the selected group
 * @param {Array<{ id: string, text: string }>} [props.groupOptions] - Groups to choose from
 * @param {boolean} [props.isFailingOnly] - Whether only failing tokens show
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {Function} [props.onQueryChange] - Called with the new search text
 * @param {Function} [props.onGroupChange] - Called with the selected group's ID
 * @param {Function} [props.onFailingOnlyChange] - Called with the new failing-only value
 */
const TokenFilters = (props) => {
    const {
        query = '',
        group,
        groupOptions = [],
        isFailingOnly = false,
        contextCls,
        onQueryChange = TokenFilters.onChange,
        onGroupChange = TokenFilters.onChange,
        onFailingOnlyChange = TokenFilters.onChange,
    } = props;

    const handleQueryChange = (evt) => {
        onQueryChange(evt.target.value);
    };

    const handleGroupChange = (option) => {
        onGroupChange(option?.id);
    };

    // The checkbox reports its current state, not the new one
    const handleFailingOnlyChange = () => {
        onFailingOnlyChange(!isFailingOnly);
    };

    return (
        <div
            aria-label={getLocale(`${FILTERS_PREFIX}.label`)}
            className={`${baseCls} ${contextCls ?? ''}`.trim()}
            role="search"
        >
            <SearchField
                contextCls={`${baseCls}__search`}
                isLeftAlignedLabel
                labelProps={{ content: getLocale(`${FILTERS_PREFIX}.search`) }}
                placeholder={getLocale(`${FILTERS_PREFIX}.searchPlaceholder`)}
                autoComplete="off"
                value={query}
                onChange={handleQueryChange}
            />
            <DropdownField
                contextCls={`${baseCls}__group`}
                isLeftAlignedLabel
                data={groupOptions}
                dataKey="id"
                // react-widgets puts the id on a div, which a <label for> can't
                // name; remove once react-widgets is replaced
                aria-label={getLocale(`${FILTERS_PREFIX}.group`)}
                labelProps={{ content: getLocale(`${FILTERS_PREFIX}.group`) }}
                textField="text"
                value={group}
                onChange={handleGroupChange}
            />
            <CheckboxField
                contextCls={`${baseCls}__failing-only`}
                isChecked={isFailingOnly}
                labelProps={{
                    content: getLocale(`${FILTERS_PREFIX}.failingOnly`),
                }}
                variant={INLINE_RIGHT}
                onChange={handleFailingOnlyChange}
            />
        </div>
    );
};

TokenFilters.onChange = () => Promise.resolve();

export default TokenFilters;
