import {
    convertColorToHex,
    isValidHexColor,
} from '@driponfleek/bankai-lib-color-utils';

/**
 * Normalizes a hex for comparison. Invalid values come back unchanged,
 * since convertColorToHex turns them into #000000.
 * @param {string} hex - Hex color, possibly invalid
 * @returns {string} The normalized hex, or the input when it isn't valid
 */
export const getNormalizedHex = (hex) =>
    isValidHexColor(hex) ? convertColorToHex(hex) : hex;

/**
 * Checks whether two hexes are the same color, however each is spelled.
 * @param {string} hex1 - Hex color, possibly invalid
 * @param {string} hex2 - Hex color, possibly invalid
 * @returns {boolean} Whether they match
 */
export const getIsSameHex = (hex1, hex2) =>
    getNormalizedHex(hex1) === getNormalizedHex(hex2);

/**
 * Builds a swatch's inline style, using the fallback for invalid colors.
 * @param {string} color - Hex color, possibly invalid
 * @param {string} [fallbackColor] - Color to use when it isn't valid
 * @returns {Object|undefined} The style, or undefined with no fallback
 */
export const getSwatchStyle = (color, fallbackColor) => {
    if (isValidHexColor(color)) {
        return { backgroundColor: color };
    }

    return fallbackColor ? { backgroundColor: fallbackColor } : undefined;
};

/**
 * Builds SwatchToggleButton's class names.
 * @param {Object} props - The button's props
 * @param {string} [props.color] - Hex color of the swatch
 * @param {boolean} [props.isPressed] - Whether the button is pressed
 * @param {boolean} [props.isLabelVisible] - Whether the label shows
 * @param {string} [props.contextCls] - Additional class name(s)
 * @param {string} baseCls - Base class name of the button
 * @returns {string} The class names
 */
export const getSwatchToggleButtonCls = (props, baseCls) => {
    const { color, isPressed, isLabelVisible, contextCls } = props ?? {};

    return [
        baseCls,
        isPressed && `${baseCls}--pressed`,
        isLabelVisible && `${baseCls}--label-visible`,
        !isValidHexColor(color) && `${baseCls}--empty`,
        contextCls,
    ]
        .filter(Boolean)
        .join(' ');
};
