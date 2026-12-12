import { createContext } from 'react';

const AccordionItemContext = createContext({
    hasStandaloneIcon: false,
    id: undefined,
    isExpanded: false,
    isLocked: false,
    panelDomId: undefined,
    registerIcon: () => () => Promise.resolve(),
    triggerDomId: undefined,
});

export default AccordionItemContext;
