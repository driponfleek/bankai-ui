import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import {
    AccordionCard,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
    useAccordionState,
} from '@driponfleek/bankai-ui-accordions';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';

// Constants
import { DEMO_ITEM_SETS } from '../const/demoAccordionConst';
import { CODE_STR_EXPAND_ALL } from '../const/exampleCodeStrConst';

const ExampleExpandAll = () => {
    const accordion = useAccordionState({ isMultiExpand: true });
    const handleExpandAll = () => {
        accordion.expandAll();
    };
    const handleCollapseAll = () => {
        accordion.collapseAll();
    };

    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Expand and Collapse All</SectionTitle>
            <Paragraph>
                useAccordionState holds the expanded items for you, so buttons
                anywhere on the page can expand or collapse everything. Expand
                all needs isMultiExpand, and collapse all is off with
                shouldKeepOneExpanded; canExpandAll and canCollapseAll say which
                apply.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_EXPAND_ALL}
                shouldCheckA11Y
                shouldShowCopy
            >
                <div className="bankai-sb-accordions__actions">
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
                </div>
                <AccordionCard headingLvl={4} {...accordion.props}>
                    {DEMO_ITEM_SETS.support.map(({ id, title, content }) => (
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

export default ExampleExpandAll;
