import { convertColorToLCH } from '../utils/colorFormatConversionUtils';

describe('convertColorToLCH', () => {
    it('should put black at lightness 0 and white at 100', () => {
        expect(convertColorToLCH('#000000').l).toBeCloseTo(0, 5);
        expect(convertColorToLCH('#ffffff').l).toBeCloseTo(100, 5);
    });

    it('should report OkLr lightness, so a middle gray is about 50', () => {
        // #777777 is the middle gray in CIELab; plain OKLCH would call it ~57
        expect(convertColorToLCH('#777777').l).toBeCloseTo(50, 0);
    });
});
