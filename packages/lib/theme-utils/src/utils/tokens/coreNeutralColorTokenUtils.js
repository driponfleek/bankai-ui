import { genCoreNeutralColors } from '../dataGenUtils';
import { massageConstToDotNotation } from '../dataMassageUtils';
import {
    CORE_NEUTRAL_COLOR_TOKEN_DEFAULTS,
    CORE_NEUTRAL_COLOR_TOKEN_NAMES,
} from '../../const/tokens/core/coreColorsConst';

export const genCustomNeutralColors = (coreColorNeutralSeed) => {
    if (!coreColorNeutralSeed) {
        return CORE_NEUTRAL_COLOR_TOKEN_DEFAULTS;
    }

    return genCoreNeutralColors(coreColorNeutralSeed);
};

/**
 * The app's dark and light text colors, from the neutral scale: dark text
 * (neutral 10) for light surfaces, light text (neutral 98) for dark ones.
 * Body text is the dark one in light mode and the light one in dark mode.
 * @param {Object<string, string>} neutralColors - Core neutral colors keyed by token, from genCustomNeutralColors
 * @returns {{dark: string, light: string}} - hex
 */
export const getPreferredTextColors = (neutralColors) => ({
    dark: neutralColors[
        massageConstToDotNotation(
            CORE_NEUTRAL_COLOR_TOKEN_NAMES.CORE_COLOR_NEUTRAL_10,
        )
    ],
    light: neutralColors[
        massageConstToDotNotation(
            CORE_NEUTRAL_COLOR_TOKEN_NAMES.CORE_COLOR_NEUTRAL_98,
        )
    ],
});
