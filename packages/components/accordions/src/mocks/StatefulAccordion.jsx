import Accordion from '../Accordion';
import AccordionItem from '../AccordionItem';
import AccordionPanel from '../AccordionPanel';
import AccordionTrigger from '../AccordionTrigger';
import useAccordionState from '../useAccordionState';

const StatefulAccordion = (props) => {
    const { ids = [], ...options } = props;
    const accordion = useAccordionState(options);
    const handleExpandAll = () => {
        accordion.expandAll();
    };
    const handleCollapseAll = () => {
        accordion.collapseAll();
    };

    return (
        <>
            <button type="button" onClick={handleExpandAll}>
                Expand all
            </button>
            <button type="button" onClick={handleCollapseAll}>
                Collapse all
            </button>
            <output>{accordion.expandedIds.join(',')}</output>
            <Accordion {...accordion.props}>
                {ids.map((id) => (
                    <AccordionItem key={id} id={id}>
                        <AccordionTrigger>{id}</AccordionTrigger>
                        <AccordionPanel>{`${id} content`}</AccordionPanel>
                    </AccordionItem>
                ))}
            </Accordion>
        </>
    );
};

export default StatefulAccordion;
