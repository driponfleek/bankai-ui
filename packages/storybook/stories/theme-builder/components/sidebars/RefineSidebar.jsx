import { AccordionCard } from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ThemeBuilderSidebarTile from '../tiles/ThemeBuilderSidebarTile';
import RefineSection from './RefineSection';

// Utils
import { getLocale } from '../../../../utils/localeUtils';

// Constants
import { LOCALE_PREFIX, REFINE_SECTIONS } from '../../const/themeBuilderConst';

// Styles
import './styles/refine-sidebar.scss';

const baseCls = genSBBaseCls('theme-builder-refine-sidebar');
const LOCALE_KEY = `${LOCALE_PREFIX}.refine`;
const sectionIds = REFINE_SECTIONS.map(({ id }) => `refine-${id}`);

/**
 * Sidebar of the Refine step.
 * @returns {React.ReactElement} The sidebar
 */
const RefineSidebar = () => {
    return (
        <div className={baseCls}>
            <ThemeBuilderSidebarTile
                headingContent={getLocale(`${LOCALE_KEY}.heading`)}
            >
                <Paragraph>{getLocale(`${LOCALE_KEY}.description`)}</Paragraph>
            </ThemeBuilderSidebarTile>
            <AccordionCard defaultExpandedIds={sectionIds} isMultiExpand>
                {REFINE_SECTIONS.map((section, index) => (
                    <RefineSection
                        key={section.id}
                        id={sectionIds[index]}
                        section={section}
                    />
                ))}
            </AccordionCard>
        </div>
    );
};

export default RefineSidebar;
