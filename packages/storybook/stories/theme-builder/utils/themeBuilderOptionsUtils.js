import { COLOR_HARMONIES } from '@driponfleek/bankai-lib-color-utils';
import { getLocale } from '../../../utils/localeUtils';
import {
    BRAND_TYPE_SEED_KEYS,
    CUT_SHAPES,
    DEFAULT_SHAPE_BY_FAMILY,
    LOCALE_PREFIX,
    RADIUS_SHAPES,
    STYLE_FAMILIES,
} from '../const/themeBuilderConst';

/**
 * Builds dropdown options from constants, labelled from the locale file.
 * @param {Object<string, string>} values - Constants to list
 * @param {string} localeKey - Locale key the labels live under
 * @returns {Array<{ id: string, text: string }>} Dropdown options
 */
const genOptions = (values, localeKey) =>
    Object.values(values).map((value) => ({
        id: value,
        text: getLocale(`${LOCALE_PREFIX}.${localeKey}.${value}`),
    }));

/**
 * Gets the harmony dropdown's options.
 * @returns {Array<{ id: string, text: string }>} One option per harmony
 */
export const getHarmonyOptions = () => genOptions(COLOR_HARMONIES, 'harmonies');

/**
 * Gets the style family dropdown's options.
 * @returns {Array<{ id: string, text: string }>} One option per family
 */
export const getStyleFamilyOptions = () =>
    genOptions(STYLE_FAMILIES, 'styleFamilies');

/**
 * Gets the shape dropdown's options for a style family.
 * @param {string} styleFamily - The theme's style family
 * @returns {Array<{ id: string, text: string }>} The family's shapes
 */
export const getShapeOptions = (styleFamily) =>
    styleFamily === STYLE_FAMILIES.CYBERPUNK
        ? genOptions(CUT_SHAPES, 'shapes')
        : genOptions(RADIUS_SHAPES, 'shapes');

/**
 * Gets a style family's default shape.
 * @param {string} styleFamily - The theme's style family
 * @returns {string} The default shape
 */
export const getDefaultShape = (styleFamily) =>
    DEFAULT_SHAPE_BY_FAMILY[styleFamily] ?? RADIUS_SHAPES.MEDIUM;

/**
 * Gets the seed dropdown's options in Refine.
 * @returns {Array<{ id: string, text: string }>} One option per brand-type seed
 */
export const getBrandSeedOptions = () =>
    BRAND_TYPE_SEED_KEYS.map((key) => ({
        id: key,
        text: getLocale(`${LOCALE_PREFIX}.seeds.labels.${key}`),
    }));
