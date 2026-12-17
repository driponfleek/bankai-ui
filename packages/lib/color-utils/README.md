# @driponfleek/bankai-lib-color-utils
Utilities for dealing with color.

## Installing
```
npm i @driponfleek/bankai-lib-color-utils
```

## Usage

### Color Data Utils
```
import {
    genColorSeedData,
    getColorLightness,
    getNewColorByChangingLightness,
    getColorVariantsSeedData,
    getColorCorrelations,
    getPreferredColorAndVariantsCorrelations,
    genColorsData,
    getDistinctColorScaleSteps,
    getHiddenColorVariants,
} from '@driponfleek/bankai-lib-color-utils';
```

Lightness values (`l` from `convertColorToLCH`, and the steps in `genColorScale`) use OkLr: OKLCH lightness with Björn Ottosson's toe correction, so dark shades get usable numbers instead of all landing near 0. Hue and chroma are plain OKLCH. Because of this, `l` isn't a CSS `oklch()` value.

### Color Format Conversion Utils
```
import {
    convertColorToHSL,
    convertColorToHex,
    convertColorToRGB,
} from '@driponfleek/bankai-lib-color-utils';
```

### Evaluation Utils
```
import {
    isValidHexColor,
    fixHexMissingHash,
    getColorContrast,
    getReadableContrastRatio,
    getIsA11yReadable,
    getIsA11yForUI,
    getControlVsOptionsA11yEvals,
} from '@driponfleek/bankai-lib-color-utils';
```

### Recommendation Utils
```
import { getRecommendedColor } from '@driponfleek/bankai-lib-color-utils';
```

## Built With
* [culori](https://culorijs.org) 4.0.2 — color conversion, OKLCH, and WCAG contrast
* [CARTOColors](https://carto.com/carto-colors/) via [cartocolor](https://github.com/CartoDB/cartocolor) 5.0.2 — data visualization palettes (CC BY 4.0)
* [ColorBrewer](https://colorbrewer2.org) — data visualization palettes, included as constants (Apache 2.0)

If you need something beyond what this package provides, install the same versions listed above so your results match.

## License
[MIT](../../../LICENSE)
