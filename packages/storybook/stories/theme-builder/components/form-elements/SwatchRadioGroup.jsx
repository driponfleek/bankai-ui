import { useId } from 'react';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SwatchRadioOption from './SwatchRadioOption';

// Utils
import { getLocale } from '../../../../utils/localeUtils';
import { getIsSameHex } from '../../utils/colorSwatchUtils';
import {
    getHasDivider,
    getVariantsWithoutDefault,
} from '../../utils/swatchRadioGroupUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

// Styles
import './styles/swatch-radio-group.scss';

const baseCls = genSBBaseCls('swatch-radio-group');

/**
 * Radio group of color swatches, with an optional default color first.
 * @param {Object} props
 * @param {string} [props.name] - Radio name; generated when omitted
 * @param {string} [props.defaultColor] - Hex shown first, as Default
 * @param {string[]} [props.colors] - Hex colors after the default
 * @param {string} [props.value] - Hex of the selected option
 * @param {string} [props.labelledBy] - ID of the element that labels the group
 * @param {string} [props.label] - Group label, when there's no labelling element
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {Function} [props.onChange] - Called with { e, value } when an option is picked
 */
const SwatchRadioGroup = (props) => {
    const {
        name,
        defaultColor,
        colors = [],
        value,
        labelledBy,
        label,
        contextCls,
        onChange = SwatchRadioGroup.onChange,
    } = props;
    const generatedName = useId();
    const groupName = name || generatedName;
    const variants = getVariantsWithoutDefault(colors, defaultColor);
    const hasDivider = getHasDivider(defaultColor, variants);

    const handleChange = (e) => {
        onChange({ e, value: e.target.value });
    };

    return (
        <div
            aria-label={labelledBy ? undefined : label}
            aria-labelledby={labelledBy}
            className={`${baseCls} ${contextCls ?? ''}`.trim()}
            role="radiogroup"
        >
            {!!defaultColor && (
                <SwatchRadioOption
                    baseCls={baseCls}
                    color={defaultColor}
                    isChecked={getIsSameHex(defaultColor, value)}
                    name={groupName}
                    text={getLocale(
                        `${LOCALE_PREFIX}.swatchRadioGroup.default`,
                    )}
                    onChange={handleChange}
                />
            )}
            {hasDivider && (
                <span aria-hidden="true" className={`${baseCls}__divider`} />
            )}
            {variants.map((color) => (
                <SwatchRadioOption
                    key={color}
                    baseCls={baseCls}
                    color={color}
                    isChecked={getIsSameHex(color, value)}
                    name={groupName}
                    onChange={handleChange}
                />
            ))}
        </div>
    );
};

SwatchRadioGroup.onChange = () => Promise.resolve();

export default SwatchRadioGroup;
