import { useRef, useState } from 'react';
import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import {
    AccordionCard,
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';

// Constants
import { DEMO_ITEM_SETS } from '../const/demoAccordionConst';
import { CODE_STR_DYNAMIC_ITEMS } from '../const/exampleCodeStrConst';

/**
 * @param {Object} props
 * @param {boolean} [props.isMultiExpand] - Whether several items can be expanded at once
 * @param {boolean} [props.shouldKeepOneExpanded] - Whether one item must always stay expanded
 */
const ExampleDynamicItems = (props) => {
    const { isMultiExpand, shouldKeepOneExpanded } = props;
    const [items, setItems] = useState(DEMO_ITEM_SETS.projects);
    const itemCountRef = useRef(DEMO_ITEM_SETS.projects.length);

    const handleAdd = () => {
        itemCountRef.current += 1;
        const count = itemCountRef.current;

        setItems((current) => [
            ...current,
            {
                id: `item-${count}`,
                title: `Item ${count}`,
                content: `Notes for item ${count}.`,
            },
        ]);
    };

    const handleRemove = ({ data }) => {
        setItems((current) => current.filter(({ id }) => id !== data.id));
    };

    return (
        <StorySection>
            <SectionTitle headingLvl={3}>
                Adding and Removing Items
            </SectionTitle>
            <Paragraph>
                Removing the item that has focus moves focus to its
                neighbor&apos;s trigger. A removed item drops out of the
                expanded items, and with shouldKeepOneExpanded its neighbor
                opens. Follows the isMultiExpand and shouldKeepOneExpanded
                controls.
            </Paragraph>
            <ButtonSecondary text="Add item" onClick={handleAdd} />
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_DYNAMIC_ITEMS}
                shouldCheckA11Y
                shouldShowCopy
            >
                <AccordionCard
                    headingLvl={4}
                    isMultiExpand={isMultiExpand}
                    shouldKeepOneExpanded={shouldKeepOneExpanded}
                >
                    {items.map(({ id, title, content }) => (
                        <AccordionItem key={id} id={id}>
                            <AccordionHeader>
                                <AccordionTrigger>{title}</AccordionTrigger>
                                <ButtonSecondary
                                    text="Remove"
                                    aria-label={`Remove ${title}`}
                                    data={{ id }}
                                    onClick={handleRemove}
                                />
                            </AccordionHeader>
                            <AccordionPanel>
                                <Paragraph>{content}</Paragraph>
                            </AccordionPanel>
                        </AccordionItem>
                    ))}
                </AccordionCard>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleDynamicItems;
