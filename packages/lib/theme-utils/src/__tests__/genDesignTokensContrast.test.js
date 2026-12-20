import { convertColorToLCH } from '@driponfleek/bankai-lib-color-utils';
import { wcagContrast } from 'culori';
import {
    genDesignTokens,
    getEvaluateForTextComplianceDefaults,
} from '../../index';
import {
    CANVAS_TEST_SEED,
    CUSTOM_CANVASES,
    LINK_TEST_SEEDS,
    NEUTRAL_SEEDS,
    getIsHex,
} from '../mock-data/colorTestMockData';

const TEXT_CONTRAST = 4.5;
const NON_TEXT_CONTRAST = 3;

/**
 * The generator logs its results to the console (used to update theme
 * files), so it's silenced here to keep test output readable.
 * @param {string} neutralSeed
 * @param {boolean} isDarkMode
 * @param {Object} [config] - Extra genDesignTokens config
 * @param {Object<string, string>} [presets] - Extra seeds, keyed by token name
 * @returns {Object<string, string|number>}
 */
const genTokensQuietly = (
    neutralSeed,
    isDarkMode,
    config = {},
    presets = {},
) => {
    const spies = ['log', 'group', 'groupCollapsed', 'groupEnd'].map((method) =>
        jest.spyOn(console, method).mockImplementation(() => {}),
    );
    const tokens = genDesignTokens(
        { 'core.color.neutral.seed': neutralSeed, ...presets },
        { isDarkMode, ...config },
    );

    spies.forEach((spy) => spy.mockRestore());

    return tokens;
};

/**
 * Semantic colors made from seeds; each is checked against the canvases.
 * @type {string[]}
 */
const SEMANTIC_COLOR_TOKENS = [
    'semantic.color.brand',
    'semantic.color.primary',
    'semantic.color.secondary',
    'semantic.color.accent.primary',
    'semantic.color.accent.secondary',
    'semantic.color.accent.tertiary',
    'semantic.color.canvas.brand',
    'semantic.color.affirmative',
    'semantic.color.cautionary',
    'semantic.color.error',
    'semantic.color.destructive',
    'semantic.color.info',
];

/**
 * Light and dark mode for each neutral seed, plus both modes on custom
 * canvases so overrides are held to the same checks.
 * @type {Array<[string, string, Object]>}
 */
const THEMES = [
    ...NEUTRAL_SEEDS.flatMap((seed) => [
        [seed, 'light', genTokensQuietly(seed, false)],
        [seed, 'dark', genTokensQuietly(seed, true)],
    ]),
    [
        NEUTRAL_SEEDS[0],
        'light, custom canvas',
        genTokensQuietly(NEUTRAL_SEEDS[0], false, {
            canvasColors: CUSTOM_CANVASES.light,
        }),
    ],
    [
        NEUTRAL_SEEDS[0],
        'light, custom canvas with a lighter canvas-alt',
        genTokensQuietly(NEUTRAL_SEEDS[0], false, {
            canvasColors: CUSTOM_CANVASES.lightLighterAlt,
        }),
    ],
    [
        NEUTRAL_SEEDS[0],
        'dark, custom canvas',
        genTokensQuietly(NEUTRAL_SEEDS[0], true, {
            canvasColors: CUSTOM_CANVASES.dark,
        }),
    ],
];

/**
 * The themes generated on the default (neutral) canvases.
 * @type {Array<[string, string, Object]>}
 */
const DEFAULT_CANVAS_THEMES = THEMES.filter(
    ([, mode]) => !mode.includes('custom canvas'),
);

/**
 * @param {Object} tokens
 * @returns {string[]} - Both canvas colors
 */
const getCanvases = (tokens) => [
    tokens['semantic.color.canvas'],
    tokens['semantic.color.canvas.alt'],
];

/**
 * Text and background pairs found by token name.
 * @param {Object} tokens
 * @param {RegExp} textPattern - Matches text token names
 * @param {string} backgroundReplacement - Turns a text token name into its background's
 * @returns {Array<[string, string]>}
 */
const getPairs = (tokens, textPattern, backgroundReplacement) =>
    Object.keys(tokens)
        .filter((token) => textPattern.test(token) && getIsHex(tokens[token]))
        .map((token) => [
            tokens[token],
            tokens[token.replace(textPattern, backgroundReplacement)],
        ])
        .filter(([, background]) => getIsHex(background));

describe('genDesignTokens contrast', () => {
    it.each(THEMES)(
        'should make text readable on both canvases (%s, %s)',
        (seed, mode, tokens) => {
            [
                'semantic.color.text',
                'semantic.color.text.alt',
                'semantic.color.text.headings',
                'semantic.color.text.error',
            ].forEach((textToken) => {
                getCanvases(tokens).forEach((canvas) => {
                    expect(
                        wcagContrast(tokens[textToken], canvas),
                    ).toBeGreaterThanOrEqual(TEXT_CONTRAST);
                });
            });
        },
    );

    it.each(THEMES)(
        'should make the accessible border visible on both canvases (%s, %s)',
        (seed, mode, tokens) => {
            getCanvases(tokens).forEach((canvas) => {
                expect(
                    wcagContrast(
                        tokens['semantic.color.accessible.border'],
                        canvas,
                    ),
                ).toBeGreaterThanOrEqual(NON_TEXT_CONTRAST);
            });
        },
    );

    it.each(THEMES)(
        'should make links readable, underlining them when color alone cannot mark them (%s, %s)',
        (seed, mode, tokens) => {
            const link = tokens['link.text.color'];
            // Without an underline, color is the only thing that marks a
            // link, so it also has to stand out from the text around it.
            // When no color can, the engine underlines links instead.
            const isUnderlined = tokens['link.text.decoration'] === 'underline';
            const minContrastWithText = isUnderlined ? 0 : NON_TEXT_CONTRAST;

            getCanvases(tokens).forEach((canvas) => {
                expect(wcagContrast(link, canvas)).toBeGreaterThanOrEqual(
                    TEXT_CONTRAST,
                );
            });
            expect(
                wcagContrast(link, tokens['semantic.color.text']),
            ).toBeGreaterThanOrEqual(minContrastWithText);
        },
    );

    it.each(DEFAULT_CANVAS_THEMES)(
        'should not need an underline on the default canvases (%s, %s)',
        (seed, mode, tokens) => {
            expect(tokens['link.text.decoration']).toBe('none');
        },
    );

    it.each(THEMES)(
        'should pair every semantic color with readable text (%s, %s)',
        (seed, mode, tokens) => {
            const pairs = getPairs(
                tokens,
                /^(semantic\.color\..+)\.text$/,
                '$1',
            );

            // Guards against token names changing and nothing being checked
            expect(pairs.length).toBeGreaterThan(10);
            pairs.forEach(([text, background]) => {
                expect(wcagContrast(text, background)).toBeGreaterThanOrEqual(
                    TEXT_CONTRAST,
                );
            });
        },
    );

    it.each(THEMES)(
        'should pair every component background with readable text (%s, %s)',
        (seed, mode, tokens) => {
            const pairs = getPairs(tokens, /\.text\.color$/, '.bg.color');

            // Guards against token names changing and nothing being checked
            expect(pairs.length).toBeGreaterThan(10);
            pairs.forEach(([text, background]) => {
                expect(wcagContrast(text, background)).toBeGreaterThanOrEqual(
                    TEXT_CONTRAST,
                );
            });
        },
    );
    it.each(THEMES)(
        'should make every semantic color stand out from both canvases (%s, %s)',
        (seed, mode, tokens) => {
            const textCompliance = getEvaluateForTextComplianceDefaults();
            const semanticColorTokens = SEMANTIC_COLOR_TOKENS.filter((token) =>
                getIsHex(tokens[token]),
            );

            // Guards against token names changing and nothing being checked
            expect(semanticColorTokens).toHaveLength(
                SEMANTIC_COLOR_TOKENS.length,
            );
            semanticColorTokens.forEach((token) => {
                // Colors also used as text need text contrast; the rest only
                // need to be visible as shapes
                const minContrast = textCompliance[token]
                    ? TEXT_CONTRAST
                    : NON_TEXT_CONTRAST;

                getCanvases(tokens).forEach((canvas) => {
                    expect(
                        wcagContrast(tokens[token], canvas),
                    ).toBeGreaterThanOrEqual(minContrast);
                });
            });
        },
    );

    it.each(THEMES)(
        'should make each decorative accent visible on its decorative color (%s, %s)',
        (seed, mode, tokens) => {
            const pairs = getPairs(
                tokens,
                /^(semantic\.color\..+\.decorative)\.accent$/,
                '$1',
            );

            // Guards against token names changing and nothing being checked
            expect(pairs.length).toBeGreaterThan(5);
            pairs.forEach(([accent, decorative]) => {
                expect(wcagContrast(accent, decorative)).toBeGreaterThanOrEqual(
                    NON_TEXT_CONTRAST,
                );
            });
        },
    );

    it.each(THEMES)(
        'should keep text readable on the hover background (%s, %s)',
        (seed, mode, tokens) => {
            expect(
                wcagContrast(
                    tokens['semantic.color.text'],
                    tokens['semantic.color.hover.bg'],
                ),
            ).toBeGreaterThanOrEqual(TEXT_CONTRAST);
        },
    );
    it.each(
        NEUTRAL_SEEDS.flatMap((seed) => [
            [seed, 'light', false],
            [seed, 'dark', true],
        ]),
    )(
        'should make links underlined by default readable even from a non-text source color (%s, %s)',
        (seed, mode, isDarkMode) => {
            // Info is only held to 3:1 as a shape, so the link can't rely on
            // it already being readable as text
            const tokens = genTokensQuietly(seed, isDarkMode, {
                shouldUnderlineLinks: true,
                componentConfigs: {
                    link: { sourceColorToken: 'semantic.color.info' },
                },
            });

            expect(tokens['link.text.decoration']).toBe('underline');
            getCanvases(tokens).forEach((canvas) => {
                expect(
                    wcagContrast(tokens['link.text.color'], canvas),
                ).toBeGreaterThanOrEqual(TEXT_CONTRAST);
            });
        },
    );
    it.each([
        ['light', false],
        ['dark', true],
    ])('should use the canvas colors passed in (%s)', (mode, isDarkMode) => {
        const canvasColors = CUSTOM_CANVASES[mode];
        const tokens = genTokensQuietly(NEUTRAL_SEEDS[0], isDarkMode, {
            canvasColors,
        });

        expect(tokens['semantic.color.canvas']).toBe(canvasColors.canvas);
        expect(tokens['semantic.color.canvas.alt']).toBe(
            canvasColors.canvasAlt,
        );
    });
    it.each([
        ['light', false],
        ['dark', true],
    ])(
        'should theme links from the Link seed, separately from Primary (%s)',
        (mode, isDarkMode) => {
            const defaults = genTokensQuietly(NEUTRAL_SEEDS[0], isDarkMode);
            const tokens = genTokensQuietly(
                NEUTRAL_SEEDS[0],
                isDarkMode,
                {},
                { 'semantic.color.link': LINK_TEST_SEEDS.link },
            );
            const link = tokens['link.text.color'];
            const isUnderlined = tokens['link.text.decoration'] === 'underline';

            expect(link).not.toBe(defaults['link.text.color']);
            expect(tokens['semantic.color.primary']).toBe(
                defaults['semantic.color.primary'],
            );
            getCanvases(tokens).forEach((canvas) => {
                expect(wcagContrast(link, canvas)).toBeGreaterThanOrEqual(
                    TEXT_CONTRAST,
                );
            });
            expect(
                isUnderlined ||
                    wcagContrast(link, tokens['semantic.color.text']) >=
                        NON_TEXT_CONTRAST,
            ).toBe(true);
        },
    );
    it.each([
        ['light', false],
        ['dark', true],
    ])(
        'should use the Primary seed for links when there is no Link seed (%s)',
        (mode, isDarkMode) => {
            const withoutLink = genTokensQuietly(
                NEUTRAL_SEEDS[0],
                isDarkMode,
                {},
                { 'semantic.color.primary': LINK_TEST_SEEDS.primary },
            );
            const withLinkSameAsPrimary = genTokensQuietly(
                NEUTRAL_SEEDS[0],
                isDarkMode,
                {},
                {
                    'semantic.color.primary': LINK_TEST_SEEDS.primary,
                    'semantic.color.link': LINK_TEST_SEEDS.primary,
                },
            );

            expect(withoutLink['link.text.color']).toBe(
                withLinkSameAsPrimary['link.text.color'],
            );
        },
    );
    it('should not generate semantic tokens for the Link seed', () => {
        const tokens = genTokensQuietly(NEUTRAL_SEEDS[0], false);
        const linkSemanticTokens = Object.keys(tokens).filter((token) =>
            token.startsWith('semantic.color.link'),
        );

        expect(linkSemanticTokens).toEqual([]);
    });
    it.each([
        ['light', false, { canvas: 96, canvasAlt: 90 }],
        ['dark', true, { canvas: 12, canvasAlt: 18 }],
    ])(
        'should place the Canvas seed at the chosen lightness, keeping its hue (%s)',
        (mode, isDarkMode, canvasLightness) => {
            const tokens = genTokensQuietly(
                NEUTRAL_SEEDS[0],
                isDarkMode,
                { canvasLightness },
                { 'semantic.color.canvas.seed': CANVAS_TEST_SEED },
            );
            const seedHue = convertColorToLCH(CANVAS_TEST_SEED).h;
            const canvas = convertColorToLCH(tokens['semantic.color.canvas']);
            const canvasAlt = convertColorToLCH(
                tokens['semantic.color.canvas.alt'],
            );

            expect(Math.round(canvas.l)).toBe(canvasLightness.canvas);
            expect(Math.round(canvasAlt.l)).toBe(canvasLightness.canvasAlt);
            expect(Math.abs(canvasAlt.h - seedHue)).toBeLessThan(5);
        },
    );
    it.each([
        ['light', false, { canvas: 50, canvasAlt: 50 }, undefined, 80],
        [
            'light',
            false,
            { canvas: 100, canvasAlt: 100 },
            { min: 80, max: 90 },
            90,
        ],
        [
            'light',
            false,
            { canvas: 40, canvasAlt: 40 },
            { min: 20, max: 100 },
            60,
        ],
        ['dark', true, { canvas: 60, canvasAlt: 60 }, undefined, 25],
    ])(
        'should keep canvases inside the band and the mode limits (%s, %j, band %j)',
        (mode, isDarkMode, canvasLightness, canvasLightnessBand, expected) => {
            const tokens = genTokensQuietly(NEUTRAL_SEEDS[0], isDarkMode, {
                canvasLightness,
                canvasLightnessBand,
            });

            expect(
                Math.round(
                    convertColorToLCH(tokens['semantic.color.canvas']).l,
                ),
            ).toBe(expected);
        },
    );
    it.each([
        ['light', false],
        ['dark', true],
    ])(
        'should make canvases from the neutral seed when there is no Canvas seed (%s)',
        (mode, isDarkMode) => {
            const withoutSeed = genTokensQuietly(NEUTRAL_SEEDS[1], isDarkMode);
            const withNeutralAsSeed = genTokensQuietly(
                NEUTRAL_SEEDS[1],
                isDarkMode,
                {},
                { 'semantic.color.canvas.seed': NEUTRAL_SEEDS[1] },
            );

            expect(withoutSeed['semantic.color.canvas']).toBe(
                withNeutralAsSeed['semantic.color.canvas'],
            );
            expect(withoutSeed['semantic.color.canvas.alt']).toBe(
                withNeutralAsSeed['semantic.color.canvas.alt'],
            );
        },
    );
    it('should make canvas-alt from its own seed, separately from canvas', () => {
        const canvasLightness = { canvas: 96, canvasAlt: 90 };
        const tokens = genTokensQuietly(
            NEUTRAL_SEEDS[0],
            false,
            { canvasLightness },
            { 'semantic.color.canvas.alt.seed': CANVAS_TEST_SEED },
        );
        const neutralOnly = genTokensQuietly(NEUTRAL_SEEDS[0], false, {
            canvasLightness,
        });
        const seedHue = convertColorToLCH(CANVAS_TEST_SEED).h;
        const canvasAlt = convertColorToLCH(
            tokens['semantic.color.canvas.alt'],
        );

        expect(tokens['semantic.color.canvas']).toBe(
            neutralOnly['semantic.color.canvas'],
        );
        expect(Math.round(canvasAlt.l)).toBe(canvasLightness.canvasAlt);
        expect(Math.abs(canvasAlt.h - seedHue)).toBeLessThan(5);
    });
    it('should use exact canvas colors over the Canvas seed', () => {
        const canvasColors = CUSTOM_CANVASES.light;
        const tokens = genTokensQuietly(
            NEUTRAL_SEEDS[0],
            false,
            { canvasColors },
            { 'semantic.color.canvas.seed': CANVAS_TEST_SEED },
        );

        expect(tokens['semantic.color.canvas']).toBe(canvasColors.canvas);
        expect(tokens['semantic.color.canvas.alt']).toBe(
            canvasColors.canvasAlt,
        );
    });
    it('should not generate semantic tokens for the Canvas seed', () => {
        const tokens = genTokensQuietly(
            NEUTRAL_SEEDS[0],
            false,
            {},
            { 'semantic.color.canvas.seed': CANVAS_TEST_SEED },
        );
        const canvasSeedTokens = Object.keys(tokens).filter((token) =>
            token.startsWith('semantic.color.canvas.seed'),
        );

        expect(canvasSeedTokens).toEqual([]);
    });
});
