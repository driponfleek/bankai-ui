import { useReducer } from 'react';
import {
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { IFLFormFieldComposer } from '@driponfleek/bankai-ui-form-elements';
import {
    Dropdown,
    NumberPicker,
} from '@driponfleek/bankai-ui-form-elements-rw';
import {
    FormLayout,
    FormLayoutSection,
    DynamicFormRow,
} from '@driponfleek/bankai-ui-layouts';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import { BannerInfo, genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import { isValidHexColor } from '@driponfleek/bankai-lib-color-utils';
import ColorSuggestions from './ColorSuggestions';
import ColorPickerField from '../../../../sb-components/form-elements/ColorPickerField';
import useThemeBuilder from '../../hooks/useThemeBuilder';
import useFindColorsPalette from '../../hooks/useFindColorsPalette';
import { findColorsReducer, initialState } from './state/findColorsReducer';

// Utils
import { getLocale } from '../../../../utils/localeUtils';
import { getIsSameHex } from '../../utils/colorSwatchUtils';
import {
    getMaxSpread,
    getShouldShowNumberOfColors,
    getShouldShowSpread,
    getSuggestionGroups,
} from '../../utils/findColorsUtils';
import { getHarmonyOptions } from '../../utils/themeBuilderOptionsUtils';

// Constants
import {
    LOCALE_PREFIX,
    NUMBER_OF_COLORS_LIMITS,
    SPREAD_LIMITS,
    SUGGESTION_GROUPS,
} from '../../const/themeBuilderConst';
import { THEME_BUILDER_ACTIONS } from '../../const/themeBuilderActionTypesConst';

// Styles
import './styles/find-colors.scss';

const DropdownField = IFLFormFieldComposer(Dropdown);
const NumberPickerField = IFLFormFieldComposer(NumberPicker);
const { ADJUST_COLOR, RESET_ADJUSTMENT, SET_BASE_COLOR, SET_PALETTE_INPUT } =
    THEME_BUILDER_ACTIONS;
const baseCls = genSBBaseCls('theme-builder-find-colors');
const LOCALE_KEY = `${LOCALE_PREFIX}.findColors`;

/**
 * Find Colors section of the Setup sidebar.
 * @param {Object} props
 * @param {string} props.id - Accordion item ID
 * @returns {React.ReactElement} The Find Colors accordion item
 */
const FindColors = (props) => {
    const { id } = props;
    const { state, dispatch } = useThemeBuilder();
    const [localState, localDispatch] = useReducer(
        findColorsReducer,
        initialState,
    );
    const { openSuggestion } = localState;
    const { baseColor, harmony, numberOfColors, adjustments } = state.palette;
    const { harmonyColors, statusColors, neutralColor, spread } =
        useFindColorsPalette();
    const shouldShowNumberOfColors = getShouldShowNumberOfColors(harmony);
    const isMissingColors =
        shouldShowNumberOfColors && harmonyColors.length < numberOfColors;

    const setPaletteInput = (key, value) => {
        dispatch({ type: SET_PALETTE_INPUT, payload: { key, value } });
    };

    const closeSuggestion = () => {
        // The swatch that opened the panel takes focus back before it closes
        document.getElementById(openSuggestion?.swatchId)?.focus();
        localDispatch({ openSuggestion: undefined });
    };

    const handleBaseColorChange = (value) => {
        if (isValidHexColor(value)) {
            localDispatch({ openSuggestion: undefined });
            dispatch({ type: SET_BASE_COLOR, payload: { value } });
        }
    };

    const handleHarmonyChange = (option) => {
        localDispatch({ openSuggestion: undefined });
        setPaletteInput('harmony', option.id);
    };

    const handleSpreadChange = ({ newValue }) => {
        setPaletteInput('offset', newValue);
    };

    const handleNumberOfColorsChange = ({ newValue }) => {
        setPaletteInput('numberOfColors', newValue);
    };

    const handleSwatchClick = ({ data }) => {
        const isAlreadyOpen =
            openSuggestion?.group === data.group &&
            openSuggestion?.hex === data.hex;

        localDispatch({ openSuggestion: isAlreadyOpen ? undefined : data });
    };

    const handleAdjust = ({ hex, value }) => {
        if (getIsSameHex(hex, value)) {
            dispatch({
                type: RESET_ADJUSTMENT,
                payload: { generatedHex: hex },
            });
        } else {
            dispatch({
                type: ADJUST_COLOR,
                payload: { generatedHex: hex, value },
            });
        }

        closeSuggestion();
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
                    <FormLayoutSection>
                        <DynamicFormRow>
                            <ColorPickerField
                                color={baseColor}
                                labelProps={{
                                    content: getLocale(
                                        `${LOCALE_KEY}.baseColor`,
                                    ),
                                }}
                                value={baseColor}
                                isLeftAlignedLabel
                                onChange={handleBaseColorChange}
                            />
                            <DropdownField
                                data={getHarmonyOptions()}
                                dataKey="id"
                                labelProps={{
                                    content: getLocale(`${LOCALE_KEY}.harmony`),
                                }}
                                textField="text"
                                value={harmony}
                                isLeftAlignedLabel
                                onChange={handleHarmonyChange}
                            />
                        </DynamicFormRow>
                        {getShouldShowSpread(harmony) && (
                            <DynamicFormRow>
                                <NumberPickerField
                                    labelProps={{
                                        content: getLocale(
                                            `${LOCALE_KEY}.spread`,
                                        ),
                                    }}
                                    max={getMaxSpread(harmony)}
                                    min={SPREAD_LIMITS.MIN}
                                    value={spread}
                                    isLeftAlignedLabel
                                    onChange={handleSpreadChange}
                                />
                            </DynamicFormRow>
                        )}
                        {shouldShowNumberOfColors && (
                            <DynamicFormRow>
                                <NumberPickerField
                                    labelProps={{
                                        content: getLocale(
                                            `${LOCALE_KEY}.numberOfColors`,
                                        ),
                                    }}
                                    max={NUMBER_OF_COLORS_LIMITS.MAX}
                                    min={NUMBER_OF_COLORS_LIMITS.MIN}
                                    value={numberOfColors}
                                    isLeftAlignedLabel
                                    onChange={handleNumberOfColorsChange}
                                />
                            </DynamicFormRow>
                        )}
                    </FormLayoutSection>
                    {isMissingColors && (
                        // TODO: Switch to i18next interpolation
                        <BannerInfo
                            contextCls={`${baseCls}__fewer-colors`}
                            msg={getLocale(`${LOCALE_KEY}.fewerColors.msg`)
                                .replace('{distinct}', harmonyColors.length)
                                .replace('{requested}', numberOfColors)}
                            title={getLocale(`${LOCALE_KEY}.fewerColors.title`)}
                        />
                    )}
                    {getSuggestionGroups({
                        harmonyColors,
                        statusColors,
                        neutralColor,
                    }).map(({ group, legendKey, suggestions }) => (
                        <FormLayoutSection key={group}>
                            <ColorSuggestions
                                adjustments={adjustments}
                                group={group}
                                id={`${id}-${group.toLowerCase()}`}
                                // Status names carry meaning the color alone can't
                                isLabelVisible={
                                    group === SUGGESTION_GROUPS.STATUS
                                }
                                legend={getLocale(`${LOCALE_KEY}.${legendKey}`)}
                                openSuggestion={openSuggestion}
                                suggestions={suggestions}
                                onAdjust={handleAdjust}
                                onCancel={closeSuggestion}
                                onSwatchClick={handleSwatchClick}
                            />
                        </FormLayoutSection>
                    ))}
                </FormLayout>
            </AccordionPanel>
        </AccordionItem>
    );
};

export default FindColors;
