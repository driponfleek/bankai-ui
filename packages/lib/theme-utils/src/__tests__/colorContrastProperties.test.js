/**
 * Property tests for the contrast guarantees in generated themes.
 *
 * Instead of checking exact hex values, these check the WCAG 2.2 AA rules
 * every generated theme must meet, for light and dark mode and for several
 * neutral seeds. A change to the color engine that breaks a guarantee fails
 * here even if nobody looks at that color.
 */
import { wcagContrast } from 'culori';
import { genDesignTokens } from '../../index';

const TEXT_CONTRAST = 4.5;
const NON_TEXT_CONTRAST = 3;

/**
 * Neutral seeds to test: the default cold gray, a plain gray and a warm gray.
 * @type {string[]}
 */
const NEUTRAL_SEEDS = ['#d7dde4', '#808080', '#e4dbd7'];

/**
 * The generator logs its results to the console (used to update theme
 * files), so it's silenced here to keep test output readable.
 * @param {string} neutralSeed
 * @param {boolean} isDarkMode
 * @returns {Object<string, string|number>}
 */
const genTokensQuietly = (neutralSeed, isDarkMode) => {
    const spies = ['log', 'group', 'groupCollapsed', 'groupEnd'].map((method) =>
        jest.spyOn(console, method).mockImplementation(() => {}),
    );
    const tokens = genDesignTokens(
        { 'core.color.neutral.seed': neutralSeed },
        { isDarkMode },
    );

    spies.forEach((spy) => spy.mockRestore());

    return tokens;
};

/**
 * @param {string} value
 * @returns {boolean} - Whether the value is a plain hex color
 */
const getIsHex = (value) =>
    typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

const CASES = NEUTRAL_SEEDS.flatMap((seed) => [
    [seed, false],
    [seed, true],
]);

describe.each(CASES)(
    'theme for neutral seed %s (dark mode: %s)',
    (seed, isDarkMode) => {
        const tokens = genTokensQuietly(seed, isDarkMode);
        const canvases = [
            tokens['semantic.color.canvas'],
            tokens['semantic.color.canvas.alt'],
        ];

        it('makes text readable on both canvases', () => {
            [
                'semantic.color.text',
                'semantic.color.text.alt',
                'semantic.color.text.headings',
            ].forEach((textToken) => {
                canvases.forEach((canvas) => {
                    expect(
                        wcagContrast(tokens[textToken], canvas),
                    ).toBeGreaterThanOrEqual(TEXT_CONTRAST);
                });
            });
        });

        it('makes the accessible border visible on both canvases', () => {
            canvases.forEach((canvas) => {
                expect(
                    wcagContrast(
                        tokens['semantic.color.accessible.border'],
                        canvas,
                    ),
                ).toBeGreaterThanOrEqual(NON_TEXT_CONTRAST);
            });
        });

        it('makes links readable without an underline', () => {
            const link = tokens['link.text.color'];

            canvases.forEach((canvas) => {
                expect(wcagContrast(link, canvas)).toBeGreaterThanOrEqual(
                    TEXT_CONTRAST,
                );
            });
            // Without an underline, color is the only thing that marks a link,
            // so it also has to stand out from the text around it.
            expect(
                wcagContrast(link, tokens['semantic.color.text']),
            ).toBeGreaterThanOrEqual(NON_TEXT_CONTRAST);
        });

        it('pairs every semantic color with readable text', () => {
            const pairs = Object.keys(tokens)
                .filter(
                    (token) =>
                        token.startsWith('semantic.color.') &&
                        token.endsWith('.text') &&
                        getIsHex(tokens[token]),
                )
                .map((textToken) => [
                    tokens[textToken],
                    tokens[textToken.replace(/\.text$/, '')],
                ])
                .filter(([, background]) => getIsHex(background));

            // Guards against the token names changing and nothing being checked
            expect(pairs.length).toBeGreaterThan(10);
            pairs.forEach(([text, background]) => {
                expect(wcagContrast(text, background)).toBeGreaterThanOrEqual(
                    TEXT_CONTRAST,
                );
            });
        });

        it('pairs every component background with readable text', () => {
            const pairs = Object.keys(tokens)
                .filter(
                    (token) =>
                        token.endsWith('.text.color') &&
                        getIsHex(tokens[token]),
                )
                .map((textToken) => [
                    tokens[textToken],
                    tokens[textToken.replace(/\.text\.color$/, '.bg.color')],
                ])
                .filter(([, background]) => getIsHex(background));

            // Guards against the token names changing and nothing being checked
            expect(pairs.length).toBeGreaterThan(10);
            pairs.forEach(([text, background]) => {
                expect(wcagContrast(text, background)).toBeGreaterThanOrEqual(
                    TEXT_CONTRAST,
                );
            });
        });
    },
);
