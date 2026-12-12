import {
    Accordion,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';

// Constants
import { DEMO_ITEM_SETS } from '../const/demoAccordionConst';
import { CODE_STR_UNSTYLED } from '../const/exampleCodeStrConst';

const ExampleUnstyled = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Unstyled</SectionTitle>
            <Paragraph>
                Accordion on its own ships no styles: the behavior, ARIA wiring
                and hidden/inert handling, with class names to style yourself.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_UNSTYLED}
                shouldCheckA11Y
                shouldShowCopy
            >
                <Accordion headingLvl={4}>
                    {DEMO_ITEM_SETS.integrations.map(
                        ({ id, title, content }) => (
                            <AccordionItem key={id} id={id}>
                                <AccordionTrigger>{title}</AccordionTrigger>
                                <AccordionPanel>
                                    <Paragraph>{content}</Paragraph>
                                </AccordionPanel>
                            </AccordionItem>
                        ),
                    )}
                </Accordion>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleUnstyled;
