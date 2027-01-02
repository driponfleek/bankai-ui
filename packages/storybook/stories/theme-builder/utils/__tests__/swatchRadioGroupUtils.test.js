import {
    getHasDivider,
    getSwatchRadioOptionCls,
    getVariantsWithoutDefault,
} from '../swatchRadioGroupUtils';

describe('getVariantsWithoutDefault', () => {
    it('should remove the default color', () => {
        expect(
            getVariantsWithoutDefault(['#cfe9ff', '#0092d6'], '#0092d6'),
        ).toEqual(['#cfe9ff']);
    });

    it('should remove the default when spelled differently', () => {
        expect(
            getVariantsWithoutDefault(['#FFF', '#cfe9ff'], '#ffffff'),
        ).toEqual(['#cfe9ff']);
    });

    it('should return the colors unchanged without a default', () => {
        const colors = ['#cfe9ff', '#0092d6'];

        expect(getVariantsWithoutDefault(colors)).toBe(colors);
    });

    it('should return an empty list when no colors are given', () => {
        expect(getVariantsWithoutDefault(undefined, '#0092d6')).toEqual([]);
    });
});

describe('getHasDivider', () => {
    it('should show with a default and variants', () => {
        expect(getHasDivider('#0092d6', ['#cfe9ff'])).toBe(true);
    });

    it('should hide without a default', () => {
        expect(getHasDivider(undefined, ['#cfe9ff'])).toBe(false);
    });

    it('should hide without variants', () => {
        expect(getHasDivider('#0092d6', [])).toBe(false);
    });
});

describe('getSwatchRadioOptionCls', () => {
    it('should add the labeled modifier when the option has text', () => {
        expect(getSwatchRadioOptionCls({ text: 'Default' }, 'base')).toBe(
            'base__option base__option--labeled',
        );
    });

    it('should return only the option class without text', () => {
        expect(getSwatchRadioOptionCls({}, 'base')).toBe('base__option');
    });
});
