import {
    AccordionCard,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';

// Constants
import { DEMO_ITEM_SETS } from '../const/demoAccordionConst';
import { CODE_STR_KEEP_ONE } from '../const/exampleCodeStrConst';

const ExampleKeepOne = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Keeping One Expanded</SectionTitle>
            <Paragraph>
                shouldKeepOneExpanded stops the last expanded item from closing.
                Its trigger is aria-disabled, so it stays focusable and reads as
                unavailable, and it gets a --is-locked class you can use to hide
                its icon. With nothing expanded, the first item opens.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_KEEP_ONE}
                shouldCheckA11Y
                shouldShowCopy
            >
                <div className="bankai-sb-accordions__stack">
                    <AccordionCard headingLvl={4} shouldKeepOneExpanded>
                        {DEMO_ITEM_SETS.notifications.map(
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
                    <AccordionCard
                        headingLvl={4}
                        isMultiExpand
                        shouldKeepOneExpanded
                    >
                        {DEMO_ITEM_SETS.storage.map(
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
                </div>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleKeepOne;
