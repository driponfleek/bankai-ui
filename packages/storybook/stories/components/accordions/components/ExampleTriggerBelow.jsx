import {
    AccordionLink,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';

// Constants
import { DEMO_ITEMS } from '../const/demoAccordionConst';
import { CODE_STR_TRIGGER_BELOW } from '../const/exampleCodeStrConst';

const ExampleTriggerBelow = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>
                Trigger Below the Content
            </SectionTitle>
            <Paragraph>
                Composition decides the order: put AccordionPanel before the
                trigger and the content opens above it. Focus stays on the
                trigger.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_TRIGGER_BELOW}
                shouldCheckA11Y
                shouldShowCopy
            >
                <AccordionLink>
                    <AccordionItem id="specs">
                        <AccordionPanel>
                            <Paragraph>{DEMO_ITEMS[2].content}</Paragraph>
                        </AccordionPanel>
                        <AccordionTrigger expandedLabel="Hide specs">
                            Show specs
                        </AccordionTrigger>
                    </AccordionItem>
                </AccordionLink>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleTriggerBelow;
