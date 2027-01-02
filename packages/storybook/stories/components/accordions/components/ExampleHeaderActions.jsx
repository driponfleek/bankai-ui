import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import {
    AccordionCard,
    AccordionHeader,
    AccordionIcon,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';

// Constants
import { DEMO_ITEM_SETS } from '../const/demoAccordionConst';
import { CODE_STR_HEADER_ACTIONS } from '../const/exampleCodeStrConst';

const handleEdit = () => Promise.resolve();

const ExampleHeaderActions = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Actions in the Header</SectionTitle>
            <Paragraph>
                AccordionHeader puts actions beside the trigger. Only the
                trigger goes inside the heading, so the actions are never nested
                in the button. The whole row still acts as the trigger: a click
                anywhere outside the actions toggles the item, and the row shows
                the focus ring.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_HEADER_ACTIONS}
                shouldCheckA11Y
                shouldShowCopy
            >
                <div className="bankai-sb-accordions__stack">
                    <AccordionCard headingLvl={4}>
                        {DEMO_ITEM_SETS.addresses.map(
                            ({ id, title, content }) => (
                                <AccordionItem key={id} id={id}>
                                    <AccordionHeader>
                                        <AccordionTrigger>
                                            {title}
                                        </AccordionTrigger>
                                        <ButtonSecondary
                                            text="Edit"
                                            aria-label={`Edit ${title}`}
                                            data={{ id }}
                                            onClick={handleEdit}
                                        />
                                    </AccordionHeader>
                                    <AccordionPanel>
                                        <Paragraph>{content}</Paragraph>
                                    </AccordionPanel>
                                </AccordionItem>
                            ),
                        )}
                    </AccordionCard>
                    <AccordionCard headingLvl={4}>
                        {DEMO_ITEM_SETS.cards.map(({ id, title, content }) => (
                            <AccordionItem key={id} id={id}>
                                <AccordionHeader>
                                    <AccordionTrigger>{title}</AccordionTrigger>
                                    <ButtonSecondary
                                        text="Edit"
                                        aria-label={`Edit ${title}`}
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
                    </AccordionCard>
                </div>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleHeaderActions;
