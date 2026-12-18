import { genColorAtHueAndChroma } from '../utils/colorPaletteUtils';
import {
    convertColorToHex,
    convertColorToLCH,
} from '../utils/colorFormatConversionUtils';
import { COLOR_FAMILY_CHROMA_TOLERANCE } from '../const/colorConst';

describe('genColorAtHueAndChroma', () => {
    it('should keep the preferred lightness when the chroma fits there', () => {
        const hex = genColorAtHueAndChroma({
            hue: 250,
            chroma: 20,
            preferredLightness: 50,
        });

        expect(convertColorToLCH(hex).l).toBeCloseTo(50, 0);
    });

    it('should move lightness only as far as needed to reach the chroma', () => {
        // A vivid cyan can't be shown at lightness 40
        const hex = genColorAtHueAndChroma({
            hue: 200,
            chroma: 35,
            preferredLightness: 40,
        });
        const { l, c } = convertColorToLCH(hex);
        const oneStepCloser = convertColorToLCH(
            convertColorToHex({ l: l - 1, c: 35, h: 200 }),
        );

        expect(c).toBeGreaterThanOrEqual(35 - COLOR_FAMILY_CHROMA_TOLERANCE);
        expect(oneStepCloser.c).toBeLessThan(
            35 - COLOR_FAMILY_CHROMA_TOLERANCE,
        );
    });

    it('should stay inside the lightness limits it is given', () => {
        const hex = genColorAtHueAndChroma({
            hue: 85,
            chroma: 40,
            preferredLightness: 30,
            minLightness: 70,
            maxLightness: 90,
        });
        const { l } = convertColorToLCH(hex);

        expect(l).toBeGreaterThanOrEqual(69);
        expect(l).toBeLessThanOrEqual(91);
    });
});
