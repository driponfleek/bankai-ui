import { getLocale } from '../../../utils/localeUtils';
import { LOCALE_PREFIX } from '../const/themeBuilderConst';

const WARNING_PREFIX = `${LOCALE_PREFIX}.tokenWarning`;

// TODO: The .replace calls here fill locale placeholders by hand; switch
// them to i18next interpolation once the i18n library lands (task list)

/**
 * Builds the token warning's summary.
 * @param {number} count - How many tokens fail
 * @returns {string} The summary
 */
export const getTokenWarningSummary = (count) =>
    count === 1
        ? getLocale(`${WARNING_PREFIX}.summary.one`)
        : getLocale(`${WARNING_PREFIX}.summary.other`).replace(
              '{count}',
              count,
          );

/**
 * Renders no icon, for AccordionLink's trigger.
 * @returns {undefined} No icon
 */
export const renderNoIcon = () => undefined;
