import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import PropsTable from '../../../../sb-components/docblocks/PropsTable';

// Constants
import {
    ACCORDION_HEADER_PROPS,
    ACCORDION_ICON_PROPS,
    ACCORDION_ITEM_PROPS,
    ACCORDION_PANEL_PROPS,
    ACCORDION_TRIGGER_PROPS,
    USE_ACCORDION_STATE_PROPS,
    USE_ACCORDION_STATE_RETURNS,
} from '../const/propsConst';

const SECTIONS = [
    {
        title: 'AccordionItem',
        desc: 'One item. Its order of header and panel decides whether the trigger sits above or below the content.',
        rows: ACCORDION_ITEM_PROPS,
    },
    {
        title: 'AccordionHeader',
        desc: 'Optional row for the trigger and anything beside it. Skip it when the trigger is on its own.',
        rows: ACCORDION_HEADER_PROPS,
    },
    {
        title: 'AccordionTrigger',
        desc: 'The button that expands and collapses its item, wrapped in a heading unless hasHeadings is off. Accordion wires up aria-expanded, aria-controls and the locked state.',
        rows: ACCORDION_TRIGGER_PROPS,
    },
    {
        title: 'AccordionIcon',
        desc: 'Optional. Place it in an AccordionHeader, for example after actions, to move the icon out of the trigger. It toggles the item on click but is hidden from assistive tech and the tab order, since the trigger already does the same.',
        rows: ACCORDION_ICON_PROPS,
    },
    {
        title: 'AccordionPanel',
        desc: 'The content region, labelled by its trigger.',
        rows: ACCORDION_PANEL_PROPS,
    },
    {
        title: 'useAccordionState options',
        desc: 'Holds the expanded items so you can expand or collapse them from outside. Spread its props onto the Accordion.',
        rows: USE_ACCORDION_STATE_PROPS,
    },
    {
        title: 'useAccordionState returns',
        rows: USE_ACCORDION_STATE_RETURNS,
    },
];

const SectionProps = () => {
    return (
        <StorySection>
            <SectionTitle>Building Blocks</SectionTitle>
            <Paragraph>
                Accordion and its variants (AccordionCard, AccordionTree,
                AccordionLink) take the props in the controls above.
            </Paragraph>
            {SECTIONS.map(({ title, desc, rows }) => (
                <StorySection key={title}>
                    <SectionTitle headingLvl={3}>{title}</SectionTitle>
                    {!!desc && <Paragraph>{desc}</Paragraph>}
                    <PropsTable caption={`${title}`} rows={rows} />
                </StorySection>
            ))}
        </StorySection>
    );
};

export default SectionProps;
