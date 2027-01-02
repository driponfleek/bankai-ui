import internationalizationInstance from './internationalizationInstance';

/**
 * Switches the current language. Components using useTranslation re-render.
 * @param {string} language - The language to switch to
 * @returns {Promise<Function>} Resolves once the language has changed
 */
const changeLanguage = (language) =>
    internationalizationInstance.changeLanguage(language);

export default changeLanguage;
