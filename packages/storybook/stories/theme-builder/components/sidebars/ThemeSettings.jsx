import {
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import {
    Checkbox,
    IFLFormFieldComposer,
    FormFieldComposer,
    FORM_FIELD_COMP_VARIANTS,
} from '@driponfleek/bankai-ui-form-elements';
import { Dropdown } from '@driponfleek/bankai-ui-form-elements-rw';
import {
    FormLayout,
    FormLayoutSection,
    DynamicFormRow,
} from '@driponfleek/bankai-ui-layouts';
import useThemeBuilder from '../../hooks/useThemeBuilder';

// Utils
import { getLocale } from '../../../../utils/localeUtils';
import {
    getShapeOptions,
    getStyleFamilyOptions,
} from '../../utils/themeBuilderOptionsUtils';

// Constants
import {
    LOCALE_PREFIX,
    SHOULD_SHOW_STYLE_SETTINGS,
} from '../../const/themeBuilderConst';
import { THEME_BUILDER_ACTIONS } from '../../const/themeBuilderActionTypesConst';

const CheckboxField = FormFieldComposer(Checkbox);
const DropdownField = IFLFormFieldComposer(Dropdown);
const { INLINE_RIGHT } = FORM_FIELD_COMP_VARIANTS;
const { SET_SETTING, SET_STYLE_FAMILY } = THEME_BUILDER_ACTIONS;
const LOCALE_KEY = `${LOCALE_PREFIX}.themeSettings`;

/**
 * Theme Settings section of the Setup sidebar.
 * @param {Object} props - Component props
 * @param {string} props.id - Accordion item ID
 * @returns {React.ReactElement} The Theme Settings accordion item
 */
const ThemeSettings = (props) => {
    const { id } = props;
    const { state, dispatch } = useThemeBuilder();
    const {
        styleFamily,
        shape,
        shouldUnderlineLinks,
        shouldAutoCorrectForA11y,
    } = state.settings;
    const styleLabel = getLocale(`${LOCALE_KEY}.style`);
    const shapeLabel = getLocale(`${LOCALE_KEY}.shape`);

    const setSetting = (key, value) => {
        dispatch({ type: SET_SETTING, payload: { key, value } });
    };

    const handleStyleFamilyChange = (option) => {
        dispatch({ type: SET_STYLE_FAMILY, payload: { value: option.id } });
    };

    const handleShapeChange = (option) => {
        setSetting('shape', option.id);
    };

    const handleUnderlineLinksChange = ({ evt }) => {
        setSetting('shouldUnderlineLinks', evt.target.checked);
    };

    const handleAutoCorrectChange = ({ evt }) => {
        setSetting('shouldAutoCorrectForA11y', evt.target.checked);
    };

    return (
        <AccordionItem id={id}>
            <AccordionTrigger>
                {getLocale(`${LOCALE_KEY}.heading`)}
            </AccordionTrigger>
            <AccordionPanel>
                <FormLayout>
                    <FormLayoutSection>
                        {SHOULD_SHOW_STYLE_SETTINGS && (
                            <DynamicFormRow>
                                <DropdownField
                                    labelProps={{ content: styleLabel }}
                                    aria-label={styleLabel}
                                    data={getStyleFamilyOptions()}
                                    dataKey="id"
                                    textField="text"
                                    value={styleFamily}
                                    onChange={handleStyleFamilyChange}
                                />
                                <DropdownField
                                    labelProps={{ content: shapeLabel }}
                                    aria-label={shapeLabel}
                                    data={getShapeOptions(styleFamily)}
                                    dataKey="id"
                                    textField="text"
                                    value={shape}
                                    onChange={handleShapeChange}
                                />
                            </DynamicFormRow>
                        )}
                        <DynamicFormRow>
                            <CheckboxField
                                labelProps={{
                                    content: getLocale(
                                        `${LOCALE_KEY}.underlineLinks`,
                                    ),
                                }}
                                variant={INLINE_RIGHT}
                                isChecked={shouldUnderlineLinks}
                                onChange={handleUnderlineLinksChange}
                            />
                        </DynamicFormRow>
                        <DynamicFormRow>
                            <CheckboxField
                                labelProps={{
                                    content: getLocale(
                                        `${LOCALE_KEY}.autoCorrect`,
                                    ),
                                }}
                                variant={INLINE_RIGHT}
                                isChecked={shouldAutoCorrectForA11y}
                                onChange={handleAutoCorrectChange}
                            />
                        </DynamicFormRow>
                    </FormLayoutSection>
                </FormLayout>
            </AccordionPanel>
        </AccordionItem>
    );
};

export default ThemeSettings;
