import { getControlVsOptionsA11yEvals } from '@driponfleek/bankai-lib-color-utils';
import {
    getPrioritizedAppTextColor,
    getDecorativeComplimentaryColor,
} from './helperUtils';

/**
 * Picks the ghost button's hover text so it's readable (4.5:1) on the hover
 * background it sits on. Starts from the hover rule's color, which keeps the
 * text moving the expected way on hover; if that isn't readable on the hover
 * background, the readable color closest to it in lightness is used instead.
 * @param {Object} params
 * @param {Object} params.hoverTextColor - The hover rule's pick (color data)
 * @param {Object} params.hoverBgColor - The hover background (color data)
 * @param {Array<Object>} params.options - Colors to choose from (the seed's base and variants)
 * @returns {Object} Color data for the hover text
 */
const getGhostHoverTextColor = ({ hoverTextColor, hoverBgColor, options }) => {
    if (!hoverBgColor?.hex || !hoverTextColor?.hex) {
        return hoverTextColor;
    }

    const candidates = [hoverTextColor, ...options];
    const {
        controlColor: { compatibleTextColors = [] },
    } = getControlVsOptionsA11yEvals([hoverBgColor], candidates);

    if (compatibleTextColors.includes(hoverTextColor.tokenId)) {
        return hoverTextColor;
    }

    const readableColors = candidates.filter((candidate) =>
        compatibleTextColors.includes(candidate.tokenId),
    );

    if (readableColors.length === 0) {
        return hoverTextColor;
    }

    const targetLightness = hoverTextColor.lch?.l ?? 0;

    return readableColors.reduce((closest, candidate) =>
        Math.abs((candidate.lch?.l ?? 0) - targetLightness) <
        Math.abs((closest.lch?.l ?? 0) - targetLightness)
            ? candidate
            : closest,
    );
};

export const genFlatBtnColors = ({ sourceColors, preferredTextColors }) => {
    const { background, text = {} } = sourceColors;
    const { recommendedColor = {} } = background ?? {};
    const { dark: preferredDarkTextColor, light: preferredLightTextColor } =
        preferredTextColors ?? {};
    const bgInteractionColor = getDecorativeComplimentaryColor(background);
    const textInteractionColor = getPrioritizedAppTextColor({
        baseHex: bgInteractionColor?.hex,
        preferredDarkTextColor,
        preferredLightTextColor,
    });

    return {
        textColor: text.hex,
        bgColor: recommendedColor.hex,
        borderColor: 'transparent',
        textInteractionColor,
        bgInteractionColor: bgInteractionColor?.hex,
        borderInteractionColor: 'transparent',
    };
};

export const genGhostBtnColors = ({
    sourceColors,
    canvasColor = {},
    config = {},
}) => {
    const { background } = sourceColors;
    const { baseColor, recommendedColor, variants } = background ?? {};
    const { isDarkMode = false } = config;
    const hoverLightness = isDarkMode ? 20 : 80;
    const { hex: textColor } = recommendedColor;
    const { hex: backgroundColor } = canvasColor;
    const bgInteractionColor = variants.find((variant) =>
        variant.tokenId.includes(hoverLightness),
    );
    const textInteractionColor = getGhostHoverTextColor({
        hoverTextColor: getDecorativeComplimentaryColor(background),
        hoverBgColor: bgInteractionColor,
        options: [...(baseColor ? [baseColor] : []), ...(variants ?? [])],
    });

    return {
        textColor,
        bgColor: backgroundColor,
        borderColor: textColor,
        textInteractionColor: textInteractionColor?.hex,
        bgInteractionColor: bgInteractionColor?.hex,
        borderInteractionColor: textInteractionColor?.hex,
    };
};
