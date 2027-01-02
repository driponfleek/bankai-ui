import { useMemo } from 'react';
import {
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import {
    Checkbox,
    FormFieldComposer,
    Fieldset,
    FORM_FIELD_COMP_VARIANTS,
} from '@driponfleek/bankai-ui-form-elements';
import {
    FormLayout,
    FormLayoutSection,
    DynamicFormRow,
} from '@driponfleek/bankai-ui-layouts';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SeedField from './SeedField';
import SeedsAutoMap from './SeedsAutoMap';
import useThemeBuilder from '../../hooks/useThemeBuilder';
import useFindColorsPalette from '../../hooks/useFindColorsPalette';

// Utils
import { getLocale } from '../../../../utils/localeUtils';
import {
    genAutoMappedSeeds,
    genSeedColorOptions,
    getIsSeedFieldShown,
    getSeedCounts,
} from '../../utils/seedsUtils';

// Constants
import {
    LOCALE_PREFIX,
    SEED_FIELD_GROUPS,
    SEED_OPTION_KEYS,
} from '../../const/themeBuilderConst';
import { THEME_BUILDER_ACTIONS } from '../../const/themeBuilderActionTypesConst';

// Styles
import './styles/seeds.scss';

const CheckboxField = FormFieldComposer(Checkbox);
const { INLINE_RIGHT } = FORM_FIELD_COMP_VARIANTS;
const { AUTO_MAP_SEEDS, SET_SEED, SET_SEED_OPTION } = THEME_BUILDER_ACTIONS;
const baseCls = genSBBaseCls('theme-builder-seeds');
const LOCALE_KEY = `${LOCALE_PREFIX}.seeds`;

/**
 * Seeds section of the Setup sidebar.
 * @param {Object} props
 * @param {string} props.id - Accordion item ID
 * @returns {React.ReactElement} The Seeds accordion item
 */
const Seeds = (props) => {
    const { id } = props;
    const { state, dispatch } = useThemeBuilder();
    const { harmonyColors, statusColors, neutralColor } =
        useFindColorsPalette();
    const { baseColor, adjustments } = state.palette;
    const counts = getSeedCounts(state);
    const colorOptions = useMemo(
        () =>
            genSeedColorOptions({
                baseColor,
                harmonyColors,
                statusColors,
                neutralColor,
                adjustments,
            }),
        [baseColor, harmonyColors, statusColors, neutralColor, adjustments],
    );
    const handleAutoMapClick = () => {
        dispatch({
            type: AUTO_MAP_SEEDS,
            payload: {
                seeds: genAutoMappedSeeds({
                    state,
                    statusColors,
                    neutralColor,
                }),
            },
        });
    };

    const handleSeedOptionChange = ({ data, evt }) => {
        dispatch({
            type: SET_SEED_OPTION,
            payload: { key: data.option, value: evt.target.checked },
        });
    };

    const handleSeedChange = ({ key, value }) => {
        dispatch({ type: SET_SEED, payload: { key, value } });
    };

    return (
        <AccordionItem contextCls={baseCls} id={id}>
            <AccordionTrigger>
                {getLocale(`${LOCALE_KEY}.heading`)}
            </AccordionTrigger>
            <AccordionPanel>
                <Paragraph contextCls={`${baseCls}__description`}>
                    {getLocale(`${LOCALE_KEY}.description`)}
                </Paragraph>
                <FormLayout>
                    <SeedsAutoMap
                        baseCls={baseCls}
                        counts={counts}
                        onAutoMapClick={handleAutoMapClick}
                    />
                    <FormLayoutSection>
                        <Fieldset
                            contextCls={`${baseCls}__field-group`}
                            legend={getLocale(`${LOCALE_KEY}.seedOptions`)}
                        >
                            <DynamicFormRow contextCls={`${baseCls}__options`}>
                                {SEED_OPTION_KEYS.map((option) => (
                                    <CheckboxField
                                        key={option}
                                        data={{ option }}
                                        labelProps={{
                                            content: getLocale(
                                                `${LOCALE_KEY}.options.${option}`,
                                            ),
                                        }}
                                        variant={INLINE_RIGHT}
                                        isChecked={state.seedOptions[option]}
                                        onChange={handleSeedOptionChange}
                                    />
                                ))}
                            </DynamicFormRow>
                        </Fieldset>
                    </FormLayoutSection>
                    {SEED_FIELD_GROUPS.map(({ id: groupId, keys }) => (
                        <FormLayoutSection key={groupId}>
                            <Fieldset
                                contextCls={`${baseCls}__field-group`}
                                legend={getLocale(
                                    `${LOCALE_KEY}.fieldGroups.${groupId}`,
                                )}
                            >
                                {keys
                                    .filter((key) =>
                                        getIsSeedFieldShown(state, key),
                                    )
                                    .map((key) => (
                                        <SeedField
                                            key={key}
                                            baseCls={baseCls}
                                            color={state.seeds[key]}
                                            options={colorOptions}
                                            seedKey={key}
                                            onChange={handleSeedChange}
                                        />
                                    ))}
                            </Fieldset>
                        </FormLayoutSection>
                    ))}
                </FormLayout>
            </AccordionPanel>
        </AccordionItem>
    );
};

export default Seeds;
