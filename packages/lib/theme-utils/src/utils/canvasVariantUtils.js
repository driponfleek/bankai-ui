/* eslint-disable import-x/prefer-default-export */
import {
    genColorMetadata,
    genColorScale,
} from '@driponfleek/bankai-lib-color-utils';
import { getEvaluateForTextComplianceDefaults } from './configUtils';
import { genLinkData } from './linkDataGenUtils';
import { massageConstToDotNotation } from './dataMassageUtils';
import { getCanvasLightnessBand } from './helperUtils';
import { genEvaluatedSemanticColor } from './semanticColorDataGenUtils';
import {
    genCustomNeutralColors,
    getPreferredTextColors,
} from './tokens/coreNeutralColorTokenUtils';
import { SEMANTIC_COLOR_TOKEN_NAMES } from '../const/tokens/semantic/semanticColorsConst';

const linkToken = massageConstToDotNotation(
    SEMANTIC_COLOR_TOKEN_NAMES.SEMANTIC_COLOR_LINK,
);

/**
 * Lightness steps from the bottom to the top of a band.
 * @param {{min: number, max: number}} band
 * @param {number} step
 * @returns {number[]}
 */
const getBandLightnesses = ({ min, max }, step) => {
    const lightnesses = [];

    for (let lightness = min; lightness <= max; lightness += step) {
        lightnesses.push(lightness);
    }

    if (lightnesses[lightnesses.length - 1] !== max) {
        lightnesses.push(max);
    }

    return lightnesses;
};

/**
 * Canvas and canvas-alt options for one mode, for refining the canvases in
 * the theme builder. Every option is a canvas seed's tint at a lightness
 * inside the band, so every contrast check passes for all of them. Each
 * canvas and canvas-alt pair says whether links can stay un-underlined
 * there, using the engine's own link selection, so the answer matches what
 * genDesignTokens will do: links need 4.5:1 against both canvases and 3:1
 * against body text. This assumes auto-correct is on; with it off, the link
 * seed is used as-is and failures are reported instead.
 * @param {Object} params
 * @param {string} params.neutralSeed - Neutral seed (hex); sets the body text color
 * @param {string} [params.canvasSeed] - Canvas seed (hex); defaults to the neutral seed
 * @param {string} [params.canvasAltSeed] - Canvas-alt seed (hex); defaults to the Canvas seed
 * @param {string} params.linkSeed - Link seed (hex)
 * @param {boolean} [params.isDarkMode]
 * @param {{min: number, max: number}} [params.band] - A style family's band; defaults to the default band
 * @param {number} [params.step] - Lightness between options
 * @param {number} [params.variantsStep] - Lightness step between the link seed's variants, as in genDesignTokens
 * @returns {{canvasOptions: Array<{lightness: number, hex: string}>, canvasAltOptions: Array<{lightness: number, hex: string}>, pairs: Array<{canvas: number, canvasAlt: number, canLinksBeUnunderlined: boolean}>}}
 */
export const genCanvasVariants = ({
    neutralSeed,
    canvasSeed,
    canvasAltSeed,
    linkSeed,
    isDarkMode = false,
    band,
    step = 2,
    variantsStep = 2,
}) => {
    const canvasScale = genColorScale(canvasSeed ?? neutralSeed);
    const canvasAltScale = genColorScale(
        canvasAltSeed ?? canvasSeed ?? neutralSeed,
    );
    const textColors = getPreferredTextColors(
        genCustomNeutralColors(neutralSeed),
    );
    const textColor = isDarkMode ? textColors.light : textColors.dark;
    const lightnesses = getBandLightnesses(
        getCanvasLightnessBand(isDarkMode, band),
        step,
    );
    const canvasOptions = lightnesses.map((lightness) => ({
        lightness,
        hex: canvasScale(lightness),
    }));
    const canvasAltOptions = lightnesses.map((lightness) => ({
        lightness,
        hex: canvasAltScale(lightness),
    }));
    const canvasMetadata = canvasOptions.map(({ hex }) =>
        genColorMetadata(hex),
    );
    const canvasAltMetadata = canvasAltOptions.map(({ hex }) =>
        genColorMetadata(hex),
    );
    const pairs = [];

    for (let index = 0; index < canvasOptions.length; index += 1) {
        const canvas = canvasOptions[index];

        for (
            let altIndex = 0;
            altIndex < canvasAltOptions.length;
            altIndex += 1
        ) {
            const canvasAlt = canvasAltOptions[altIndex];

            // Canvas and canvas-alt have to be two different surfaces
            if (canvasAlt.hex !== canvas.hex) {
                const sourceColor = genEvaluatedSemanticColor({
                    hex: linkSeed,
                    colorToken: linkToken,
                    canvasBackgrounds: [
                        canvasMetadata[index],
                        canvasAltMetadata[altIndex],
                    ],
                    shouldEvalForText:
                        getEvaluateForTextComplianceDefaults()[linkToken],
                    shouldAutoCorrectColors: true,
                    variantsStep,
                });
                const { shouldUnderline } = genLinkData({
                    sourceColor,
                    textColor,
                    config: { shouldUnderlineLinks: false },
                });

                pairs.push({
                    canvas: canvas.lightness,
                    canvasAlt: canvasAlt.lightness,
                    canLinksBeUnunderlined: !shouldUnderline,
                });
            }
        }
    }

    return { canvasOptions, canvasAltOptions, pairs };
};
