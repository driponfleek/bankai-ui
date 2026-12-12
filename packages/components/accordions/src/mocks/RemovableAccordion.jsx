import { useState } from 'react';
import Accordion from '../Accordion';
import AccordionHeader from '../AccordionHeader';
import AccordionItem from '../AccordionItem';
import AccordionPanel from '../AccordionPanel';
import AccordionTrigger from '../AccordionTrigger';

const RemovableAccordion = (props) => {
    const { initialIds = [], ...rest } = props;
    const [ids, setIds] = useState(initialIds);

    const removeItem = (itemId) => {
        setIds((current) => current.filter((id) => id !== itemId));
    };

    return (
        <Accordion {...rest}>
            {ids.map((id) => (
                <AccordionItem key={id} id={id}>
                    <AccordionHeader>
                        <AccordionTrigger>{id}</AccordionTrigger>
                        <button type="button" onClick={() => removeItem(id)}>
                            {`Remove ${id}`}
                        </button>
                    </AccordionHeader>
                    <AccordionPanel>{`${id} content`}</AccordionPanel>
                </AccordionItem>
            ))}
        </Accordion>
    );
};

export default RemovableAccordion;
