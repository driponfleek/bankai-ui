import { getNormalizedHex } from './colorSwatchUtils';

/**
 * Removes colors that match the default.
 * @param {string[]} colors - Hex colors
 * @param {string} [defaultColor] - The default hex
 * @returns {string[]} The colors, without the default
 */
export const getVariantsWithoutDefault = (colors = [], defaultColor) => {
    const normalizedDefault = getNormalizedHex(defaultColor);

    return normalizedDefault
        ? colors.filter(
              (color) => getNormalizedHex(color) !== normalizedDefault,
          )
        : colors;
};

/**
 * Checks whether the divider shows, which needs a default and variants.
 * @param {string} [defaultColor] - The default hex
 * @param {string[]} [variants] - Colors after the default
 * @returns {boolean} Whether the divider shows
 */
export const getHasDivider = (defaultColor, variants = []) =>
    !!defaultColor && variants.length > 0;

/**
 * Builds an option's class names.
 * @param {Object} props - The option's props
 * @param {string} [props.text] - Visible text under the swatch
 * @param {string} baseCls - Base class name of the group
 * @returns {string} The class names
 */
export const getSwatchRadioOptionCls = (props, baseCls) => {
    const { text } = props ?? {};

    return text
        ? `${baseCls}__option ${baseCls}__option--labeled`
        : `${baseCls}__option`;
};
