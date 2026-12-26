import { getTokenColorMeta, getTokenCopyLabel } from '../tokenTableUtils';

describe('getTokenColorMeta', () => {
    it('should show the hex for an opaque color', () => {
        expect(getTokenColorMeta('#0092d6')).toEqual({
            hex: '#0092d6',
            isTransparent: false,
            text: '#0092d6',
        });
    });

    it('should name the opacity for a translucent color', () => {
        expect(getTokenColorMeta('rgba(0, 0, 0, 0.5)').text).toBe(
            '#000000, 50% opacity',
        );
    });

    it('should say transparent for a fully transparent color', () => {
        expect(getTokenColorMeta('#00000000')).toEqual({
            hex: '#000000',
            isTransparent: true,
            text: 'transparent',
        });
    });
});

describe('getTokenCopyLabel', () => {
    it('should name the token, mode and value', () => {
        expect(
            getTokenCopyLabel({
                token: 'primary',
                modeLabel: 'Light',
                value: '#0092d6',
            }),
        ).toBe('Copy primary, Light: #0092d6');
    });
});
