export const TABS_PROPS = [
    {
        name: 'children',
        type: 'TabItem | TabsList',
        description:
            'One TabItem per tab, plus an optional TabsList. TabItems inside fragments, conditionals and .map() are found; other children are ignored with a dev warning.',
    },
    {
        name: 'activeTabId',
        type: 'string',
        description:
            'Active tab ID for controlled use. Pair with onChange to update it.',
    },
    {
        name: 'defaultActiveTabId',
        type: 'string',
        description:
            'Initially active tab ID for uncontrolled use. Falls back to the first enabled tab.',
    },
    {
        name: 'id',
        type: 'string',
        defaultValue: 'useId()',
        description:
            'Prefix for the generated tab and panel DOM IDs. Only needed if you have to reference those IDs.',
    },
    {
        name: 'variant',
        type: 'string',
        defaultValue: 'VARIANTS.OVERLINE_SEGMENTED',
        description: 'Visual variant. Use the VARIANTS export.',
    },
    {
        name: 'isAutomaticSelection',
        type: 'boolean',
        defaultValue: 'false',
        description:
            'When true, arrow keys select tabs as they move focus. When false, arrow keys only move focus and Enter or Space selects.',
    },
    {
        name: 'isVerticalTabs',
        type: 'boolean',
        defaultValue: 'false',
        description:
            'Lays tabs out vertically, switches navigation to Up and Down arrows and sets aria-orientation on the tab list.',
    },
    {
        name: 'hasMicrointeractions',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Enables the variant animations.',
    },
    {
        name: 'contextCls',
        type: 'string',
        description: 'Additional class name(s) for the root element.',
    },
    {
        name: 'onChange',
        type: '(tabId) => void',
        description:
            'Called when the user selects a tab, and when Tabs corrects a controlled activeTabId that is disabled or missing.',
    },
    {
        name: 'onActivate',
        type: '(tabId) => void',
        description:
            'Called whenever a tab becomes active, including on mount. Useful for loading panel content.',
    },
    {
        name: 'onDeactivate',
        type: '(tabId) => void',
        description:
            'Called with the previous tab ID when the active tab changes.',
    },
    {
        name: 'onTabRemove',
        type: '(tabId) => void',
        description:
            'Enables removal: Delete on a focused, enabled tab calls this. Remove the TabItem from your state; focus moves to the neighboring tab.',
    },
    {
        name: 'onTabContextMenu',
        type: '({ tabId, event }) => void',
        description:
            'Called on right-click and Shift+F10, so you can open a context menu for the tab.',
    },
    {
        name: 'renderTab',
        type: '(tabProps, item) => node',
        defaultValue: 'renders Tab',
        description:
            'Custom render for every tab. Spread tabProps onto the tab element; item holds the TabItem props, including any extra ones. A TabItem renderTab overrides this.',
    },
    {
        name: 'renderPanel',
        type: '(panelProps, item) => node',
        defaultValue: 'renders TabPanel',
        description:
            'Custom render for panels. Spread panelProps onto the panel element.',
    },
    {
        name: 'renderTabsList',
        type: '(listProps) => node',
        defaultValue: 'renders TabsList',
        description:
            'Custom render for the tab list, e.g. to place content beside it. Spread listProps onto TabsList and keep other content outside it.',
    },
];

export const TABS_LIST_PROPS = [
    {
        name: 'aria-label',
        type: 'string',
        description:
            'Accessible name for the tab list when there is no visible label. Recommended by the APG.',
    },
    {
        name: 'aria-labelledby',
        type: 'string',
        description:
            'ID of a visible label for the tab list, such as a heading. Preferred over aria-label when a visible label exists.',
    },
    {
        name: 'contextCls',
        type: 'string',
        description: 'Additional class name(s) for the tab list.',
    },
];

export const TAB_ITEM_PROPS = [
    {
        name: 'id',
        type: 'string',
        isRequired: true,
        description:
            'Unique ID within the Tabs instance. TabItems without one are skipped with a dev warning.',
    },
    {
        name: 'children',
        type: 'node',
        description: 'Content of the panel for this tab.',
    },
    {
        name: 'text',
        type: 'string',
        description: 'Tab label.',
    },
    {
        name: 'renderIcon',
        type: '({ contextCls }) => node',
        description:
            'Renders an icon before the label, e.g. a Bankai icon component.',
    },
    {
        name: 'isDisabled',
        type: 'boolean',
        defaultValue: 'false',
        description:
            'Keeps the tab focusable so it can be discovered, but it can never be selected.',
    },
    {
        name: 'renderTab',
        type: '(tabProps, item) => node',
        description:
            'Custom render for this tab only. Overrides the Tabs renderTab.',
    },
    {
        name: '…other props',
        type: 'any',
        description:
            'Passed to renderTab and renderPanel as item data and never rendered to the DOM.',
    },
];

export const TAB_PROPS = [
    {
        name: '…tabProps',
        type: 'object',
        isRequired: true,
        description:
            'The props renderTab receives: role, id, ARIA attributes, tabIndex, ref and event handlers. Always spread them.',
    },
    {
        name: 'text',
        type: 'string',
        description: 'Tab label.',
    },
    {
        name: 'renderIcon',
        type: '({ contextCls }) => node',
        description: 'Renders an icon before the label.',
    },
    {
        name: 'isActive',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Adds the active modifier class. Supplied by Tabs.',
    },
    {
        name: 'isDisabled',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Adds the disabled modifier class. Supplied by Tabs.',
    },
    {
        name: 'children',
        type: 'node',
        description: 'Replaces the default icon and label markup.',
    },
    {
        name: 'contextCls',
        type: 'string',
        description: 'Additional class name(s) for the tab.',
    },
];

export const TAB_PANEL_PROPS = [
    {
        name: '…panelProps',
        type: 'object',
        isRequired: true,
        description:
            'The props renderPanel receives: role, id, aria-labelledby, hidden, tabIndex and children. Always spread them.',
    },
    {
        name: 'contextCls',
        type: 'string',
        description: 'Additional class name(s) for the panel.',
    },
];
