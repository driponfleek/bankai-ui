import { act, renderHook } from '@driponfleek/bankai-lib-react-unit-test-utils';
import useTranslation from '../useTranslation';
import changeLanguage from '../changeLanguage';
import setupInternationalization from '../setupInternationalization';
import { mockResources } from '../mock-data/internationalizationMockData';

describe('useTranslation', () => {
    beforeEach(() => {
        setupInternationalization({ resources: mockResources });
    });

    it('should return translate and the current language', () => {
        const { result } = renderHook(() => useTranslation());

        expect(result.current.language).toBe('en-US');
        expect(result.current.translate('nav.home')).toBe('Home');
    });

    it('should update when the language changes', async () => {
        const { result } = renderHook(() => useTranslation());

        await act(() => changeLanguage('es'));

        expect(result.current.language).toBe('es');
        expect(result.current.translate('nav.home')).toBe('Inicio');
    });
});
