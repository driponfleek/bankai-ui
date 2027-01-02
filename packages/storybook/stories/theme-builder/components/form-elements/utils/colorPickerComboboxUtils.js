import { fixHexMissingHash } from '@driponfleek/bankai-lib-color-utils';

/**
 * Builds an option's key from its group and hex.
 * @param {{ hex: string, group?: string }} option - A color option
 * @returns {string} The option's key
 */
export const getOptionKey = (option) => `${option?.group ?? ''}-${option?.hex}`;

/**
 * Gets a hex from a combobox value (typed text or a picked option).
 * @param {string|{ hex: string }} value - Value from the combobox
 * @returns {string} The hex, with a # added when it's missing
 */
export const getHexFromValue = (value) =>
    fixHexMissingHash(typeof value === 'string' ? value : value?.hex ?? '');
