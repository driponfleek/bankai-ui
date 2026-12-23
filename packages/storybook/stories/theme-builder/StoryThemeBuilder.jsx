import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import StoryLayout from '../../sb-components/layout/StoryLayout';
import { getLocale } from '../../utils/localeUtils';

// Styles
import './styles/story-theme-builder.scss';

/**
 * Theme Builder page. It uses the full width of the screen because the
 * builder's controls and previews sit side by side.
 * @returns {React.ReactElement} The Theme Builder page
 */
const StoryThemeBuilder = () => {
    const baseCls = genSBBaseCls('theme-builder');

    return (
        <StoryLayout
            contextCls={baseCls}
            title={getLocale('titles.themeBuilder')}
            isFullWidth
        />
    );
};

export default StoryThemeBuilder;
