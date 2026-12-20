import {
    genDesignTokens,
    massageConstToDotNotation,
} from '@driponfleek/bankai-lib-theme-utils';
import { getLocale } from '../../../../utils/localeUtils';
import { FIELD_IDS } from '../const/designTokenGenConst';

const LOCALE_PREFIX = 'stories.everyone.designTokens.designTokenGenerator';
const {
    CORE_COLOR_NEUTRAL_SEED,
    SEMANTIC_COLOR_BRAND,
    SEMANTIC_COLOR_CANVAS_ALT_SEED,
    SEMANTIC_COLOR_CANVAS_SEED,
    SEMANTIC_COLOR_DESTRUCTIVE,
    SEMANTIC_COLOR_ERROR,
    SEMANTIC_COLOR_LINK,
    SEMANTIC_COLOR_PRIMARY,
} = FIELD_IDS;

/**
 * Seeds that follow another seed while their "same as" checkbox is on:
 * the checkbox's state key, the seed it follows, and the seeds that follow.
 * @type {Array<{flag: string, source: string, targets: string[]}>}
 */
const SAME_AS_RULES = [
    {
        flag: 'isPrimarySameAsBrand',
        source: SEMANTIC_COLOR_BRAND,
        targets: [SEMANTIC_COLOR_PRIMARY],
    },
    {
        flag: 'isLinkSameAsPrimary',
        source: SEMANTIC_COLOR_PRIMARY,
        targets: [SEMANTIC_COLOR_LINK],
    },
    {
        flag: 'isDestructiveSameAsError',
        source: SEMANTIC_COLOR_ERROR,
        targets: [SEMANTIC_COLOR_DESTRUCTIVE],
    },
    {
        flag: 'isCanvasesSameAsNeutral',
        source: CORE_COLOR_NEUTRAL_SEED,
        targets: [SEMANTIC_COLOR_CANVAS_SEED, SEMANTIC_COLOR_CANVAS_ALT_SEED],
    },
];

/**
 * Updates for a seed change, including every seed that follows it through
 * "same as" (Link follows Brand when Primary does).
 * @param {Object} fieldValues - Current form state
 * @param {string} fieldId - The seed that changed
 * @param {string} value - Its new color
 * @returns {Object<string, string>}
 */
export const getSeedChangeUpdates = (fieldValues, fieldId, value) => {
    const updates = { [fieldId]: value };
    const changed = [fieldId];

    while (changed.length) {
        const source = changed.shift();

        SAME_AS_RULES.forEach((rule) => {
            if (rule.source === source && fieldValues[rule.flag]) {
                rule.targets.forEach((target) => {
                    updates[target] = value;
                    changed.push(target);
                });
            }
        });
    }

    return updates;
};

/**
 * Updates for turning a checkbox on or off. Turning a "same as" checkbox on
 * also copies its source seed into its followers, and on to anything
 * following them.
 * @param {Object} fieldValues - Current form state
 * @param {string} flag - The checkbox's state key, e.g. isLinkSameAsPrimary or isDarkMode
 * @returns {Object}
 */
export const getCheckboxUpdates = (fieldValues, flag) => {
    const isOn = !fieldValues[flag];
    const rule = SAME_AS_RULES.find((option) => option.flag === flag);

    if (!isOn || !rule) {
        return { [flag]: isOn };
    }

    const sourceValue = fieldValues[rule.source];

    return rule.targets.reduce(
        (updates, target) => ({
            ...updates,
            ...getSeedChangeUpdates(fieldValues, target, sourceValue),
        }),
        { [flag]: isOn },
    );
};

const getColorOnlyTokens = (tokens = {}) => {
    const tokenKeys = Object.keys(tokens);
    const colorTokens = [];

    for (let index = 0; index < tokenKeys.length; index += 1) {
        const data = {};
        const tokenKey = tokenKeys[index];

        if (tokenKey.indexOf('color') > -1) {
            data.token = tokenKey;
            data.color = tokens[tokenKey];
            colorTokens.push(data);
        }
    }

    return colorTokens;
};

/**
 * @param {boolean} isDarkMode
 * @returns {string} - "light" or "dark"
 */
export const getMode = (isDarkMode) => (isDarkMode ? 'dark' : 'light');

/**
 * Dropdown options for the canvas or canvas-alt variant. Each option is
 * shown as a swatch with its hex, and says so in text when pairing it with
 * the other canvas's current variant would force underlined links.
 * @param {Object} params
 * @param {{canvasOptions: Array<Object>, canvasAltOptions: Array<Object>, pairs: Array<Object>}} params.canvasVariants - From genCanvasVariants
 * @param {number} params.otherLightness - The other canvas's chosen lightness
 * @param {boolean} [params.isCanvasAlt] - Options are for canvas-alt
 * @param {boolean} [params.shouldShowNotes] - Note options that force underlined links; only true with auto-correct on, since only then does a choice force it
 * @returns {Array<{id: number, hex: string, text: string, note?: string, isDisabled: boolean}>}
 */
export const getCanvasVariantOps = ({
    canvasVariants = { canvasOptions: [], canvasAltOptions: [], pairs: [] },
    otherLightness,
    isCanvasAlt = false,
    shouldShowNotes = true,
}) => {
    const { canvasOptions, canvasAltOptions, pairs } = canvasVariants;
    const options = isCanvasAlt ? canvasAltOptions : canvasOptions;
    const underlinedNote = getLocale(
        `${LOCALE_PREFIX}.fields.canvasVariantUnderlined`,
    );

    return options.map(({ lightness, hex }) => {
        const pair = pairs.find((option) =>
            isCanvasAlt
                ? option.canvas === otherLightness &&
                  option.canvasAlt === lightness
                : option.canvas === lightness &&
                  option.canvasAlt === otherLightness,
        );
        const note =
            shouldShowNotes && pair && !pair.canLinksBeUnunderlined
                ? underlinedNote
                : undefined;

        return {
            id: lightness,
            hex,
            note,
            text: note ? `${hex}, ${note}` : hex,
            // Canvas and canvas-alt can't be the same surface
            isDisabled: !pair,
        };
    });
};

/**
 * Whether links can stay un-underlined with the chosen canvas variants
 * (assuming auto-correct is on).
 * @param {{pairs: Array<Object>}} canvasVariants - From genCanvasVariants
 * @param {{canvas: number, canvasAlt: number}} [lightness] - Chosen variants
 * @returns {boolean}
 */
export const getCanLinksBeUnunderlined = (canvasVariants, lightness = {}) =>
    !!canvasVariants?.pairs.find(
        (pair) =>
            pair.canvas === lightness.canvas &&
            pair.canvasAlt === lightness.canvasAlt,
    )?.canLinksBeUnunderlined;

export const genTokens = (fieldValues = {}) => {
    const {
        isDarkMode,
        shouldAutoCorrectForA11y,
        isCanvasesSameAsNeutral,
        isPrimarySameAsBrand,
        isLinkSameAsPrimary,
        isDestructiveSameAsError,
        shouldUnderlineLinks,
        canvasLightness,
        SEMANTIC_COLOR_CANVAS_SEED: canvasSeed,
        SEMANTIC_COLOR_CANVAS_ALT_SEED: canvasAltSeed,
        avatarSourceColorToken,
        badgeAffirmativeSourceColorToken,
        badgeCautionarySourceColorToken,
        badgeDangerSourceColorToken,
        badgeInfoSourceColorToken,
        bannerAffirmativeSourceColorToken,
        bannerCautionarySourceColorToken,
        bannerDangerSourceColorToken,
        bannerInfoSourceColorToken,
        buttonPrimarySourceColorToken,
        buttonPrimaryStyle,
        buttonPrimaryDestructiveSourceColorToken,
        buttonPrimaryDestructiveStyle,
        buttonSecondarySourceColorToken,
        buttonSecondaryStyle,
        buttonSecondaryDestructiveSourceColorToken,
        buttonSecondaryDestructiveStyle,
        calloutAffirmativeSourceColorToken,
        calloutCautionarySourceColorToken,
        calloutDangerSourceColorToken,
        calloutInfoSourceColorToken,
        ...fieldVals
    } = fieldValues;
    const presets = {};
    const fieldValKeys = Object.keys(fieldVals);

    for (let index = 0; index < fieldValKeys.length; index += 1) {
        const fieldValKey = fieldValKeys[index];
        const fieldVal = fieldVals[fieldValKey];

        presets[massageConstToDotNotation(fieldValKey)] = fieldVal;
    }

    // "Same as Neutral" passes no canvas seed, so canvases come from the
    // neutral seed
    if (!isCanvasesSameAsNeutral) {
        presets[massageConstToDotNotation('SEMANTIC_COLOR_CANVAS_SEED')] =
            canvasSeed;
        presets[massageConstToDotNotation('SEMANTIC_COLOR_CANVAS_ALT_SEED')] =
            canvasAltSeed;
    }

    const results = getColorOnlyTokens(
        genDesignTokens(presets, {
            isDarkMode,
            shouldAutoCorrectColors: shouldAutoCorrectForA11y,
            canvasLightness: canvasLightness?.[getMode(isDarkMode)],
            shouldUnderlineLinks,
            componentConfigs: {
                avatar: {
                    sourceColorToken: avatarSourceColorToken,
                },
                btnPrimary: {
                    style: buttonPrimaryStyle,
                    sourceColorToken: buttonPrimarySourceColorToken,
                },
                btnPrimaryDestructive: {
                    style: buttonPrimaryDestructiveStyle,
                    sourceColorToken: buttonPrimaryDestructiveSourceColorToken,
                },
                btnSecondary: {
                    style: buttonSecondaryStyle,
                    sourceColorToken: buttonSecondarySourceColorToken,
                },
                btnSecondaryDestructive: {
                    style: buttonSecondaryDestructiveStyle,
                    sourceColorToken:
                        buttonSecondaryDestructiveSourceColorToken,
                },
                badgeAffirmative: {
                    sourceColorToken: badgeAffirmativeSourceColorToken,
                },
                badgeCautionary: {
                    sourceColorToken: badgeCautionarySourceColorToken,
                },
                badgeDanger: {
                    sourceColorToken: badgeDangerSourceColorToken,
                },
                badgeInfo: {
                    sourceColorToken: badgeInfoSourceColorToken,
                },
                bannerAffirmative: {
                    sourceColorToken: bannerAffirmativeSourceColorToken,
                },
                bannerCautionary: {
                    sourceColorToken: bannerCautionarySourceColorToken,
                },
                bannerDanger: {
                    sourceColorToken: bannerDangerSourceColorToken,
                },
                bannerInfo: {
                    sourceColorToken: bannerInfoSourceColorToken,
                },
                calloutAffirmative: {
                    sourceColorToken: calloutAffirmativeSourceColorToken,
                },
                calloutCautionary: {
                    sourceColorToken: calloutCautionarySourceColorToken,
                },
                calloutDanger: {
                    sourceColorToken: calloutDangerSourceColorToken,
                },
                calloutInfo: {
                    sourceColorToken: calloutInfoSourceColorToken,
                },
            },
        }),
    );

    const resultKeys = Object.keys(results);

    for (let index = 0; index < resultKeys.length; index += 1) {
        const fieldValKey = resultKeys[index];
        const fieldVal = results[fieldValKey];

        if (
            fieldVal?.color?.includes(',') &&
            !fieldVal?.color?.includes('rgb')
        ) {
            fieldVal.color = `rgb(${fieldVal.color})`;
        }

        results[fieldValKey] = fieldVal;
    }

    return results;
};

// TODO: Docs
export const getTokensByCategory = (tokensData) => {
    // TODO: Move this to another file?
    const categorizedTokensData = {
        accordionTokens: [],
        avatarTokens: [],
        badgeTokens: [],
        badgeAffirmativeTokens: [],
        badgeCautionaryTokens: [],
        badgeDangerTokens: [],
        badgeInfoTokens: [],
        bannerTokens: [],
        bannerAffirmativeTokens: [],
        bannerCautionaryTokens: [],
        bannerDangerTokens: [],
        bannerInfoTokens: [],
        btnPrimaryTokens: [],
        btnPrimaryDestructiveTokens: [],
        btnSecondaryTokens: [],
        btnSecondaryDestructiveTokens: [],
        calloutAffirmativeTokens: [],
        calloutCautionaryTokens: [],
        calloutDangerTokens: [],
        calloutInfoTokens: [],
        dndDropzoneTokens: [],
        formMenuTokens: [],
        formToggleTokens: [],
        formToggleSwitchTokens: [],
        formTokens: [],
        linkTokens: [],
        loadingTokens: [],
        modalTokens: [],
        remainingTokens: [],
        semanticTokens: [],
        tabsTokens: [],
        toasterAffirmativeTokens: [],
        toasterCautionaryTokens: [],
        toasterErrorTokens: [],
        toasterInfoTokens: [],
        tooltipTokens: [],
    };

    for (let index = 0; index < tokensData.length; index += 1) {
        const tokenData = tokensData[index] ?? {};
        const { token = '' } = tokenData;

        switch (true) {
            case token.startsWith('accordion'):
                categorizedTokensData.accordionTokens.push(tokenData);
                break;
            case token.startsWith('avatar'):
                categorizedTokensData.avatarTokens.push(tokenData);
                break;
            case token.startsWith('badge.affirmative'):
                categorizedTokensData.badgeAffirmativeTokens.push(tokenData);
                break;
            case token.startsWith('badge.cautionary'):
                categorizedTokensData.badgeCautionaryTokens.push(tokenData);
                break;
            case token.startsWith('badge.danger'):
                categorizedTokensData.badgeDangerTokens.push(tokenData);
                break;
            case token.startsWith('badge.info'):
                categorizedTokensData.badgeInfoTokens.push(tokenData);
                break;
            case token.startsWith('badge'):
                categorizedTokensData.badgeTokens.push(tokenData);
                break;
            case token.startsWith('banner.affirmative'):
                categorizedTokensData.bannerAffirmativeTokens.push(tokenData);
                break;
            case token.startsWith('banner.cautionary'):
                categorizedTokensData.bannerCautionaryTokens.push(tokenData);
                break;
            case token.startsWith('banner.danger'):
                categorizedTokensData.bannerDangerTokens.push(tokenData);
                break;
            case token.startsWith('banner.info'):
                categorizedTokensData.bannerInfoTokens.push(tokenData);
                break;
            case token.startsWith('banner'):
                categorizedTokensData.bannerTokens.push(tokenData);
                break;
            case token.startsWith('button.primary.destructive') ||
                token.startsWith('button.split.primary.destructive'):
                categorizedTokensData.btnPrimaryDestructiveTokens.push(
                    tokenData,
                );
                break;
            case token.startsWith('button.primary') ||
                token.startsWith('button.split.primary'):
                categorizedTokensData.btnPrimaryTokens.push(tokenData);
                break;
            case token.startsWith('button.secondary.destructive') ||
                token.startsWith('button.split.secondary.destructive'):
                categorizedTokensData.btnSecondaryDestructiveTokens.push(
                    tokenData,
                );
                break;
            case token.startsWith('button.secondary') ||
                token.startsWith('button.split.secondary'):
                categorizedTokensData.btnSecondaryTokens.push(tokenData);
                break;
            case token.startsWith('callout.affirmative'):
                categorizedTokensData.calloutAffirmativeTokens.push(tokenData);
                break;
            case token.startsWith('callout.cautionary'):
                categorizedTokensData.calloutCautionaryTokens.push(tokenData);
                break;
            case token.startsWith('callout.danger'):
                categorizedTokensData.calloutDangerTokens.push(tokenData);
                break;
            case token.startsWith('callout.info'):
                categorizedTokensData.calloutInfoTokens.push(tokenData);
                break;
            case token.startsWith('dnd.'):
                categorizedTokensData.dndDropzoneTokens.push(tokenData);
                break;
            case token.startsWith('form.check'):
                categorizedTokensData.formToggleTokens.push(tokenData);
                break;
            case token.startsWith('form.menu'):
                categorizedTokensData.formMenuTokens.push(tokenData);
                break;
            case token.startsWith('form.toggle'):
                categorizedTokensData.formToggleSwitchTokens.push(tokenData);
                break;
            case token.startsWith('form'):
                categorizedTokensData.formTokens.push(tokenData);
                break;
            case token.startsWith('link'):
                categorizedTokensData.linkTokens.push(tokenData);
                break;
            case token.startsWith('loading'):
                categorizedTokensData.loadingTokens.push(tokenData);
                break;
            case token.startsWith('modal'):
                categorizedTokensData.modalTokens.push(tokenData);
                break;
            case token.startsWith('tabs'):
                categorizedTokensData.tabsTokens.push(tokenData);
                break;
            case token.startsWith('toaster.affirmative'):
                categorizedTokensData.toasterAffirmativeTokens.push(tokenData);
                break;
            case token.startsWith('toaster.cautionary'):
                categorizedTokensData.toasterCautionaryTokens.push(tokenData);
                break;
            case token.startsWith('toaster.error'):
                categorizedTokensData.toasterErrorTokens.push(tokenData);
                break;
            case token.startsWith('toaster.info'):
                categorizedTokensData.toasterInfoTokens.push(tokenData);
                break;
            case token.startsWith('tooltip'):
                categorizedTokensData.tooltipTokens.push(tokenData);
                break;
            case token.startsWith('semantic'):
                categorizedTokensData.semanticTokens.push(tokenData);
                break;

            default:
                categorizedTokensData.remainingTokens.push(tokenData);
                break;
        }
    }

    return categorizedTokensData;
};

export const getBtnTokensByState = (tokensData = []) => {
    const categorizedTokensData = {
        activeTokens: [],
        focusTokens: [],
        hoverTokens: [],
        restingTokens: [],
    };

    for (let i = 0; i < tokensData.length; i += 1) {
        const tokenData = tokensData[i] ?? {};
        const { token = '' } = tokenData;

        switch (true) {
            case token.includes('.active.'):
                categorizedTokensData.activeTokens.push(tokenData);
                break;
            case token.includes('.focus.'):
                categorizedTokensData.focusTokens.push(tokenData);
                break;
            case token.includes('.hover.'):
                categorizedTokensData.hoverTokens.push(tokenData);
                break;
            default:
                categorizedTokensData.restingTokens.push(tokenData);
                break;
        }
    }

    return categorizedTokensData;
};

export const getCompTheme = (tokensData = []) => {
    const theme = {};

    for (let i = 0; i < tokensData.length; i += 1) {
        const tokenData = tokensData[i] ?? {};
        const { token = '', color = '' } = tokenData;

        theme[token] = color;
    }

    return theme;
};
