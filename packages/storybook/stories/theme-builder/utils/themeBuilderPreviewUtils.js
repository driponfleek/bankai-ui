/* eslint-disable import-x/prefer-default-export */
import cx from 'classnames';
import { getDefaultShape } from './themeBuilderOptionsUtils';

/**
 * Turns a constant like CHUNKY_3D into a class-name segment like chunky-3d.
 * @param {string} value - The constant
 * @returns {string} The class-name segment
 */
const toClsSegment = (value = '') => value.toLowerCase().replaceAll('_', '-');

/**
 * Builds the preview's class names for its mode, style family and shape.
 * Uses the family's default shape when none is given.
 * @param {{ isDarkMode?: boolean, styleFamily: string, shape?: string, contextCls?: string }} props - The preview's props
 * @param {string} baseCls - The preview's base class
 * @returns {string} The class names
 */
export const getThemeBuilderPreviewCls = (props, baseCls) => {
    const { isDarkMode, styleFamily, shape, contextCls } = props;
    const resolvedShape = shape ?? getDefaultShape(styleFamily);

    return cx(
        baseCls,
        `${baseCls}--${isDarkMode ? 'dark' : 'light'}`,
        `${baseCls}--family-${toClsSegment(styleFamily)}`,
        `${baseCls}--shape-${toClsSegment(resolvedShape)}`,
        contextCls,
    );
};
