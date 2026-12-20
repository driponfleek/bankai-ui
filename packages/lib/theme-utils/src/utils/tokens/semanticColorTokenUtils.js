import {
    genColorScale,
    genEvaluatedColorMetadata,
} from '@driponfleek/bankai-lib-color-utils';
import { genFocusTokens } from './focusTokenUtils';
import { genCoreNeutralColors } from '../dataGenUtils';
import { massageConstToDotNotation } from '../dataMassageUtils';
import { clampLightness, getCanvasLightnessBand } from '../helperUtils';
import {
    CANVAS_LIGHTNESS_DEFAULTS,
    SEMANTIC_COLOR_TOKEN_NAMES,
} from '../../const/tokens/semantic/semanticColorsConst';
import { CORE_NEUTRAL_COLOR_TOKEN_NAMES } from '../../const/tokens/core/coreColorsConst';

const { CORE_COLOR_NEUTRAL_20, CORE_COLOR_NEUTRAL_76 } =
    CORE_NEUTRAL_COLOR_TOKEN_NAMES;
const {
    SEMANTIC_COLOR_CANVAS,
    SEMANTIC_COLOR_CANVAS_ALT,
    SEMANTIC_COLOR_ERROR,
    SEMANTIC_COLOR_TEXT_HEADINGS,
    SEMANTIC_COLOR_TEXT,
    SEMANTIC_COLOR_TEXT_ALT,
    SEMANTIC_COLOR_TEXT_ERROR,
    SEMANTIC_COLOR_ACCESSIBLE_BORDER,
    SEMANTIC_COLOR_DECORATIVE_BORDER,
    SEMANTIC_COLOR_FOCUS_HALO_INNER,
    SEMANTIC_COLOR_FOCUS_HALO_OUTER,
    SEMANTIC_COLOR_HOVER_BG,
} = SEMANTIC_COLOR_TOKEN_NAMES;

export const genSemanticTextBorderHoverColorTokens = (params) => {
    const {
        coreColorNeutralSeed,
        semanticColors = {},
        config = {},
        preferredTextColors = {},
    } = params ?? {};
    const { isDarkMode } = config;
    const NEUTRAL_COLORS = genCoreNeutralColors(coreColorNeutralSeed, 2);

    const recommendedTextColor = isDarkMode
        ? preferredTextColors.light
        : preferredTextColors.dark;
    const {
        [massageConstToDotNotation(SEMANTIC_COLOR_CANVAS)]: semanticColorCanvas,
        [massageConstToDotNotation(SEMANTIC_COLOR_CANVAS_ALT)]:
            semanticColorCanvasAlt,
        [massageConstToDotNotation(SEMANTIC_COLOR_ERROR)]: semanticColorError,
    } = semanticColors;
    const neutralColorsArr = genCoreNeutralColors(
        coreColorNeutralSeed,
        2,
        true,
    );
    const evaluatedNeutrals = genEvaluatedColorMetadata(
        {
            baseColor: {
                ...semanticColorCanvasAlt.baseColor,
            },
            variants: neutralColorsArr.filter(
                (neutralColor) =>
                    neutralColor.tokenId.hex !== recommendedTextColor,
            ),
        },
        // Judged against whichever canvas each color has less contrast with
        [semanticColorCanvas.baseColor, semanticColorCanvasAlt.baseColor],
    );
    const {
        recommendedColorForText: recommendedAltTextColor,
        recommendedColorForNonText: recommendedAccessibleBorderColor,
    } = evaluatedNeutrals;

    const result = {
        [massageConstToDotNotation(SEMANTIC_COLOR_TEXT_HEADINGS)]:
            recommendedTextColor,
        [massageConstToDotNotation(SEMANTIC_COLOR_TEXT)]: recommendedTextColor,
        [massageConstToDotNotation(SEMANTIC_COLOR_TEXT_ALT)]:
            recommendedAltTextColor?.hex,
        [massageConstToDotNotation(SEMANTIC_COLOR_TEXT_ERROR)]:
            semanticColorError?.recommendedColorForText?.hex,
        [massageConstToDotNotation(SEMANTIC_COLOR_ACCESSIBLE_BORDER)]:
            recommendedAccessibleBorderColor?.hex,
        [massageConstToDotNotation(SEMANTIC_COLOR_DECORATIVE_BORDER)]:
            isDarkMode
                ? NEUTRAL_COLORS[
                      massageConstToDotNotation(CORE_COLOR_NEUTRAL_20)
                  ]
                : NEUTRAL_COLORS[
                      massageConstToDotNotation(CORE_COLOR_NEUTRAL_76)
                  ],
        [massageConstToDotNotation(SEMANTIC_COLOR_HOVER_BG)]: isDarkMode
            ? NEUTRAL_COLORS[massageConstToDotNotation(CORE_COLOR_NEUTRAL_20)]
            : NEUTRAL_COLORS[massageConstToDotNotation(CORE_COLOR_NEUTRAL_76)],
    };

    return result;
};

/**
 * Canvas and canvas-alt tokens. Each comes from its seed, a tint whose hue
 * and chroma are kept (canvas-alt falls back to the Canvas seed, and both
 * fall back to the neutral seed), placed at a lightness for the mode being
 * generated (by default light 100 and 94, dark 10 and 14, the neutral
 * canvases used before the Canvas seed existed). Chosen lightnesses are kept
 * inside the band, and the band inside the mode's limits, so no setting can
 * push a canvas outside the range every contrast check was verified for.
 * `config.canvasColors` replaces either canvas with an exact hex.
 * @param {Object} params
 * @param {string} params.coreColorNeutralSeed - Neutral seed (hex), used when there's no Canvas seed
 * @param {string} [params.canvasSeed] - Canvas seed (hex); only its hue and chroma are used
 * @param {string} [params.canvasAltSeed] - Canvas-alt seed (hex); defaults to the Canvas seed
 * @param {Object} [params.config]
 * @param {boolean} [params.config.isDarkMode]
 * @param {{canvas?: number, canvasAlt?: number}} [params.config.canvasLightness] - OkLr lightness for this mode
 * @param {{min: number, max: number}} [params.config.canvasLightnessBand] - Allowed lightness for this mode, e.g. a style family's band from CANVAS_LIGHTNESS_BANDS; defaults to the default band
 * @param {{canvas?: string, canvasAlt?: string}} [params.config.canvasColors] - Exact hex colors, used instead of the seed
 * @returns {Object<string, string>}
 */
export const genSemanticCanvasColorsTokens = ({
    coreColorNeutralSeed,
    canvasSeed,
    canvasAltSeed,
    config,
}) => {
    const {
        isDarkMode = false,
        canvasColors = {},
        canvasLightness = {},
        canvasLightnessBand,
    } = config ?? {};
    const mode = isDarkMode ? 'dark' : 'light';
    const band = getCanvasLightnessBand(isDarkMode, canvasLightnessBand);
    const lightness = {
        ...CANVAS_LIGHTNESS_DEFAULTS[mode],
        ...canvasLightness,
    };
    const canvasScale = genColorScale(canvasSeed ?? coreColorNeutralSeed);
    const canvasAltScale = genColorScale(
        canvasAltSeed ?? canvasSeed ?? coreColorNeutralSeed,
    );

    return {
        [massageConstToDotNotation(SEMANTIC_COLOR_CANVAS)]:
            canvasColors.canvas ??
            canvasScale(clampLightness(lightness.canvas, band)),
        [massageConstToDotNotation(SEMANTIC_COLOR_CANVAS_ALT)]:
            canvasColors.canvasAlt ??
            canvasAltScale(clampLightness(lightness.canvasAlt, band)),
    };
};

export const genSemanticFocusColorTokens = (sourceColor) => {
    return genFocusTokens({
        sourceColor,
        FOCUS_INNER_TOKEN: SEMANTIC_COLOR_FOCUS_HALO_INNER,
        FOCUS_OUTER_TOKEN: SEMANTIC_COLOR_FOCUS_HALO_OUTER,
    });
};
