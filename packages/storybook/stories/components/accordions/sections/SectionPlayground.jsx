import {
    AccordionCard,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import {
    StorySection,
    ComponentPreview,
} from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

// Constants
import { DEMO_ITEMS } from '../const/demoAccordionConst';

const DEFAULT_EXPANDED_IDS = [DEMO_ITEMS[0].id];

const SectionPlayground = (props) => {
    return (
        <StorySection>
            <ComponentPreview shouldCheckA11Y>
                <AccordionCard
                    {...props}
                    defaultExpandedIds={DEFAULT_EXPANDED_IDS}
                >
                    {DEMO_ITEMS.map(({ id, title, content }) => (
                        <AccordionItem key={id} id={id}>
                            <AccordionTrigger>{title}</AccordionTrigger>
                            <AccordionPanel>
                                <Paragraph>{content}</Paragraph>
                            </AccordionPanel>
                        </AccordionItem>
                    ))}
                </AccordionCard>
            </ComponentPreview>
        </StorySection>
    );
};

export default SectionPlayground;
