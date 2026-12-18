import { getHiddenColorVariants } from '../utils/colorDataUtils';
import { HIDDEN_COLOR_STEP_REASONS } from '../const/colorConst';

describe('getHiddenColorVariants', () => {
    it('should hide step 1 of a gray because it comes out pure black', () => {
        expect(getHiddenColorVariants({ hex: '#808080', step: 1 })).toEqual([
            {
                lightness: 1,
                hex: '#000000',
                reason: HIDDEN_COLOR_STEP_REASONS.PURE_BLACK,
            },
        ]);
    });

    it('should hide nothing for the default neutral seed', () => {
        expect(getHiddenColorVariants({ hex: '#d7dde4', step: 1 })).toEqual([]);
    });
});
