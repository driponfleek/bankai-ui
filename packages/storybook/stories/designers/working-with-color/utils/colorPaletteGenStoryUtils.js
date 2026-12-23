import {
    COLOR_HARMONIES,
    genColorMetadata,
} from '@driponfleek/bankai-lib-color-utils';
import {
    CORE_COLOR_NEUTRAL_SEED,
    generateNeutralSeed,
    SEMANTIC_COLOR_TOKEN_NAMES,
} from '@driponfleek/bankai-lib-theme-utils';
import { getColorSwatchData } from '../../../color-tools/utils/colorVariantsGenStoryUtils';

const {
    ANALOGOUS,
    COMPOUND,
    MONOCHROMATIC,
    SHADES,
    SPLIT_COMPLEMENTARY,
    TETRADIC,
    TINTS,
    TONES,
} = COLOR_HARMONIES;
const {
    SEMANTIC_COLOR_ACCENT_PRIMARY,
    SEMANTIC_COLOR_ACCENT_SECONDARY,
    SEMANTIC_COLOR_ACCENT_TERTIARY,
    SEMANTIC_COLOR_AFFIRMATIVE,
    SEMANTIC_COLOR_BRAND,
    SEMANTIC_COLOR_CANVAS_ALT_SEED,
    SEMANTIC_COLOR_CANVAS_BRAND,
    SEMANTIC_COLOR_CANVAS_SEED,
    SEMANTIC_COLOR_CAUTIONARY,
    SEMANTIC_COLOR_DESTRUCTIVE,
    SEMANTIC_COLOR_ERROR,
    SEMANTIC_COLOR_INFO,
    SEMANTIC_COLOR_LINK,
    SEMANTIC_COLOR_PRIMARY,
    SEMANTIC_COLOR_SECONDARY,
} = SEMANTIC_COLOR_TOKEN_NAMES;
const harmoniesWithOffset = [
    ANALOGOUS,
    COMPOUND,
    SPLIT_COMPLEMENTARY,
    TETRADIC,
];
const harmoniesWithNumberOfColors = [MONOCHROMATIC, SHADES, TINTS, TONES];

export const convertScreamingSnakeToTitleCase = (str) =>
    (str ?? '')
        .toLowerCase()
        .split('_')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

/**
 * Readable swatch label from a token name, e.g. SEMANTIC_COLOR_BRAND → "Brand".
 * @param {string} [token] - Token name in SCREAMING_SNAKE case
 * @returns {string} Title-cased label
 */
export const getSwatchLabel = (token = '') =>
    convertScreamingSnakeToTitleCase(token.replace('SEMANTIC_COLOR_', ''));

export const initialState = {
    baseColor: '#006fa3',
    harmony: ANALOGOUS,
    numberOfColors: 5,
    offset: 30,
};

export const initialPaletteState = {
    [CORE_COLOR_NEUTRAL_SEED]: undefined,
    [SEMANTIC_COLOR_ACCENT_PRIMARY]: undefined,
    [SEMANTIC_COLOR_ACCENT_SECONDARY]: undefined,
    [SEMANTIC_COLOR_ACCENT_TERTIARY]: undefined,
    [SEMANTIC_COLOR_AFFIRMATIVE]: undefined,
    [SEMANTIC_COLOR_BRAND]: undefined,
    [SEMANTIC_COLOR_CANVAS_BRAND]: undefined,
    [SEMANTIC_COLOR_CANVAS_SEED]: undefined,
    [SEMANTIC_COLOR_CANVAS_ALT_SEED]: undefined,
    [SEMANTIC_COLOR_CAUTIONARY]: undefined,
    [SEMANTIC_COLOR_DESTRUCTIVE]: undefined,
    [SEMANTIC_COLOR_ERROR]: undefined,
    [SEMANTIC_COLOR_INFO]: undefined,
    [SEMANTIC_COLOR_LINK]: undefined,
    [SEMANTIC_COLOR_PRIMARY]: undefined,
    [SEMANTIC_COLOR_SECONDARY]: undefined,
    isCanvasesSameAsNeutral: true,
    isDestructiveSameAsError: true,
    isLinkSameAsPrimary: true,
    isPrimarySameAsBrand: true,
};

export const readableColorHarmoniesText = Object.keys(COLOR_HARMONIES).reduce(
    (acc, HARMONY) => {
        return {
            ...acc,
            [HARMONY]: convertScreamingSnakeToTitleCase(HARMONY),
        };
    },
    {},
);

export const harmonyDropdownOps = Object.keys(COLOR_HARMONIES).map(
    (HARMONY) => ({
        id: HARMONY,
        text: readableColorHarmoniesText[HARMONY],
    }),
);

export const getColorPaletteListData = (colors = []) =>
    colors.map((color) => getColorSwatchData(genColorMetadata(color)));

export const getShouldShowOffset = (harmony) =>
    harmoniesWithOffset.includes(harmony);

/**
 * Largest spread (offset) a harmony can use. Tetradic is two complementary
 * pairs, so at 90° or more its pairs land on the same hues and colors repeat.
 * @param {string} harmony - COLOR_HARMONIES value
 * @returns {number} - Degrees
 */
export const getMaxOffset = (harmony) => (harmony === TETRADIC ? 80 : 150);

export const getShouldShowNumberOfColors = (harmony) =>
    harmoniesWithNumberOfColors.includes(harmony);

/**
 * Every seed the token generator takes, in the order its form lists them.
 * The palette generator can only export once all of these are mapped.
 * @type {string[]}
 */
export const PALETTE_SEED_KEYS = [
    CORE_COLOR_NEUTRAL_SEED,
    SEMANTIC_COLOR_CANVAS_SEED,
    SEMANTIC_COLOR_CANVAS_ALT_SEED,
    SEMANTIC_COLOR_BRAND,
    SEMANTIC_COLOR_PRIMARY,
    SEMANTIC_COLOR_LINK,
    SEMANTIC_COLOR_SECONDARY,
    SEMANTIC_COLOR_ACCENT_PRIMARY,
    SEMANTIC_COLOR_ACCENT_SECONDARY,
    SEMANTIC_COLOR_ACCENT_TERTIARY,
    SEMANTIC_COLOR_CANVAS_BRAND,
    SEMANTIC_COLOR_AFFIRMATIVE,
    SEMANTIC_COLOR_CAUTIONARY,
    SEMANTIC_COLOR_ERROR,
    SEMANTIC_COLOR_DESTRUCTIVE,
    SEMANTIC_COLOR_INFO,
];

/**
 * Identifies an exported palette seeds file, so the token generator's
 * import can tell it apart from other JSON and handle format changes.
 * @type {{type: string, formatVersion: number}}
 */
export const PALETTE_SEEDS_FILE_FORMAT = {
    type: 'bankai-palette-seeds',
    formatVersion: 1,
};

/**
 * Neutral seed options: one neutral per color on screen (the base and each
 * harmony color), so designers can choose which hue their grays lean toward.
 * @param {string[]} colors - hex
 * @returns {string[]} - hex, without duplicates
 */
export const getNeutralSeedOptions = (colors = []) => [
    ...new Set(colors.map((color) => generateNeutralSeed(color))),
];

/**
 * Fills the seeds whose mapping is clear-cut, leaving any already mapped
 * alone: Brand is the base color, the neutral and status seeds are the
 * suggestions for it, and Primary, Link, Destructive and both canvases follow
 * Brand, Primary, Error and Neutral when their "same as" options are on. Secondary, accents and canvas brand
 * stay manual: which harmony color fits those is a design choice.
 * @param {Object} params
 * @param {Object} params.paletteChoices - Palette Choices state, keyed by seed
 * @param {string} params.baseColor - hex
 * @param {string} params.neutralSeed - Suggested neutral seed, hex
 * @param {{affirmative: string, cautionary: string, error: string, info: string}} params.statusColors - Suggested status colors, hex
 * @returns {Object} - Updates for the seeds that were empty
 */
export const getAutoMappedSeeds = ({
    paletteChoices = {},
    baseColor,
    neutralSeed,
    statusColors = {},
}) => {
    const {
        isPrimarySameAsBrand,
        isLinkSameAsPrimary,
        isDestructiveSameAsError,
        isCanvasesSameAsNeutral,
    } = paletteChoices;
    const suggestions = {
        [SEMANTIC_COLOR_BRAND]: baseColor,
        [CORE_COLOR_NEUTRAL_SEED]: neutralSeed,
        [SEMANTIC_COLOR_AFFIRMATIVE]: statusColors.affirmative,
        [SEMANTIC_COLOR_CAUTIONARY]: statusColors.cautionary,
        [SEMANTIC_COLOR_ERROR]: statusColors.error,
        [SEMANTIC_COLOR_INFO]: statusColors.info,
    };
    const updates = Object.keys(suggestions)
        .filter((key) => !paletteChoices[key])
        .reduce((acc, key) => ({ ...acc, [key]: suggestions[key] }), {});
    const brand =
        updates[SEMANTIC_COLOR_BRAND] ?? paletteChoices[SEMANTIC_COLOR_BRAND];
    const error =
        updates[SEMANTIC_COLOR_ERROR] ?? paletteChoices[SEMANTIC_COLOR_ERROR];

    if (isPrimarySameAsBrand && !paletteChoices[SEMANTIC_COLOR_PRIMARY]) {
        updates[SEMANTIC_COLOR_PRIMARY] = brand;
    }

    const primary =
        updates[SEMANTIC_COLOR_PRIMARY] ??
        paletteChoices[SEMANTIC_COLOR_PRIMARY];

    if (isLinkSameAsPrimary && !paletteChoices[SEMANTIC_COLOR_LINK]) {
        updates[SEMANTIC_COLOR_LINK] = primary;
    }

    if (
        isDestructiveSameAsError &&
        !paletteChoices[SEMANTIC_COLOR_DESTRUCTIVE]
    ) {
        updates[SEMANTIC_COLOR_DESTRUCTIVE] = error;
    }

    const neutral =
        updates[CORE_COLOR_NEUTRAL_SEED] ??
        paletteChoices[CORE_COLOR_NEUTRAL_SEED];

    if (isCanvasesSameAsNeutral) {
        [SEMANTIC_COLOR_CANVAS_SEED, SEMANTIC_COLOR_CANVAS_ALT_SEED].forEach(
            (token) => {
                if (!paletteChoices[token]) {
                    updates[token] = neutral;
                }
            },
        );
    }

    return updates;
};

/**
 * @param {Object} paletteChoices - Palette Choices state, keyed by seed
 * @returns {number} - How many seeds still need a color
 */
export const getUnmappedSeedCount = (paletteChoices = {}) =>
    PALETTE_SEED_KEYS.filter((key) => !paletteChoices[key]).length;

/**
 * Builds the palette seeds file. Seeds are the colors the token generator
 * derives tokens from, not tokens themselves, so the file uses the token
 * generator's own seed names rather than a design token format.
 * @param {Object} paletteChoices - Palette Choices state, keyed by seed
 * @returns {{type: string, formatVersion: number, seeds: Object<string, string>}}
 */
export const genPaletteSeedsFile = (paletteChoices = {}) => ({
    ...PALETTE_SEEDS_FILE_FORMAT,
    seeds: PALETTE_SEED_KEYS.reduce(
        (acc, key) => ({ ...acc, [key]: paletteChoices[key] }),
        {},
    ),
});
