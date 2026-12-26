import { Fieldset } from '@driponfleek/bankai-ui-form-elements';
import { DynamicFormRow } from '@driponfleek/bankai-ui-layouts';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import AdjustColor from './AdjustColor';
import SwatchToggleButton from '../buttons/SwatchToggleButton';

// Utils
import { getLocale } from '../../../../utils/localeUtils';
import { genAdjustOptions, getAdjustedHex } from '../../utils/findColorsUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

// Styles
import './styles/color-suggestions.scss';

const baseCls = genSBBaseCls('theme-builder-color-suggestions');

/**
 * Group of suggested colors, each of which can be adjusted.
 * @param {Object} props
 * @param {string} props.id - ID prefix for the swatches
 * @param {string} props.group - SUGGESTION_GROUPS value
 * @param {string} props.legend - Group label
 * @param {Array<{ hex: string, label: string }>} [props.suggestions] - Generated colors
 * @param {boolean} [props.isLabelVisible] - Whether the swatch labels show
 * @param {Object<string, string>} [props.adjustments] - Adjusted hexes, keyed by generated hex
 * @param {{ group: string, hex: string, label: string, swatchId: string }} [props.openSuggestion] - The suggestion being adjusted
 * @param {Function} [props.onSwatchClick] - Called with { e, data } when a swatch is pressed
 * @param {Function} [props.onAdjust] - Called with { hex, value } when an option is picked
 * @param {Function} [props.onCancel] - Called when adjusting is cancelled
 * @returns {React.ReactElement} The group
 */
const ColorSuggestions = (props) => {
    const {
        id,
        group,
        legend,
        suggestions = [],
        isLabelVisible = false,
        adjustments = {},
        openSuggestion,
        onSwatchClick = ColorSuggestions.onSwatchClick,
        onAdjust = ColorSuggestions.onAdjust,
        onCancel = ColorSuggestions.onCancel,
    } = props;
    const isOpen = openSuggestion?.group === group;

    const handleColorChange = ({ value }) => {
        onAdjust({ hex: openSuggestion.hex, value });
    };

    return (
        <Fieldset contextCls={baseCls} legend={legend}>
            <DynamicFormRow contextCls={`${baseCls}__swatches`}>
                {suggestions.map(({ hex, label }, index) => (
                    <SwatchToggleButton
                        key={hex}
                        color={getAdjustedHex(hex, adjustments)}
                        data={{ group, hex, label, swatchId: `${id}-${index}` }}
                        id={`${id}-${index}`}
                        isLabelVisible={isLabelVisible}
                        isPressed={isOpen && openSuggestion.hex === hex}
                        label={label}
                        note={
                            adjustments[hex] &&
                            getLocale(`${LOCALE_PREFIX}.findColors.adjusted`)
                        }
                        onClick={onSwatchClick}
                    />
                ))}
            </DynamicFormRow>
            {isOpen && (
                // TODO: Switch to i18next interpolation
                <AdjustColor
                    colors={genAdjustOptions(openSuggestion.hex)}
                    defaultColor={openSuggestion.hex}
                    legend={getLocale(
                        `${LOCALE_PREFIX}.adjustColor.legend`,
                    ).replace('{name}', openSuggestion.label)}
                    value={getAdjustedHex(openSuggestion.hex, adjustments)}
                    onCancelClick={onCancel}
                    onColorChange={handleColorChange}
                />
            )}
        </Fieldset>
    );
};

ColorSuggestions.onSwatchClick = () => Promise.resolve();
ColorSuggestions.onAdjust = () => Promise.resolve();
ColorSuggestions.onCancel = () => Promise.resolve();

export default ColorSuggestions;
