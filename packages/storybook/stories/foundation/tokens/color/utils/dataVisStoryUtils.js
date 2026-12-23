import {
    genBrewerDivergingTokens,
    genBrewerQualitativeTokens,
    genBrewerSequentialTokens,
    genCartoColorDivergingTokens,
    genCartoColorQualitativeTokens,
    genCartoColorSequentialTokens,
} from '@driponfleek/bankai-lib-theme-utils';
import { getLocale } from '../../../../../utils/localeUtils';
import {
    BREWER_PALETTE_IDS,
    CARTO_PALETTE_IDS,
} from '../const/dataVisStoryConst';

export const getFoundationalTokenVals = () => {
    const styles = window.getComputedStyle(document.documentElement);
    const axisColor = styles.getPropertyValue(
        '--bankai-utility-color-data-axis',
    );
    const canvasColor = styles.getPropertyValue(
        '--bankai-utility-color-data-canvas',
    );
    const gridColor = styles.getPropertyValue(
        '--bankai-utility-color-data-grid',
    );

    return {
        axisColor,
        canvasColor,
        gridColor,
    };
};

const groupTokensByPalette = (tokens = {}) =>
    Object.entries(tokens).reduce((acc, [tokenName, color]) => {
        const palette = tokenName.split('.').at(-2);

        return {
            ...acc,
            [palette]: [
                ...(acc[palette] ?? []),
                { mainContent: tokenName, color },
            ],
        };
    }, {});

const genPaletteData = (tokens, paletteIds = [], localeKeyPrefix = '') => {
    const palettes = groupTokensByPalette(tokens);

    return paletteIds.map((id) => ({
        id,
        title: getLocale(`${localeKeyPrefix}.${id}`),
        colors: palettes[id] ?? [],
    }));
};

export const getCartoPaletteData = () => ({
    diverging: genPaletteData(
        genCartoColorDivergingTokens(),
        CARTO_PALETTE_IDS.DIVERGING,
        'stories.foundation.color.dataVis.diverging.carto.palette',
    ),
    qualitative: genPaletteData(
        genCartoColorQualitativeTokens(),
        CARTO_PALETTE_IDS.QUALITATIVE,
        'stories.foundation.color.dataVis.qualitative.carto.palette',
    ),
    sequential: genPaletteData(
        genCartoColorSequentialTokens(),
        CARTO_PALETTE_IDS.SEQUENTIAL,
        'stories.foundation.color.dataVis.sequential.carto.palette',
    ),
});

export const getBrewerPaletteData = () => ({
    diverging: genPaletteData(
        genBrewerDivergingTokens(),
        BREWER_PALETTE_IDS.DIVERGING,
        'stories.foundation.color.dataVis.diverging.brewer.palette',
    ),
    qualitative: genPaletteData(
        genBrewerQualitativeTokens(),
        BREWER_PALETTE_IDS.QUALITATIVE,
        'stories.foundation.color.dataVis.qualitative.brewer.palette',
    ),
    sequential: genPaletteData(
        genBrewerSequentialTokens(),
        BREWER_PALETTE_IDS.SEQUENTIAL,
        'stories.foundation.color.dataVis.sequential.brewer.palette',
    ),
});
