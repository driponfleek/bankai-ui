import { genEvaluatedColorMetadata } from '@driponfleek/bankai-lib-color-utils';
import { genFocusTokens } from './focusTokenUtils';
import { genCoreNeutralColors } from '../dataGenUtils';
import { massageConstToDotNotation } from '../dataMassageUtils';
import { SEMANTIC_COLOR_TOKEN_NAMES } from '../../const/tokens/semantic/semanticColorsConst';
import { CORE_NEUTRAL_COLOR_TOKEN_NAMES } from '../../const/tokens/core/coreColorsConst';

const {
    CORE_COLOR_NEUTRAL_10,
    CORE_COLOR_NEUTRAL_14,
    CORE_COLOR_NEUTRAL_20,
    CORE_COLOR_NEUTRAL_76,
    CORE_COLOR_NEUTRAL_94,
    CORE_COLOR_NEUTRAL_100,
} = CORE_NEUTRAL_COLOR_TOKEN_NAMES;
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
 * Canvas and canvas-alt tokens. By default they come from the neutral scale
 * (light: 100 and 94, dark: 10 and 14); `config.canvasColors` replaces
 * either one, for the mode being generated.
 * @param {Object} params
 * @param {string} params.coreColorNeutralSeed - Neutral seed (hex)
 * @param {Object} [params.config]
 * @param {boolean} [params.config.isDarkMode]
 * @param {{canvas?: string, canvasAlt?: string}} [params.config.canvasColors] - Hex colors to use instead of the neutral defaults
 * @returns {Object<string, string>}
 */
export const genSemanticCanvasColorsTokens = ({
    coreColorNeutralSeed: NEUTRAL_SEED,
    config,
}) => {
    const { isDarkMode = false, canvasColors = {} } = config ?? {};
    const NEUTRAL_COLORS = genCoreNeutralColors(NEUTRAL_SEED, 1);
    const defaultCanvas = isDarkMode
        ? NEUTRAL_COLORS[massageConstToDotNotation(CORE_COLOR_NEUTRAL_10)]
        : NEUTRAL_COLORS[massageConstToDotNotation(CORE_COLOR_NEUTRAL_100)];
    const defaultCanvasAlt = isDarkMode
        ? NEUTRAL_COLORS[massageConstToDotNotation(CORE_COLOR_NEUTRAL_14)]
        : NEUTRAL_COLORS[massageConstToDotNotation(CORE_COLOR_NEUTRAL_94)];

    return {
        [massageConstToDotNotation(SEMANTIC_COLOR_CANVAS)]:
            canvasColors.canvas ?? defaultCanvas,
        [massageConstToDotNotation(SEMANTIC_COLOR_CANVAS_ALT)]:
            canvasColors.canvasAlt ?? defaultCanvasAlt,
    };
};

export const genSemanticFocusColorTokens = (sourceColor) => {
    return genFocusTokens({
        sourceColor,
        FOCUS_INNER_TOKEN: SEMANTIC_COLOR_FOCUS_HALO_INNER,
        FOCUS_OUTER_TOKEN: SEMANTIC_COLOR_FOCUS_HALO_OUTER,
    });
};
