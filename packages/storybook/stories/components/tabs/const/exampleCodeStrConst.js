export const CODE_STR_DISABLED_TABS = `import { Tabs, TabsList, TabItem } from '@driponfleek/bankai-ui-tabs';

<Tabs>
    <TabsList aria-label="Sections" />
    <TabItem id="tab-1" text="Tab 1">…</TabItem>
    <TabItem id="tab-2" text="Tab 2" isDisabled>…</TabItem>
    <TabItem id="tab-3" text="Tab 3">…</TabItem>
    <TabItem id="tab-4" text="Tab 4" isDisabled>…</TabItem>
</Tabs>`;

export const CODE_STR_DYNAMIC_TABS = `import { useCallback, useState } from 'react';
import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import { BankaiX } from '@driponfleek/bankai-ui-icons';
import { Tab, Tabs, TabsList, TabItem } from '@driponfleek/bankai-ui-tabs';

// Mouse-only close button; keyboard users press Delete
const RemovableTabCloseButton = ({ tabId, onRemove }) => {
    const handleClick = () => {
        onRemove(tabId);
    };

    return (
        <button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            onClick={handleClick}
        >
            <BankaiX />
        </button>
    );
};

const [tabs, setTabs] = useState(initialTabs);
const [activeTabId, setActiveTabId] = useState(initialTabs[0].id);

const handleTabRemove = useCallback((tabId) => {
    setTabs((current) => current.filter((tab) => tab.id !== tabId));
}, []);

const handleAddTab = () => {
    const newTab = createTab();

    setTabs((current) => [...current, newTab]);
    setActiveTabId(newTab.id);
};

const renderRemovableTab = (tabProps, { id }) => (
    <div className="removable-tab" role="presentation">
        <Tab {...tabProps} />
        <RemovableTabCloseButton tabId={id} onRemove={handleTabRemove} />
    </div>
);

<ButtonSecondary text="Add tab" onClick={handleAddTab} />
<Tabs
    activeTabId={activeTabId}
    onChange={setActiveTabId}
    onTabRemove={handleTabRemove}
>
    <TabsList aria-label="Documents" />
    {tabs.map((tab) => (
        <TabItem
            key={tab.id}
            id={tab.id}
            text={tab.text}
            renderTab={renderRemovableTab}
        >
            {tab.content}
        </TabItem>
    ))}
</Tabs>`;

export const CODE_STR_LIST_AFTER_CONTENT = `import { Tabs, TabsList, TabItem } from '@driponfleek/bankai-ui-tabs';

<Tabs>
    <TabItem id="tab-1" text="Tab 1">…</TabItem>
    <TabItem id="tab-2" text="Tab 2">…</TabItem>
    <TabsList aria-label="Sections" />
</Tabs>`;

export const CODE_STR_INLINE_CONTENT = `import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import { Tabs, TabsList, TabItem } from '@driponfleek/bankai-ui-tabs';

// Keep other content outside TabsList: a tab list may only contain tabs
const renderTabsListWithActions = (listProps) => (
    <div className="tabs-list-row">
        <TabsList {...listProps} />
        <ButtonSecondary text="Manage" />
    </div>
);

<Tabs renderTabsList={renderTabsListWithActions}>
    <TabsList aria-label="Sections" />
    <TabItem id="tab-1" text="Tab 1">…</TabItem>
    <TabItem id="tab-2" text="Tab 2">…</TabItem>
</Tabs>`;
