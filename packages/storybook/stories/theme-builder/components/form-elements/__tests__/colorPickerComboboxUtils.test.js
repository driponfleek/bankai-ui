import {
    getHexFromValue,
    getOptionKey,
} from '../utils/colorPickerComboboxUtils';

describe('getOptionKey', () => {
    it('should combine the group and hex', () => {
        expect(getOptionKey({ group: 'Harmony', hex: '#0092d6' })).toBe(
            'Harmony-#0092d6',
        );
    });

    it('should give the same color in two groups different keys', () => {
        expect(getOptionKey({ group: 'Harmony', hex: '#0092d6' })).not.toBe(
            getOptionKey({ group: 'Status', hex: '#0092d6' }),
        );
    });

    it('should work without a group', () => {
        expect(getOptionKey({ hex: '#0092d6' })).toBe('-#0092d6');
    });
});

describe('getHexFromValue', () => {
    it('should add a missing # to typed text', () => {
        expect(getHexFromValue('0092d6')).toBe('#0092d6');
    });

    it('should read the hex from a picked option', () => {
        expect(getHexFromValue({ hex: '#d64400', group: 'Harmony' })).toBe(
            '#d64400',
        );
    });
});
