import cx from 'classnames';
import {
    FormLayout,
    FormLayoutSection,
    DynamicFormRow,
} from '@driponfleek/bankai-ui-layouts';
import { StorySection, StickySection } from '@driponfleek/bankai-lib-storybook';
// import CanvasVariantSwatch from '../../components/design-token-gen/CanvasVariantSwatch';
import DesignTokenColorPicker from '../../components/design-token-gen/DesignTokenColorPicker';
import CheckboxField from '../../../../../sb-components/form-elements/CheckboxField';

// Utils
import { getLocale } from '../../../../../utils/localeUtils';
import {
    getCanLinksBeUnunderlined,
    // getCanvasVariantOps,
    getMode,
} from '../../utils/designTokenGenStoryUtils';

// Constants
import { FIELD_IDS } from '../../const/designTokenGenConst';

const LOCALE_PREFIX = 'stories.everyone.designTokens.designTokenGenerator';

const {
    CORE_COLOR_NEUTRAL_SEED,
    SEMANTIC_COLOR_ACCENT_PRIMARY,
    SEMANTIC_COLOR_ACCENT_SECONDARY,
    SEMANTIC_COLOR_ACCENT_TERTIARY,
    SEMANTIC_COLOR_AFFIRMATIVE,
    SEMANTIC_COLOR_BRAND,
    SEMANTIC_COLOR_CAUTIONARY,
    // SEMANTIC_COLOR_CANVAS_ALT_SEED,
    SEMANTIC_COLOR_CANVAS_BRAND,
    // SEMANTIC_COLOR_CANVAS_SEED,
    SEMANTIC_COLOR_DESTRUCTIVE,
    SEMANTIC_COLOR_ERROR,
    SEMANTIC_COLOR_INFO,
    SEMANTIC_COLOR_LINK,
    SEMANTIC_COLOR_PRIMARY,
    SEMANTIC_COLOR_SECONDARY,
} = FIELD_IDS;

/**
 * @param {Object} props
 * @param {string} [props.baseCls] - Base BEM class used to scope the form container
 * @param {Object} [props.fieldValues] - Current values for all color and checkbox fields
 * @param {Function} [props.onChange] - Called when a color picker field changes
 * @param {Function} [props.onCheckboxChange] - Called with a checkbox's state key when it changes
 * @param {{canvasOptions: Array<Object>, canvasAltOptions: Array<Object>, pairs: Array<Object>}} [props.canvasVariants] - Canvas variants for the current mode, from genCanvasVariants
 * @param {Function} [props.onCanvasVariantChange] - Called with the chosen option and "canvas" or "canvasAlt"
 */
const SectionForm = (props) => {
    const {
        baseCls,
        fieldValues = {},
        onChange = () => Promise.resolve(),
        onCheckboxChange = () => {},
        canvasVariants,
        // onCanvasVariantChange = () => {},
    } = props;
    const {
        isDarkMode = false,
        shouldAutoCorrectForA11y = true,
        shouldUnderlineLinks = false,
        isPrimarySameAsBrand = true,
        isLinkSameAsPrimary = true,
        isDestructiveSameAsError = true,
        // isCanvasesSameAsNeutral = true,
        canvasLightness = {},
    } = fieldValues;
    const modeLightness = canvasLightness[getMode(isDarkMode)] ?? {};
    // const canvasOps = getCanvasVariantOps({
    //     canvasVariants,
    //     otherLightness: modeLightness.canvasAlt,
    //     shouldShowNotes: shouldAutoCorrectForA11y,
    // });
    // const canvasAltOps = getCanvasVariantOps({
    //     canvasVariants,
    //     otherLightness: modeLightness.canvas,
    //     isCanvasAlt: true,
    //     shouldShowNotes: shouldAutoCorrectForA11y,
    // });
    const canLinksBeUnunderlined = getCanLinksBeUnunderlined(
        canvasVariants,
        modeLightness,
    );
    // With auto-correct on, canvases that force underlined links lock the
    // option on. With it off, the choice is the user's, and turning it off
    // where links can't pass only gets a warning
    const isUnderlineRequired =
        shouldAutoCorrectForA11y && !canLinksBeUnunderlined;
    const isUnderlineFailing =
        !shouldAutoCorrectForA11y &&
        !shouldUnderlineLinks &&
        !canLinksBeUnunderlined;
    let underlineHint;

    if (isUnderlineRequired) {
        underlineHint = getLocale(
            `${LOCALE_PREFIX}.fields.underlineLinksRequired`,
        );
    } else if (isUnderlineFailing) {
        underlineHint = getLocale(
            `${LOCALE_PREFIX}.fields.underlineLinksWarning`,
        );
    }
    const pickerCommonProps = {
        fieldValues,
        onChange,
        isLeftAlignedLabel: true,
    };
    /**
     * @param {string} stateKey - The checkbox's form state key
     * @param {string} label
     * @param {boolean} isChecked
     * @param {Object} [extraProps] - e.g. isDisabled and a hint
     * @returns {React.ReactElement}
     */
    const renderCheckbox = (stateKey, label, isChecked, extraProps = {}) => (
        <CheckboxField
            {...extraProps}
            labelProps={{ content: label }}
            isChecked={isChecked}
            fieldId={stateKey}
            onChange={onCheckboxChange}
        />
    );
    const getFieldLabel = (key) => getLocale(`${LOCALE_PREFIX}.fields.${key}`);
    /**
     * A row whose fields sit in a grid.
     * @param {React.ReactElement} fields - A fragment of the section's fields
     * @param {string} [contextCls] - Extra class for the row
     * @returns {React.ReactElement}
     */
    const renderSection = (fields, contextCls) => (
        <DynamicFormRow
            contextCls={cx(`${baseCls}__settings-container`, contextCls)}
        >
            {fields.props.children}
        </DynamicFormRow>
    );

    return (
        <StorySection>
            <StickySection contextCls={`${baseCls}__form-container`}>
                <FormLayout>
                    <FormLayoutSection>
                        {renderSection(
                            <>
                                {renderCheckbox(
                                    'isPrimarySameAsBrand',
                                    getFieldLabel('primaryUsesBrand'),
                                    isPrimarySameAsBrand,
                                )}
                                {renderCheckbox(
                                    'isLinkSameAsPrimary',
                                    getFieldLabel('linkUsesPrimary'),
                                    isLinkSameAsPrimary,
                                )}
                                {renderCheckbox(
                                    'isDestructiveSameAsError',
                                    getFieldLabel('destructiveUsesError'),
                                    isDestructiveSameAsError,
                                )}
                                {/* Canvas customization is hidden until every component can be previewed, because component tokens still alias the canvas. */}
                                {/*
                                {renderCheckbox(
                                    'isCanvasesSameAsNeutral',
                                    getFieldLabel('canvasesUseNeutral'),
                                    isCanvasesSameAsNeutral,
                                )}
                                */}
                            </>,
                        )}
                        {renderSection(
                            <>
                                <DesignTokenColorPicker
                                    {...pickerCommonProps}
                                    fieldId={SEMANTIC_COLOR_BRAND}
                                />
                                {!isPrimarySameAsBrand && (
                                    <DesignTokenColorPicker
                                        {...pickerCommonProps}
                                        fieldId={SEMANTIC_COLOR_PRIMARY}
                                    />
                                )}
                                {!isLinkSameAsPrimary && (
                                    <DesignTokenColorPicker
                                        {...pickerCommonProps}
                                        fieldId={SEMANTIC_COLOR_LINK}
                                    />
                                )}
                                <DesignTokenColorPicker
                                    {...pickerCommonProps}
                                    fieldId={SEMANTIC_COLOR_SECONDARY}
                                />
                                <DesignTokenColorPicker
                                    {...pickerCommonProps}
                                    fieldId={SEMANTIC_COLOR_ACCENT_PRIMARY}
                                />
                                <DesignTokenColorPicker
                                    {...pickerCommonProps}
                                    fieldId={SEMANTIC_COLOR_ACCENT_SECONDARY}
                                />
                                <DesignTokenColorPicker
                                    {...pickerCommonProps}
                                    fieldId={SEMANTIC_COLOR_ACCENT_TERTIARY}
                                />
                                <DesignTokenColorPicker
                                    {...pickerCommonProps}
                                    fieldId={SEMANTIC_COLOR_AFFIRMATIVE}
                                />
                                <DesignTokenColorPicker
                                    {...pickerCommonProps}
                                    fieldId={SEMANTIC_COLOR_CAUTIONARY}
                                />
                                <DesignTokenColorPicker
                                    {...pickerCommonProps}
                                    fieldId={SEMANTIC_COLOR_ERROR}
                                />
                                <DesignTokenColorPicker
                                    {...pickerCommonProps}
                                    fieldId={SEMANTIC_COLOR_INFO}
                                />
                                {!isDestructiveSameAsError && (
                                    <DesignTokenColorPicker
                                        {...pickerCommonProps}
                                        fieldId={SEMANTIC_COLOR_DESTRUCTIVE}
                                    />
                                )}
                                <DesignTokenColorPicker
                                    {...pickerCommonProps}
                                    fieldId={SEMANTIC_COLOR_CANVAS_BRAND}
                                />
                                <DesignTokenColorPicker
                                    {...pickerCommonProps}
                                    fieldId={CORE_COLOR_NEUTRAL_SEED}
                                />
                                {/*
                                {!isCanvasesSameAsNeutral && (
                                    <DesignTokenColorPicker
                                        {...pickerCommonProps}
                                        fieldId={SEMANTIC_COLOR_CANVAS_SEED}
                                    />
                                )}
                                {!isCanvasesSameAsNeutral && (
                                    <DesignTokenColorPicker
                                        {...pickerCommonProps}
                                        fieldId={SEMANTIC_COLOR_CANVAS_ALT_SEED}
                                    />
                                )}
                                */}
                            </>,
                            `${baseCls}__seeds-container`,
                        )}
                        {/* Canvas customization is hidden until every component can be previewed, because component tokens still alias the canvas. */}
                        {/*
                        {renderSection(
                            <>
                                <CanvasVariantSwatch
                                    label={getFieldLabel('canvasVariant')}
                                    options={canvasOps}
                                    value={modeLightness.canvas}
                                    fieldId="canvas"
                                    onChange={onCanvasVariantChange}
                                />
                                <CanvasVariantSwatch
                                    label={getFieldLabel('canvasAltVariant')}
                                    options={canvasAltOps}
                                    value={modeLightness.canvasAlt}
                                    fieldId="canvasAlt"
                                    onChange={onCanvasVariantChange}
                                />
                            </>,
                            `${baseCls}__seeds-container`,
                        )}
                        */}
                        {renderSection(
                            <>
                                {renderCheckbox(
                                    'shouldUnderlineLinks',
                                    getFieldLabel('underlineLinks'),
                                    isUnderlineRequired || shouldUnderlineLinks,
                                    {
                                        isDisabled: isUnderlineRequired,
                                        shouldIncludeHint: !!underlineHint,
                                        hintProps: { children: underlineHint },
                                    },
                                )}
                                {renderCheckbox(
                                    'shouldAutoCorrectForA11y',
                                    'Auto-Correct For Accessibility',
                                    shouldAutoCorrectForA11y,
                                )}
                                {renderCheckbox(
                                    'isDarkMode',
                                    'Generate For Dark Mode',
                                    isDarkMode,
                                )}
                            </>,
                        )}
                    </FormLayoutSection>
                </FormLayout>
            </StickySection>
        </StorySection>
    );
};

export default SectionForm;
