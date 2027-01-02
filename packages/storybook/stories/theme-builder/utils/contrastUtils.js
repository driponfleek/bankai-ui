import { getLocale } from '../../../utils/localeUtils';
import { LOCALE_PREFIX } from '../const/themeBuilderConst';

const CONTRAST_PREFIX = `${LOCALE_PREFIX}.contrast`;

// TODO: The .replace calls here fill locale placeholders by hand; switch
// them to i18next interpolation once the i18n library lands (task list)

/**
 * Describes a contrast check, e.g. "4.1:1 against canvas, needs 4.5:1".
 * @param {{ contrast: number, against: string, required: number }} check - The contrast check
 * @returns {string} The detail
 */
export const getContrastDetail = ({ contrast, against, required }) =>
    getLocale(`${CONTRAST_PREFIX}.detail`)
        .replace('{contrast}', contrast)
        .replace('{against}', against)
        .replace('{required}', required);

/**
 * Gets the one-word result of a contrast check.
 * @param {{ isPassing: boolean }} check - The contrast check
 * @returns {string} "Passes" or "Fails"
 */
export const getContrastStatus = ({ isPassing }) =>
    getLocale(`${CONTRAST_PREFIX}.${isPassing ? 'passes' : 'fails'}`);

/**
 * Builds a contrast badge's accessible name, e.g. "Fails, Light".
 * @param {{ isPassing: boolean }} check - The contrast check
 * @param {string} modeLabel - The mode's display name, e.g. "Light"
 * @returns {string} The label
 */
export const getContrastBadgeLabel = (check, modeLabel) =>
    getLocale(`${CONTRAST_PREFIX}.badgeLabel`)
        .replace('{status}', getContrastStatus(check))
        .replace('{mode}', modeLabel);
