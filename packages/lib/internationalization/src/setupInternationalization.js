import internationalizationInstance from './internationalizationInstance';

/**
 * Sets up internationalization with the app's strings. Call it once, before anything is translated.
 * @param {Object} options
 * @param {Object} options.resources - Strings by language, e.g. { 'en-US': { translation: { 'nav.home': 'Home' } } }
 * @param {string} [options.language] - Language to start in
 * @param {string} [options.fallbackLanguage] - Language to use when a key is missing in the current one
 * @returns {Object} The i18next instance
 */
const setupInternationalization = (options) => {
    const {
        resources,
        language = 'en-US',
        fallbackLanguage = language,
    } = options;

    internationalizationInstance.init({
        resources,
        lng: language,
        fallbackLng: fallbackLanguage,
        // Keys are flat and may contain dots and colons
        keySeparator: false,
        nsSeparator: false,
        // React escapes rendered text already
        interpolation: { escapeValue: false },
        initAsync: false,
    });

    return internationalizationInstance;
};

export default setupInternationalization;
