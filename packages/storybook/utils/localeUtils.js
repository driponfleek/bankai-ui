/* eslint-disable import-x/prefer-default-export */
import {
    setupInternationalization,
    translate,
} from '@driponfleek/bankai-lib-internationalization';
import strings from '../i18n/en-us.json';

setupInternationalization({
    resources: { 'en-US': { translation: strings.bankaiUI } },
});

/**
 * Gets a Storybook string by key.
 * @param {string} key - The string's key
 * @param {Object} [values] - Placeholder values, plus count for plurals
 * @returns {string} The string
 */
export const getLocale = (key, values) => translate(key, values);
