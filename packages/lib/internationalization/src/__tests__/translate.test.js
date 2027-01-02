import setupInternationalization from '../setupInternationalization';
import translate from '../translate';
import { mockResources } from '../mock-data/internationalizationMockData';

describe('translate', () => {
    beforeEach(() => {
        setupInternationalization({ resources: mockResources });
    });

    it('should return the string for a key', () => {
        expect(translate('nav.home')).toBe('Home');
    });

    it('should fill placeholders without escaping them', () => {
        expect(translate('greeting.named', { name: 'Tom & Jerry' })).toBe(
            'Hello, Tom & Jerry',
        );
    });

    it('should pick the plural form from count', () => {
        expect(translate('items.count', { count: 1 })).toBe('1 item');
        expect(translate('items.count', { count: 3 })).toBe('3 items');
    });

    it('should return the key when it has no string', () => {
        expect(translate('missing.key')).toBe('missing.key');
    });
});
