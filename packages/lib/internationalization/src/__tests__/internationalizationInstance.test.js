import i18next from 'i18next';
import internationalizationInstance from '../internationalizationInstance';

describe('internationalizationInstance', () => {
    it('should be its own instance, not the global i18next one', () => {
        expect(internationalizationInstance).not.toBe(i18next);
    });
});
