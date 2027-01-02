import { ButtonPrimary } from '@driponfleek/bankai-ui-buttons';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ThemeBuilderSidebarTile from '../tiles/ThemeBuilderSidebarTile';

// Utils
import { getLocale } from '../../../../utils/localeUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

const baseCls = genSBBaseCls('theme-builder-review-and-export-sidebar');
const LOCALE_KEY = `${LOCALE_PREFIX}.reviewAndExport`;

/**
 * Sidebar of the Review & Export step.
 * @returns {React.ReactElement} The sidebar
 */
const ReviewAndExportSidebar = () => (
    <div className={baseCls}>
        <ThemeBuilderSidebarTile
            headingContent={getLocale(`${LOCALE_KEY}.heading`)}
        >
            <Paragraph>{getLocale(`${LOCALE_KEY}.description`)}</Paragraph>
            {/* TODO: Render the accessibility warning here when any token fails its contrast checks */}
            {/* TODO: Export the theme files on click */}
            <ButtonPrimary text={getLocale(`${LOCALE_KEY}.exportThemes`)} />
        </ThemeBuilderSidebarTile>
    </div>
);

export default ReviewAndExportSidebar;
