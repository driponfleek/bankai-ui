import { convertColorToLCH } from '@driponfleek/bankai-lib-color-utils';
import {
    CANVAS_LIGHTNESS_BANDS,
    genCanvasVariants,
    genDesignTokens,
} from '../../index';
import {
    CANVAS_TEST_SEED,
    NEUTRAL_SEEDS,
} from '../mock-data/colorTestMockData';

const LINK_SEED = '#0092d6';

/**
 * Runs the full generator with an exact canvas pair, silencing the console
 * output it uses to update theme files.
 * @param {boolean} isDarkMode
 * @param {{canvas: string, canvasAlt: string}} canvasColors
 * @returns {Object<string, string|number>}
 */
const genTokensWithCanvases = (isDarkMode, canvasColors) => {
    const spies = ['log', 'group', 'groupCollapsed', 'groupEnd'].map((method) =>
        jest.spyOn(console, method).mockImplementation(() => {}),
    );
    const tokens = genDesignTokens(
        {
            'core.color.neutral.seed': NEUTRAL_SEEDS[0],
            'semantic.color.link': LINK_SEED,
        },
        { isDarkMode, canvasColors },
    );

    spies.forEach((spy) => spy.mockRestore());

    return tokens;
};

describe('genCanvasVariants', () => {
    it.each([
        ['light', false, 80, 100],
        ['dark', true, 0, 25],
    ])(
        'should offer options across the default band (%s)',
        (mode, isDarkMode, min, max) => {
            const { canvasOptions } = genCanvasVariants({
                neutralSeed: NEUTRAL_SEEDS[0],
                linkSeed: LINK_SEED,
                isDarkMode,
            });
            const lightnesses = canvasOptions.map(({ lightness }) => lightness);

            expect(Math.min(...lightnesses)).toBe(min);
            expect(Math.max(...lightnesses)).toBe(max);
        },
    );
    it('should keep a style family band inside the mode limits', () => {
        const { canvasOptions } = genCanvasVariants({
            neutralSeed: NEUTRAL_SEEDS[0],
            linkSeed: LINK_SEED,
            band: { min: 20, max: 100 },
        });

        expect(canvasOptions[0].lightness).toBe(60);
    });
    it('should offer only lightnesses inside a narrower band', () => {
        const { canvasOptions } = genCanvasVariants({
            neutralSeed: NEUTRAL_SEEDS[0],
            linkSeed: LINK_SEED,
            band: CANVAS_LIGHTNESS_BANDS.neumorphism.light,
        });

        expect(canvasOptions.map(({ lightness }) => lightness)).toEqual([
            80, 82, 84, 86, 88, 90,
        ]);
    });
    it.each([
        ['canvas', 'canvasOptions', { canvasSeed: CANVAS_TEST_SEED }],
        ['canvas-alt', 'canvasAltOptions', { canvasAltSeed: CANVAS_TEST_SEED }],
    ])(
        'should make %s options from its seed at their lightness',
        (surface, optionsKey, seeds) => {
            const variants = genCanvasVariants({
                neutralSeed: NEUTRAL_SEEDS[0],
                linkSeed: LINK_SEED,
                ...seeds,
            });
            const seedHue = convertColorToLCH(CANVAS_TEST_SEED).h;
            const option = variants[optionsKey].find(
                ({ lightness }) => lightness === 90,
            );
            const { l, h } = convertColorToLCH(option.hex);

            expect(Math.round(l)).toBe(90);
            expect(Math.abs(h - seedHue)).toBeLessThan(5);
        },
    );
    it('should use the Canvas seed for canvas-alt when it has no seed of its own', () => {
        const { canvasOptions, canvasAltOptions } = genCanvasVariants({
            neutralSeed: NEUTRAL_SEEDS[0],
            canvasSeed: CANVAS_TEST_SEED,
            linkSeed: LINK_SEED,
        });

        expect(canvasAltOptions).toEqual(canvasOptions);
    });
    it('should never pair a canvas with itself', () => {
        const { pairs } = genCanvasVariants({
            neutralSeed: NEUTRAL_SEEDS[0],
            linkSeed: LINK_SEED,
        });

        expect(
            pairs.some(({ canvas, canvasAlt }) => canvas === canvasAlt),
        ).toBe(false);
    });
    it.each([
        ['light', false, true],
        ['light', false, false],
        ['dark', true, true],
        ['dark', true, false],
    ])(
        'should match the generator on whether links can stay un-underlined (%s, %s)',
        (mode, isDarkMode, canLinksBeUnunderlined) => {
            const { canvasOptions, canvasAltOptions, pairs } =
                genCanvasVariants({
                    neutralSeed: NEUTRAL_SEEDS[0],
                    linkSeed: LINK_SEED,
                    isDarkMode,
                });
            const pair = pairs.find(
                (option) =>
                    option.canLinksBeUnunderlined === canLinksBeUnunderlined,
            );
            const getHex = (options, lightness) =>
                options.find((option) => option.lightness === lightness).hex;
            const tokens = genTokensWithCanvases(isDarkMode, {
                canvas: getHex(canvasOptions, pair.canvas),
                canvasAlt: getHex(canvasAltOptions, pair.canvasAlt),
            });

            expect(tokens['link.text.decoration']).toBe(
                canLinksBeUnunderlined ? 'none' : 'underline',
            );
        },
    );
});
