import {
    getContrastBadgeLabel,
    getContrastDetail,
    getContrastStatus,
} from '../contrastUtils';
import {
    mockFailingCheck,
    mockPassingCheck,
} from '../../mock-data/themeBuilderMockData';

describe('getContrastDetail', () => {
    it('should fill in the contrast, surface and requirement', () => {
        expect(getContrastDetail(mockFailingCheck)).toBe(
            '4.1:1 against canvas, needs 4.5:1',
        );
    });
});

describe('getContrastStatus', () => {
    it('should say Passes for a passing check', () => {
        expect(getContrastStatus(mockPassingCheck)).toBe('Passes');
    });

    it('should say Fails for a failing check', () => {
        expect(getContrastStatus(mockFailingCheck)).toBe('Fails');
    });
});

describe('getContrastBadgeLabel', () => {
    it('should combine the status and mode', () => {
        expect(getContrastBadgeLabel(mockPassingCheck, 'Dark')).toBe(
            'Passes, Dark',
        );
    });
});
