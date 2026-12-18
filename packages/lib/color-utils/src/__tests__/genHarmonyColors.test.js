import { genHarmonyColors } from '../utils/colorPaletteUtils';
import { convertColorToLCH } from '../utils/colorFormatConversionUtils';
import {
    COLOR_FAMILY_CHROMA_TOLERANCE,
    COLOR_HARMONIES,
} from '../const/colorConst';
import {
    genSeedGrid,
    getHueDistance,
    getMaxShowableChroma,
} from '../mock-data/colorTestMockData';

/**
 * Hue angles (relative to the base) each harmony is defined by, at a 30°
 * spread.
 * @type {Array<[string, number[]]>}
 */
const HARMONY_ANGLES = [
    [COLOR_HARMONIES.ANALOGOUS, [-30, 30]],
    [COLOR_HARMONIES.COMPLEMENTARY, [180]],
    [COLOR_HARMONIES.SPLIT_COMPLEMENTARY, [150, 210]],
    [COLOR_HARMONIES.TRIAD, [-120, 120]],
    [COLOR_HARMONIES.SQUARE, [90, 180, 270]],
    [COLOR_HARMONIES.TETRADIC, [-30, 30, 150, 210]],
    [COLOR_HARMONIES.COMPOUND, [180, -30, 30]],
];

// Grays are left out: with no chroma, they have no hue to rotate
const BASES = genSeedGrid({
    hueStep: 45,
    chromas: [0.04, 0.1, 0.18],
    lightnesses: [0.45, 0.65, 0.85],
});

describe('genHarmonyColors', () => {
    it.each(HARMONY_ANGLES)(
        'should put each %s color at the hue the harmony defines',
        (harmony, angles) => {
            BASES.forEach((base) => {
                const { h: baseHue } = convertColorToLCH(base);

                genHarmonyColors(harmony, {
                    baseHex: base,
                    offset: 30,
                }).forEach((color, index) => {
                    // Hex rounding moves hue slightly; 3° can't be seen
                    expect(
                        getHueDistance(
                            convertColorToLCH(color).h,
                            baseHue + angles[index],
                        ),
                    ).toBeLessThan(3);
                });
            });
        },
    );

    it.each(HARMONY_ANGLES)(
        "should match the base's chroma in %s whenever the screen can show it",
        (harmony, angles) => {
            // Only colors whose hue can reach the base's chroma somewhere
            const matchableColors = BASES.flatMap((base) => {
                const { c: baseChroma, h: baseHue } = convertColorToLCH(base);

                return genHarmonyColors(harmony, { baseHex: base, offset: 30 })
                    .map((color, index) => ({
                        color,
                        baseChroma,
                        maxChroma: getMaxShowableChroma(
                            baseHue + angles[index],
                        ),
                    }))
                    .filter(({ maxChroma }) => maxChroma >= baseChroma);
            });

            expect(matchableColors.length).toBeGreaterThan(0);
            matchableColors.forEach(({ color, baseChroma }) => {
                expect(convertColorToLCH(color).c).toBeGreaterThanOrEqual(
                    baseChroma - COLOR_FAMILY_CHROMA_TOLERANCE,
                );
            });
        },
    );

    it.each([
        COLOR_HARMONIES.MONOCHROMATIC,
        COLOR_HARMONIES.SHADES,
        COLOR_HARMONIES.TINTS,
        COLOR_HARMONIES.TONES,
    ])(
        'should never repeat a color, the base, or pure black or white in %s',
        (harmony) => {
            ['#0092d6', '#E8F0F8', '#1a2b3c', '#808080'].forEach((base) => {
                [5, 50, 99].forEach((numberOfColors) => {
                    const colors = genHarmonyColors(harmony, {
                        baseHex: base,
                        numberOfColors,
                    });

                    expect(new Set(colors).size).toBe(colors.length);
                    expect(colors.length).toBeLessThanOrEqual(numberOfColors);
                    expect(colors).not.toContain(base.toLowerCase());
                    expect(colors).not.toContain('#000000');
                    expect(colors).not.toContain('#ffffff');
                });
            });
        },
    );

    it('should spread tetradic pairs by the offset it is given', () => {
        const base = '#0092d6';
        const { h: baseHue } = convertColorToLCH(base);

        genHarmonyColors(COLOR_HARMONIES.TETRADIC, {
            baseHex: base,
            offset: 45,
        }).forEach((color, index) => {
            expect(
                getHueDistance(
                    convertColorToLCH(color).h,
                    baseHue + [-45, 45, 135, 225][index],
                ),
            ).toBeLessThan(3);
        });
    });
});
