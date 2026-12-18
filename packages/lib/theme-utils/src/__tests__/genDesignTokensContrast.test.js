import { wcagContrast } from 'culori';
import { genDesignTokens } from '../../index';
import { NEUTRAL_SEEDS, getIsHex } from '../mock-data/colorTestMockData';

const TEXT_CONTRAST = 4.5;
const NON_TEXT_CONTRAST = 3;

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
 * Light and dark mode for each neutral seed.
 * @type {Array<[string, string, Object]>}
 */
const THEMES = NEUTRAL_SEEDS.flatMap((seed) => [
    [seed, 'light', genTokensQuietly(seed, false)],
    [seed, 'dark', genTokensQuietly(seed, true)],
]);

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
        'should make links readable without an underline (%s, %s)',
        (seed, mode, tokens) => {
            const link = tokens['link.text.color'];

            getCanvases(tokens).forEach((canvas) => {
                expect(wcagContrast(link, canvas)).toBeGreaterThanOrEqual(
                    TEXT_CONTRAST,
                );
            });
            // Without an underline, color is the only thing that marks a
            // link, so it also has to stand out from the text around it
            expect(
                wcagContrast(link, tokens['semantic.color.text']),
            ).toBeGreaterThanOrEqual(NON_TEXT_CONTRAST);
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
});
