import changeLanguage from '../changeLanguage';
import setupInternationalization from '../setupInternationalization';
import translate from '../translate';
import { mockResources } from '../mock-data/internationalizationMockData';

describe('changeLanguage', () => {
    it('should switch the language translate uses', async () => {
        setupInternationalization({ resources: mockResources });

        await changeLanguage('es');

        expect(translate('nav.home')).toBe('Inicio');
    });
});
