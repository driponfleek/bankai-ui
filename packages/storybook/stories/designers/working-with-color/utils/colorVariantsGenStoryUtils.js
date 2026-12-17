import {
    genColorVariantsWithMetadata,
    getHiddenColorVariants,
    getSanitizedHex,
    HIDDEN_COLOR_STEP_REASONS,
} from '@driponfleek/bankai-lib-color-utils';
import { getLocale } from '../../../../utils/localeUtils';

const LOCALE_PREFIX =
    'stories.designers.workingWithColor.colorVariantsGenerator.hiddenVariants';

/**
 * Locale keys for the short reason shown next to each hidden variant.
 * @type {Object<string, string>}
 */
const HIDDEN_REASON_LOCALE_KEYS = {
    [HIDDEN_COLOR_STEP_REASONS.PURE_BLACK]: `${LOCALE_PREFIX}.reason.pureBlack`,
    [HIDDEN_COLOR_STEP_REASONS.PURE_WHITE]: `${LOCALE_PREFIX}.reason.pureWhite`,
    [HIDDEN_COLOR_STEP_REASONS.DUPLICATE]: `${LOCALE_PREFIX}.reason.sameAs`,
    [HIDDEN_COLOR_STEP_REASONS.INACCURATE_LIGHTNESS]: `${LOCALE_PREFIX}.reason.inaccurateLightness`,
};

export const getColorSwatchData = (colorMetadata) => {
    const { hex, lch, isDark, tokenId } = colorMetadata ?? {};
    const { l: lightness } = lch ?? {};

    return {
        color: hex,
        id: `${Math.round(lightness)}`,
        isDark,
        lightness,
        mainContent: tokenId?.replace('.', ' '),
        metaList: [hex],
    };
};

export const getColorVariants = (hex, step = 5) => {
    const sanitizedHex = getSanitizedHex(hex);

    return genColorVariantsWithMetadata({
        hex: sanitizedHex,
        step,
        tokenId: 'Variant',
    }).map((variant) => getColorSwatchData(variant));
};

/**
 * Lists the variants the generator hid for a color, with a short reason for
 * each, e.g. "1 (pure black) · 5 (same as 4)". Swatches that are hidden for
 * being identical can't be told apart by eye, so naming them is the only way
 * to know which ones are missing and why.
 * @param {string} hex - Seed color
 * @param {number} [step] - Lightness increment between variants
 * @returns {string} - Empty when nothing was hidden
 */
export const getHiddenVariantsSummary = (hex, step = 5) =>
    getHiddenColorVariants({ hex: getSanitizedHex(hex), step })
        .map(({ lightness, reason, sameAs }) => {
            const reasonText = getLocale(HIDDEN_REASON_LOCALE_KEYS[reason]);

            return reason === HIDDEN_COLOR_STEP_REASONS.DUPLICATE
                ? `${lightness} (${reasonText} ${sameAs})`
                : `${lightness} (${reasonText})`;
        })
        .join(' · ');
