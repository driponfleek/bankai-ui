import internationalizationInstance from './internationalizationInstance';

/**
 * Gets the string for a key in the current language. Pass values to fill {{placeholders}}, and count to pick a plural form.
 * @param {string} key - The string's key
 * @param {Object} [values] - Placeholder values, plus count for plurals
 * @returns {string} The translated string
 */
const translate = (key, values) => internationalizationInstance.t(key, values);

export default translate;
