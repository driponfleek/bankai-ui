import { getThemeBuilderPreviewCls } from '../themeBuilderPreviewUtils';

const baseCls = 'bankai-sb-theme-builder-preview';

describe('getThemeBuilderPreviewCls', () => {
    it('should add the mode, family and shape classes', () => {
        expect(
            getThemeBuilderPreviewCls(
                {
                    isDarkMode: true,
                    styleFamily: 'CHUNKY_3D',
                    shape: 'FULL',
                    contextCls: 'extra',
                },
                baseCls,
            ),
        ).toBe(
            `${baseCls} ${baseCls}--dark ${baseCls}--family-chunky-3d ${baseCls}--shape-full extra`,
        );
    });

    it('should use light mode and the family default shape when left out', () => {
        expect(
            getThemeBuilderPreviewCls({ styleFamily: 'BEVEL' }, baseCls),
        ).toBe(
            `${baseCls} ${baseCls}--light ${baseCls}--family-bevel ${baseCls}--shape-none`,
        );
    });
});
