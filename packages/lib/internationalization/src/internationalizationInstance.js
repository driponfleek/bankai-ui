import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

/**
 * The i18next instance every export shares, kept separate from the global one.
 */
const internationalizationInstance = createInstance().use(initReactI18next);

export default internationalizationInstance;
