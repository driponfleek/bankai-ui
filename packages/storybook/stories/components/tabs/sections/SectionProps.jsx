import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import PropsTable from '../../../../sb-components/docblocks/PropsTable';

// Constants
import {
    TAB_ITEM_PROPS,
    TAB_PANEL_PROPS,
    TAB_PROPS,
    TABS_LIST_PROPS,
    TABS_PROPS,
} from '../const/propsConst';

const SECTIONS = [
    {
        title: 'Tabs',
        desc: 'Owns the active tab, keyboard behavior, focus and all ARIA wiring. Other props are passed to the root element.',
        rows: TABS_PROPS,
    },
    {
        title: 'TabsList',
        desc: 'Optional. Place it before or after the TabItems to choose where the tab list renders. Tabs fills it with the tabs; other props go on the tab list element.',
        rows: TABS_LIST_PROPS,
    },
    {
        title: 'TabItem',
        desc: 'Declares one tab and its panel. It renders nothing itself: Tabs builds the tab from its props and uses its children as the panel content.',
        rows: TAB_ITEM_PROPS,
    },
    {
        title: 'Tab',
        desc: 'The default tab element. Use it inside a custom renderTab when you want the standard tab with something around it.',
        rows: TAB_PROPS,
    },
    {
        title: 'TabPanel',
        desc: 'The default panel element. Use it inside a custom renderPanel.',
        rows: TAB_PANEL_PROPS,
    },
];

const SectionProps = () => {
    return (
        <StorySection>
            <SectionTitle>Props</SectionTitle>
            {SECTIONS.map(({ title, desc, rows }) => (
                <StorySection key={title}>
                    <SectionTitle headingLvl={3}>{title}</SectionTitle>
                    <Paragraph>{desc}</Paragraph>
                    <PropsTable caption={`${title} props`} rows={rows} />
                </StorySection>
            ))}
        </StorySection>
    );
};

export default SectionProps;
