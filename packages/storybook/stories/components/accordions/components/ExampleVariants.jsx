import {
    AccordionCard,
    AccordionLink,
    AccordionTree,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';

// Constants
import { DEMO_ITEMS, DEMO_ITEM_SETS } from '../const/demoAccordionConst';
import { CODE_STR_VARIANTS } from '../const/exampleCodeStrConst';

const ExampleVariants = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Variants</SectionTitle>
            <Paragraph>
                Each variant is its own component and brings only its own
                styles. Card shows each item as a card, Tree leads with a
                turning chevron, and Link looks like a Show more link.
                AccordionLink leaves out headings, since a lone Show details
                toggle isn&apos;t a section heading.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_VARIANTS}
                shouldCheckA11Y
                shouldShowCopy
            >
                <div className="bankai-sb-accordions__stack">
                    <AccordionCard headingLvl={4}>
                        {DEMO_ITEM_SETS.account.map(
                            ({ id, title, content }) => (
                                <AccordionItem key={id} id={id}>
                                    <AccordionTrigger>{title}</AccordionTrigger>
                                    <AccordionPanel>
                                        <Paragraph>{content}</Paragraph>
                                    </AccordionPanel>
                                </AccordionItem>
                            ),
                        )}
                    </AccordionCard>
                    <AccordionTree headingLvl={4}>
                        {DEMO_ITEM_SETS.billing.map(
                            ({ id, title, content }) => (
                                <AccordionItem key={id} id={id}>
                                    <AccordionTrigger>{title}</AccordionTrigger>
                                    <AccordionPanel>
                                        <Paragraph>{content}</Paragraph>
                                    </AccordionPanel>
                                </AccordionItem>
                            ),
                        )}
                    </AccordionTree>
                    <AccordionLink>
                        <AccordionItem id="details">
                            <AccordionTrigger expandedLabel="Hide details">
                                Show details
                            </AccordionTrigger>
                            <AccordionPanel>
                                <Paragraph>{DEMO_ITEMS[0].content}</Paragraph>
                            </AccordionPanel>
                        </AccordionItem>
                    </AccordionLink>
                </div>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleVariants;
