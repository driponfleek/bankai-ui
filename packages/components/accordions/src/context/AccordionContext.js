import { createContext } from 'react';

const AccordionContext = createContext({
    expandedIds: [],
    hasHeadings: true,
    headingLvl: 3,
    lockedId: undefined,
    prefix: 'bankai-accordion',
    renderTriggerIcon: undefined,
    onItemFocusChange: () => Promise.resolve(),
    registerTrigger: () => Promise.resolve(),
    toggle: () => Promise.resolve(),
});

export default AccordionContext;
