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
import { CODE_STR_MULTI_EXPAND } from '../const/exampleCodeStrConst';

const DEFAULT_EXPANDED_IDS = ['members', 'roles'];

const ExampleMultiExpand = () => {
    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Several Expanded at Once</SectionTitle>
            <Paragraph>
                With isMultiExpand, opening an item leaves the others as they
                are.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_MULTI_EXPAND}
                shouldCheckA11Y
                shouldShowCopy
            >
                <AccordionCard
                    headingLvl={4}
                    isMultiExpand
                    defaultExpandedIds={DEFAULT_EXPANDED_IDS}
                >
                    {DEMO_ITEM_SETS.team.map(({ id, title, content }) => (
                        <AccordionItem key={id} id={id}>
                            <AccordionTrigger>{title}</AccordionTrigger>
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

export default ExampleMultiExpand;
