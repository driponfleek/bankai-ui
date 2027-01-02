import setupInternationalization from '../setupInternationalization';
import { mockResources } from '../mock-data/internationalizationMockData';

describe('setupInternationalization', () => {
    it('should be ready to translate as soon as it returns', () => {
        const instance = setupInternationalization({
            resources: mockResources,
        });

        expect(instance.t('nav.home')).toBe('Home');
    });

    it('should start in the given language', () => {
        const instance = setupInternationalization({
            resources: mockResources,
            language: 'es',
        });

        expect(instance.t('nav.home')).toBe('Inicio');
    });

    it('should fall back to the fallback language for missing keys', () => {
        const instance = setupInternationalization({
            resources: mockResources,
            language: 'es',
            fallbackLanguage: 'en-US',
        });

        expect(instance.t('only.english')).toBe('Only in English');
    });

    it('should treat dots in keys as part of the key', () => {
        const instance = setupInternationalization({
            resources: mockResources,
        });

        expect(instance.t('greeting.named', { name: 'Daniel' })).toBe(
            'Hello, Daniel',
        );
    });
});
