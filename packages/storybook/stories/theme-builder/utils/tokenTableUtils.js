import {
    convertColorToHex,
    getColorAlpha,
    getSanitizedHex,
    isValidHexColor,
} from '@driponfleek/bankai-lib-color-utils';
import { getLocale } from '../../../utils/localeUtils';
import { LOCALE_PREFIX } from '../const/themeBuilderConst';

const TABLE_PREFIX = `${LOCALE_PREFIX}.tokenTable`;

// TODO: The .replace calls here fill locale placeholders by hand; switch
// them to i18next interpolation once the i18n library lands (task list)

/**
 * Gets a color's hex without alpha and its display text, e.g.
 * "#000000, 50% opacity" or "transparent".
 * @param {string} color - Any CSS color; hex values may carry alpha
 * @returns {{ hex: string, isTransparent: boolean, text: string }} The color's details
 */
export const getTokenColorMeta = (color) => {
    // getSanitizedHex needs to be told whether the hex has alpha
    const sanitizedColor =
        !color || color.includes('#')
            ? getSanitizedHex(color, isValidHexColor(color, true))
            : color;
    const alpha = getColorAlpha(sanitizedColor);
    const hex = convertColorToHex(sanitizedColor, false);
    const isTransparent = alpha === 0;

    if (isTransparent) {
        return {
            hex,
            isTransparent,
            text: getLocale(`${TABLE_PREFIX}.transparent`),
        };
    }

    if (alpha < 1) {
        const text = getLocale(`${TABLE_PREFIX}.opacity`)
            .replace('{value}', hex)
            .replace('{opacity}', Math.round(alpha * 100));

        return { hex, isTransparent, text };
    }

    return { hex, isTransparent, text: hex };
};

/**
 * Builds a copy button's accessible name, e.g. "Copy primary, Light: #0092d6".
 * @param {{ token: string, modeLabel: string, value: string }} params - The token, the mode's display name and the value copied
 * @returns {string} The label
 */
export const getTokenCopyLabel = ({ token, modeLabel, value }) =>
    getLocale(`${TABLE_PREFIX}.copy`)
        .replace('{token}', token)
        .replace('{mode}', modeLabel)
        .replace('{value}', value);
