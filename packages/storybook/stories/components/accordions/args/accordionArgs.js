import {
    arrayArg,
    boolArg,
    funcArg,
    numberArg,
    stringArg,
} from '@driponfleek/bankai-lib-storybook';
import { contextClsArg, contextClsArgType } from '../../../../args/sharedArgs';

const playgroundNote =
    'Not editable here: the playground is uncontrolled and starts with the first item expanded.';

export const args = {
    ...contextClsArg,
    hasHeadings: true,
    headingLvl: 2,
    isMultiExpand: false,
    shouldKeepOneExpanded: false,
};

export const argTypes = {
    ...arrayArg({
        description: `Expanded item IDs for controlled use. Pair with onChange, or use useAccordionState. ${playgroundNote}`,
        propName: 'expandedIds',
        shouldDisableControl: true,
    }),
    ...arrayArg({
        defaultValue: '[]',
        description: `Initially expanded item IDs for uncontrolled use. ${playgroundNote}`,
        propName: 'defaultExpandedIds',
        shouldDisableControl: true,
    }),
    ...boolArg({
        defaultValue: 'false',
        description:
            'Whether several items can be expanded at once. Off: opening one item closes the open one.',
        propName: 'isMultiExpand',
    }),
    ...boolArg({
        defaultValue: 'false',
        description:
            "Whether one item must always stay expanded. The trigger that can't close is aria-disabled, stays focusable and gets a --is-locked class.",
        propName: 'shouldKeepOneExpanded',
    }),
    ...boolArg({
        defaultValue: 'true',
        description:
            'Whether each trigger is wrapped in a heading. AccordionLink turns this off.',
        propName: 'hasHeadings',
    }),
    ...numberArg({
        defaultValue: '3',
        description:
            "Heading level for the triggers. Only changes the semantics; triggers look the same at every level. Match it to the page's outline.",
        propName: 'headingLvl',
        controlOps: {
            min: 1,
            max: 6,
        },
    }),
    ...stringArg({
        defaultValue: 'useId()',
        description:
            'Prefix for the generated trigger and panel DOM IDs. Only needed if you have to reference those IDs.',
        propName: 'id',
        shouldDisableControl: true,
    }),
    ...contextClsArgType,
    ...funcArg({
        action: 'change',
        description:
            'Called with { id, isExpanded, expandedIds } when the expanded items change, including corrections such as keeping one expanded.',
        propName: 'onChange',
    }),
    ...funcArg({
        action: 'itemIdsChange',
        description:
            'Called with the item IDs whenever items are added or removed. useAccordionState uses it for expandAll.',
        propName: 'onItemIdsChange',
    }),
    ...funcArg({
        description:
            "Default icon for every trigger, called with ({ contextCls }, { isExpanded }). A trigger's own renderIcon takes precedence.",
        propName: 'renderTriggerIcon',
    }),
};
