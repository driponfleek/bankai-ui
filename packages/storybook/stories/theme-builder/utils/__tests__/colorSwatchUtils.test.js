import {
    getIsSameHex,
    getNormalizedHex,
    getSwatchStyle,
    getSwatchToggleButtonCls,
} from '../colorSwatchUtils';

describe('getNormalizedHex', () => {
    it('should lowercase a valid hex', () => {
        expect(getNormalizedHex('#0092D6')).toBe('#0092d6');
    });

    it('should expand a shorthand hex', () => {
        expect(getNormalizedHex('#FFF')).toBe('#ffffff');
    });

    it('should return an invalid value unchanged', () => {
        expect(getNormalizedHex('#12')).toBe('#12');
    });

    it('should return undefined unchanged', () => {
        expect(getNormalizedHex(undefined)).toBeUndefined();
    });
});

describe('getIsSameHex', () => {
    it('should match two spellings of the same color', () => {
        expect(getIsSameHex('#FFF', '#ffffff')).toBe(true);
    });

    it('should not match different colors', () => {
        expect(getIsSameHex('#0092d6', '#d64400')).toBe(false);
    });

    it('should not match an invalid value to black', () => {
        expect(getIsSameHex('#12', '#000000')).toBe(false);
    });
});

describe('getSwatchStyle', () => {
    it('should paint a valid color', () => {
        expect(getSwatchStyle('#0092d6')).toEqual({
            backgroundColor: '#0092d6',
        });
    });

    it('should return undefined for an invalid color without a fallback', () => {
        expect(getSwatchStyle('#12')).toBeUndefined();
    });

    it('should paint the fallback for an invalid color', () => {
        expect(getSwatchStyle('#12', 'transparent')).toEqual({
            backgroundColor: 'transparent',
        });
    });
});

describe('getSwatchToggleButtonCls', () => {
    it('should return the base class for a valid, unpressed color', () => {
        expect(getSwatchToggleButtonCls({ color: '#0092d6' }, 'base')).toBe(
            'base',
        );
    });

    it('should add the label visible modifier', () => {
        expect(
            getSwatchToggleButtonCls(
                { color: '#0092d6', isLabelVisible: true },
                'base',
            ),
        ).toBe('base base--label-visible');
    });

    it('should add the pressed modifier', () => {
        expect(
            getSwatchToggleButtonCls(
                { color: '#0092d6', isPressed: true },
                'base',
            ),
        ).toBe('base base--pressed');
    });

    it('should add the empty modifier for an invalid color', () => {
        expect(getSwatchToggleButtonCls({ color: '#12' }, 'base')).toBe(
            'base base--empty',
        );
    });

    it('should add the context class', () => {
        expect(
            getSwatchToggleButtonCls(
                { color: '#0092d6', contextCls: 'extra' },
                'base',
            ),
        ).toBe('base extra');
    });
});
