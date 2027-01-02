import { useMemo } from 'react';
import { genHarmonyColors } from '@driponfleek/bankai-lib-color-utils';
import {
    generateNeutralSeed,
    generateStatusPalette,
} from '@driponfleek/bankai-lib-theme-utils';
import useThemeBuilder from './useThemeBuilder';
import { getLimitedSpread } from '../utils/findColorsUtils';

/**
 * Generates Find Colors' palette from the builder's palette inputs.
 * @returns {{ harmonyColors: string[], statusColors: Object<string, string>, neutralColor: string, spread: number }} Generated colors, before adjustments, and the spread used
 */
const useFindColorsPalette = () => {
    const { state } = useThemeBuilder();
    const { baseColor, harmony, offset, numberOfColors } = state.palette;
    const spread = getLimitedSpread(offset, harmony);
    const harmonyColors = useMemo(
        () =>
            genHarmonyColors(harmony, {
                baseHex: baseColor,
                numberOfColors,
                offset: spread,
            }),
        [harmony, baseColor, numberOfColors, spread],
    );
    const statusColors = useMemo(
        () => generateStatusPalette(baseColor),
        [baseColor],
    );
    const neutralColor = useMemo(
        () => generateNeutralSeed(baseColor),
        [baseColor],
    );

    return { harmonyColors, statusColors, neutralColor, spread };
};

export default useFindColorsPalette;
