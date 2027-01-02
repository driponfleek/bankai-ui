import { useTranslation as useReactI18nextTranslation } from 'react-i18next';
import internationalizationInstance from './internationalizationInstance';

/**
 * Gives a component translate and the current language, and re-renders it when the language changes.
 * @returns {{ translate: Function, language: string }} translate and the current language
 */
const useTranslation = () => {
    const { t, i18n } = useReactI18nextTranslation(undefined, {
        i18n: internationalizationInstance,
    });

    return { translate: t, language: i18n.language };
};

export default useTranslation;
