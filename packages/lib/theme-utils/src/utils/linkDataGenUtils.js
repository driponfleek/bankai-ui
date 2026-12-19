/* eslint-disable import-x/prefer-default-export */
import {
    getRecommendedColorFromVariants,
    getControlVsOptionsA11yEvals,
    genColorAndVariantsWithMetadata,
} from '@driponfleek/bankai-lib-color-utils';
import { getIdenticalIds } from './dataEvalUtils';

const genLinkDataEasy = (sourceColor = {}, shouldUnderlineLinks = false) => {
    const { recommendedColor = {} } = sourceColor;

    return {
        linkColor: recommendedColor,
        shouldUnderline: shouldUnderlineLinks,
    };
};

/**
 * Picks the link color. With auto-correct on, the color must reach 4.5:1
 * against the background, and also 3:1 against body text unless links are
 * underlined by default. If no variant passes, links fall back to being
 * underlined. With auto-correct off, the source color is used as-is.
 * @param {Object} params
 * @param {Object} params.sourceColor - Color metadata the link is made from (e.g. primary)
 * @param {string} params.textColor - Body text color (hex)
 * @param {Object} [params.config]
 * @param {boolean} [params.config.shouldAutoCorrectColors]
 * @param {boolean} [params.config.shouldUnderlineLinks] - Whether links are underlined by default (they're always underlined on hover)
 * @returns {{linkColor: Object, shouldUnderline: boolean}}
 */
export const genLinkData = (params) => {
    const { sourceColor = {}, textColor, config = {} } = params;
    const { shouldAutoCorrectColors = true, shouldUnderlineLinks = false } =
        config;

    if (!shouldAutoCorrectColors) {
        return genLinkDataEasy(sourceColor, shouldUnderlineLinks);
    }

    const shouldUnderline = shouldUnderlineLinks;
    const textColorData = genColorAndVariantsWithMetadata({ hex: textColor });
    const { recommendedColor = {}, variants } = sourceColor;
    const testOps = [
        recommendedColor,
        ...variants.filter((variant) => variant.hex !== recommendedColor.hex),
    ];
    const { controlColor: evalTextColor = {} } = getControlVsOptionsA11yEvals(
        [textColorData?.baseColor],
        testOps,
    );

    // Color only needs 3:1 contrast ratio against text
    const { compatibleNonTextColors = [] } = evalTextColor;
    // Color needs 4.5:1 contrast ratio against the canvases. The source color
    // was already evaluated against them, so its stored results are reused
    const compatibleTextColors = testOps
        .filter((op) => op.evalsAgainstBGColor?.isA11yReadable)
        .map((op) => op.tokenId);
    // An underline already sets links apart from the text around them, so
    // links underlined by default only need to be readable on the background
    const identicalIds = shouldUnderlineLinks
        ? compatibleTextColors
        : getIdenticalIds(compatibleTextColors, compatibleNonTextColors);

    if (identicalIds.length === 0) {
        return {
            linkColor: recommendedColor,
            shouldUnderline: true,
        };
    }

    const canUseRecommended = identicalIds.includes(recommendedColor.tokenId);

    if (canUseRecommended) {
        return {
            linkColor: recommendedColor,
            shouldUnderline: shouldUnderlineLinks,
        };
    }

    const compatibleColors = identicalIds.map((id) =>
        testOps.find((op) => op.tokenId === id),
    );

    const recommendedLinkColor = getRecommendedColorFromVariants(
        recommendedColor,
        compatibleColors,
    );

    return {
        linkColor: recommendedLinkColor || recommendedColor,
        shouldUnderline,
    };
};
