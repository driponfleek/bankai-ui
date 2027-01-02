import {
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { FormLayout, FormLayoutSection } from '@driponfleek/bankai-ui-layouts';
import RefineField from './RefineField';
import useThemeBuilder from '../../hooks/useThemeBuilder';

// Utils
import { getLocale } from '../../../../utils/localeUtils';
import { getBrandSeedOptions } from '../../utils/themeBuilderOptionsUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';
import { THEME_BUILDER_ACTIONS } from '../../const/themeBuilderActionTypesConst';

const { SET_COMPONENT_SEED } = THEME_BUILDER_ACTIONS;

/**
 * One component's section of the Refine sidebar.
 * @param {Object} props
 * @param {string} props.id - Accordion item ID
 * @param {{ id: string, fields: Array<{ id: string, keys: string[] }> }} props.section - The section and its fields
 * @returns {React.ReactElement} The accordion item
 */
const RefineSection = (props) => {
    const { id, section } = props;
    const { state, dispatch } = useThemeBuilder();
    const options = getBrandSeedOptions();

    const handleFieldChange = ({ keys, value }) => {
        keys.forEach((key) => {
            dispatch({ type: SET_COMPONENT_SEED, payload: { key, value } });
        });
    };

    return (
        <AccordionItem id={id}>
            <AccordionTrigger>
                {getLocale(`${LOCALE_PREFIX}.refine.sections.${section.id}`)}
            </AccordionTrigger>
            <AccordionPanel>
                <FormLayout>
                    <FormLayoutSection>
                        {section.fields.map((field) => (
                            <RefineField
                                key={field.id}
                                field={field}
                                options={options}
                                value={state.componentSeeds[field.keys[0]]}
                                onChange={handleFieldChange}
                            />
                        ))}
                    </FormLayoutSection>
                </FormLayout>
            </AccordionPanel>
        </AccordionItem>
    );
};

export default RefineSection;
