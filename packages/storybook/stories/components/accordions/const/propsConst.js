export const ACCORDION_ITEM_PROPS = [
    {
        name: 'id',
        type: 'string',
        description:
            'Unique item ID within the Accordion. Used for expandedIds and the generated DOM IDs.',
    },
    {
        name: 'children',
        type: 'AccordionHeader | AccordionTrigger | AccordionPanel',
        description:
            'A header (or a trigger on its own) and a panel. Put the panel first to render the trigger below the content.',
    },
    {
        name: 'contextCls',
        type: 'string',
        description: 'Additional class name(s) for the root element.',
    },
    {
        name: '...rest',
        type: 'any',
        description: 'Passed to the root element.',
    },
];

export const ACCORDION_HEADER_PROPS = [
    {
        name: 'children',
        type: 'node',
        description:
            'The AccordionTrigger plus anything to show beside it, such as actions. Only the trigger goes inside the heading, so actions are never nested in the button.',
    },
    {
        name: 'contextCls',
        type: 'string',
        description: 'Additional class name(s) for the root element.',
    },
    {
        name: '...rest',
        type: 'any',
        description: 'Passed to the root element.',
    },
];

export const ACCORDION_TRIGGER_PROPS = [
    {
        name: 'children',
        type: 'node',
        description: 'The trigger label.',
    },
    {
        name: 'renderIcon',
        type: '({ contextCls }, { isExpanded }) => node',
        description:
            "Icon for this trigger. Overrides the Accordion's renderTriggerIcon. Pass a Bankai icon directly, or return nothing for no icon.",
    },
    {
        name: 'expandedLabel',
        type: 'node',
        description:
            'Label while expanded, such as Hide specs when the label is Show specs. Always set it with AccordionLink. Leaves out aria-expanded so the state is not announced twice.',
    },
    {
        name: 'contextCls',
        type: 'string',
        description: 'Additional class name(s) for the button.',
    },
    {
        name: 'onClick',
        type: '(evt) => void',
        description: 'Called after the trigger toggles its item.',
    },
    {
        name: '...rest',
        type: 'any',
        description: 'Passed to the button.',
    },
];

export const ACCORDION_ICON_PROPS = [
    {
        name: 'renderIcon',
        type: '({ contextCls }, { isExpanded }) => node',
        description:
            "Icon to show. Overrides the Accordion's renderTriggerIcon.",
    },
    {
        name: 'contextCls',
        type: 'string',
        description: 'Additional class name(s) for the root element.',
    },
];

export const ACCORDION_PANEL_PROPS = [
    {
        name: 'children',
        type: 'node',
        description:
            'Panel content. Hidden while collapsed, and inert while the closing animation plays, so it never takes focus while out of view.',
    },
    {
        name: 'contextCls',
        type: 'string',
        description: 'Additional class name(s) for the root element.',
    },
    {
        name: '...rest',
        type: 'any',
        description:
            'Passed to the root element, after the defaults, so you can replace role="region" when there are many panels.',
    },
];

export const USE_ACCORDION_STATE_PROPS = [
    {
        name: 'defaultExpandedIds',
        type: 'string[]',
        defaultValue: '[]',
        description: 'Initially expanded item IDs.',
    },
    {
        name: 'isMultiExpand',
        type: 'boolean',
        defaultValue: 'false',
        description:
            'Whether several items can be expanded at once. Needed for expandAll.',
    },
    {
        name: 'shouldKeepOneExpanded',
        type: 'boolean',
        defaultValue: 'false',
        description:
            'Whether one item must always stay expanded. collapseAll does nothing while this is on.',
    },
    {
        name: 'onChange',
        type: '({ id, isExpanded, expandedIds }) => void',
        description: 'Called when the expanded items change.',
    },
];

export const USE_ACCORDION_STATE_RETURNS = [
    {
        name: 'props',
        type: 'Object',
        description:
            'Spread onto the Accordion. Carries expandedIds, isMultiExpand, shouldKeepOneExpanded, onChange and onItemIdsChange.',
    },
    {
        name: 'expandedIds',
        type: 'string[]',
        description: 'The expanded item IDs.',
    },
    {
        name: 'expandAll',
        type: '() => void',
        description: 'Expands every item. Needs isMultiExpand.',
    },
    {
        name: 'collapseAll',
        type: '() => void',
        description: 'Collapses every item. Off with shouldKeepOneExpanded.',
    },
    {
        name: 'canExpandAll',
        type: 'boolean',
        description: 'Whether expandAll can be used.',
    },
    {
        name: 'canCollapseAll',
        type: 'boolean',
        description: 'Whether collapseAll can be used.',
    },
];
