import { BankaiPlus, BankaiX } from '@driponfleek/bankai-ui-icons';
import {
    AccordionTree,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';

// Constants
import { DEMO_ITEM_SETS } from '../const/demoAccordionConst';
import { CODE_STR_TREE_ICONS } from '../const/exampleCodeStrConst';

const renderPlusIcon = (iconProps, { isExpanded }) =>
    isExpanded ? BankaiX(iconProps) : BankaiPlus(iconProps);

const ExampleTreeIcons = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Tree with Plus Icons</SectionTitle>
            <Paragraph>
                Icons are fully replaceable. renderTriggerIcon gets the item
                state as its second argument, so the icon can change when the
                item expands.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_TREE_ICONS}
                shouldCheckA11Y
                shouldShowCopy
            >
                <AccordionTree
                    headingLvl={4}
                    renderTriggerIcon={renderPlusIcon}
                >
                    {DEMO_ITEM_SETS.privacy.map(({ id, title, content }) => (
                        <AccordionItem key={id} id={id}>
                            <AccordionTrigger>{title}</AccordionTrigger>
                            <AccordionPanel>
                                <Paragraph>{content}</Paragraph>
                            </AccordionPanel>
                        </AccordionItem>
                    ))}
                </AccordionTree>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleTreeIcons;
