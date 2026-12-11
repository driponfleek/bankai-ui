import { useCallback, useRef, useState } from 'react';
import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import { Tab, Tabs, TabsList } from '@driponfleek/bankai-ui-tabs';
import { BankaiX } from '@driponfleek/bankai-ui-icons';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import DemoTabItems from './DemoTabItems';

// Constants
import { DEMO_IMAGES, DEMO_TABS } from '../const/demoTabsConst';
import { CODE_STR_DYNAMIC_TABS } from '../const/exampleCodeStrConst';

const INITIAL_TABS = DEMO_TABS.slice(0, 2);

/**
 * @param {Object} props
 * @param {string} [props.baseCls] - Base BEM class applied to story elements
 */
const ExampleDynamicTabs = (props) => {
    const { baseCls, ...rest } = props;
    const [tabs, setTabs] = useState(INITIAL_TABS);
    const [activeTabId, setActiveTabId] = useState(INITIAL_TABS[0].id);
    const tabCountRef = useRef(INITIAL_TABS.length);
    const removableTabCls = `${baseCls}__removable-tab`;

    const handleTabRemove = useCallback((tabId) => {
        setTabs((current) => current.filter((tab) => tab.id !== tabId));
    }, []);

    const handleAddTab = () => {
        tabCountRef.current += 1;
        const count = tabCountRef.current;
        const id = `dynamic-tab-${count}`;

        setTabs((current) => [
            ...current,
            {
                id,
                text: `Tab ${count}`,
                ...DEMO_IMAGES[(count - 1) % DEMO_IMAGES.length],
            },
        ]);
        setActiveTabId(id);
    };

    const renderRemovableTab = (tabProps, { id }) => (
        <div className={removableTabCls} role="presentation">
            <Tab {...tabProps} />
            <button
                className={`${removableTabCls}-close`}
                type="button"
                aria-hidden="true"
                tabIndex={-1}
                onClick={() => handleTabRemove(id)}
            >
                <BankaiX />
            </button>
        </div>
    );

    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Adding and Removing Tabs</SectionTitle>
            <Paragraph>
                Passing onTabRemove lets Delete remove the focused tab, and
                focus moves to its neighbor. The close buttons are mouse-only
                and come from a per-item renderTab.
            </Paragraph>
            <ButtonSecondary text="Add tab" onClick={handleAddTab} />
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_DYNAMIC_TABS}
                shouldCheckA11Y
                shouldShowCopy
            >
                <Tabs
                    {...rest}
                    activeTabId={activeTabId}
                    onChange={setActiveTabId}
                    onTabRemove={handleTabRemove}
                >
                    <TabsList aria-label="Adding and removing tabs" />
                    {DemoTabItems({
                        imgCls: `${baseCls}__panel-content-img`,
                        tabs: tabs.map((tab) => ({
                            ...tab,
                            renderTab: renderRemovableTab,
                        })),
                    })}
                </Tabs>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleDynamicTabs;
