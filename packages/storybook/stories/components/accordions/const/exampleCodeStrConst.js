const ITEMS_CODE = `{items.map(({ id, title, content }) => (
        <AccordionItem key={id} id={id}>
            <AccordionTrigger>{title}</AccordionTrigger>
            <AccordionPanel>
                <Paragraph>{content}</Paragraph>
            </AccordionPanel>
        </AccordionItem>
    ))}`;

const IMPORTS = (variant) => `import {
    ${variant},
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';`;

export const CODE_STR_VARIANTS = `import {
    AccordionCard,
    AccordionItem,
    AccordionLink,
    AccordionPanel,
    AccordionTree,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

<AccordionCard headingLvl={4}>
    ${ITEMS_CODE}
</AccordionCard>

<AccordionTree headingLvl={4}>
    ${ITEMS_CODE}
</AccordionTree>

<AccordionLink>
    <AccordionItem id="details">
        <AccordionTrigger expandedLabel="Hide details">
            Show details
        </AccordionTrigger>
        <AccordionPanel>
            <Paragraph>{details}</Paragraph>
        </AccordionPanel>
    </AccordionItem>
</AccordionLink>`;

export const CODE_STR_TREE_ICONS = `import { BankaiPlus, BankaiX } from '@driponfleek/bankai-ui-icons';
${IMPORTS('AccordionTree')}

// The second argument carries the item's state
const renderPlusIcon = (iconProps, { isExpanded }) =>
    isExpanded ? BankaiX(iconProps) : BankaiPlus(iconProps);

<AccordionTree headingLvl={4} renderTriggerIcon={renderPlusIcon}>
    ${ITEMS_CODE}
</AccordionTree>`;

export const CODE_STR_MULTI_EXPAND = `${IMPORTS('AccordionCard')}

<AccordionCard
    headingLvl={4}
    isMultiExpand
    defaultExpandedIds={['members', 'roles']}
>
    ${ITEMS_CODE}
</AccordionCard>`;

export const CODE_STR_KEEP_ONE = `${IMPORTS('AccordionCard')}

// One at a time, and one always open
<AccordionCard headingLvl={4} shouldKeepOneExpanded>
    ${ITEMS_CODE}
</AccordionCard>

// Any number open, but never none
<AccordionCard headingLvl={4} isMultiExpand shouldKeepOneExpanded>
    ${ITEMS_CODE}
</AccordionCard>`;

export const CODE_STR_EXPAND_ALL = `import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import {
    AccordionCard,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
    useAccordionState,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

const accordion = useAccordionState({ isMultiExpand: true });
const handleExpandAll = () => {
    accordion.expandAll();
};
const handleCollapseAll = () => {
    accordion.collapseAll();
};

<ButtonSecondary
    text="Expand all"
    isDisabled={!accordion.canExpandAll}
    onClick={handleExpandAll}
/>
<ButtonSecondary
    text="Collapse all"
    isDisabled={!accordion.canCollapseAll}
    onClick={handleCollapseAll}
/>
<AccordionCard headingLvl={4} {...accordion.props}>
    ${ITEMS_CODE}
</AccordionCard>`;

export const CODE_STR_HEADER_ACTIONS = `import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import {
    AccordionCard,
    AccordionHeader,
    AccordionIcon,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

const handleEdit = ({ data }) => {
    editItem(data.id);
};

// Actions after the icon
<AccordionCard headingLvl={4}>
    {items.map(({ id, title, content }) => (
        <AccordionItem key={id} id={id}>
            <AccordionHeader>
                <AccordionTrigger>{title}</AccordionTrigger>
                <ButtonSecondary
                    text="Edit"
                    aria-label={\`Edit \${title}\`}
                    data={{ id }}
                    onClick={handleEdit}
                />
            </AccordionHeader>
            <AccordionPanel>
                <Paragraph>{content}</Paragraph>
            </AccordionPanel>
        </AccordionItem>
    ))}
</AccordionCard>

// Actions before the icon: AccordionIcon takes the icon out of the trigger
<AccordionCard headingLvl={4}>
    {items.map(({ id, title, content }) => (
        <AccordionItem key={id} id={id}>
            <AccordionHeader>
                <AccordionTrigger>{title}</AccordionTrigger>
                <ButtonSecondary
                    text="Edit"
                    aria-label={\`Edit \${title}\`}
                    data={{ id }}
                    onClick={handleEdit}
                />
                <AccordionIcon />
            </AccordionHeader>
            <AccordionPanel>
                <Paragraph>{content}</Paragraph>
            </AccordionPanel>
        </AccordionItem>
    ))}
</AccordionCard>`;

export const CODE_STR_TRIGGER_BELOW = `${IMPORTS('AccordionLink')}

<AccordionLink>
    <AccordionItem id="specs">
        <AccordionPanel>
            <Paragraph>{specs}</Paragraph>
        </AccordionPanel>
        <AccordionTrigger expandedLabel="Hide specs">Show specs</AccordionTrigger>
    </AccordionItem>
</AccordionLink>`;

export const CODE_STR_UNSTYLED = `${IMPORTS('Accordion')}

// No styles: style .bankai-accordion-item, -header, -trigger and -panel yourself
<Accordion headingLvl={4} contextCls="my-accordion">
    ${ITEMS_CODE}
</Accordion>`;

export const CODE_STR_DYNAMIC_ITEMS = `import { useState } from 'react';
import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import {
    AccordionCard,
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

const [items, setItems] = useState(initialItems);

const handleAdd = () => {
    setItems((current) => [...current, createItem()]);
};

const handleRemove = ({ data }) => {
    setItems((current) => current.filter(({ id }) => id !== data.id));
};

<ButtonSecondary text="Add item" onClick={handleAdd} />
<AccordionCard headingLvl={4}>
    {items.map(({ id, title, content }) => (
        <AccordionItem key={id} id={id}>
            <AccordionHeader>
                <AccordionTrigger>{title}</AccordionTrigger>
                <ButtonSecondary
                    text="Remove"
                    aria-label={\`Remove \${title}\`}
                    data={{ id }}
                    onClick={handleRemove}
                />
            </AccordionHeader>
            <AccordionPanel>
                <Paragraph>{content}</Paragraph>
            </AccordionPanel>
        </AccordionItem>
    ))}
</AccordionCard>`;
