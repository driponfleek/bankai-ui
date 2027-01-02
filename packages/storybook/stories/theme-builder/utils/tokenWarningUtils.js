import { getLocale } from '../../../utils/localeUtils';
import { LOCALE_PREFIX } from '../const/themeBuilderConst';

const WARNING_PREFIX = `${LOCALE_PREFIX}.tokenWarning`;

/**
 * Builds the token warning's summary.
 * @param {number} count - How many tokens fail
 * @returns {string} The summary
 */
export const getTokenWarningSummary = (count) =>
    getLocale(`${WARNING_PREFIX}.summary`, { count });

/**
 * Renders no icon, for AccordionLink's trigger.
 * @returns {undefined} No icon
 */
export const renderNoIcon = () => undefined;
