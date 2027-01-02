import { AccordionCard } from '@driponfleek/bankai-ui-accordions';
import ThemeSettings from './ThemeSettings';
import FindColors from './FindColors';
import Seeds from './Seeds';

const SetupSidebar = () => {
    return (
        <AccordionCard
            defaultExpandedIds={['theme-settings', 'find-colors', 'seeds']}
            isMultiExpand
        >
            <ThemeSettings id="theme-settings" />
            <FindColors id="find-colors" />
            <Seeds id="seeds" />
        </AccordionCard>
    );
};

export default SetupSidebar;
