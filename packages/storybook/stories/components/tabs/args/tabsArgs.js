import { VARIANTS } from '@driponfleek/bankai-ui-tabs';
import {
    stringArg,
    boolArg,
    selectArg,
    funcArg,
} from '@driponfleek/bankai-lib-storybook';

// Constants
import { TABS_PROPS } from '../const/propsConst';

import {
    contextClsArgType,
    contextClsArg,
    variantArgType,
} from '../../../../args/sharedArgs';

const { OVERLINE_SEGMENTED } = VARIANTS;

// Shares descriptions with the Props section so they stay in sync
const getDesc = (propName) =>
    TABS_PROPS.find(({ name }) => name === propName)?.description;
const playgroundNote =
    'Not editable here: the playground manages it so selecting tabs works.';

export const args = {
    ...contextClsArg,
    variant: OVERLINE_SEGMENTED,
    hasMicrointeractions: true,
    isAutomaticSelection: false,
    isVerticalTabs: false,
};

export const argTypes = {
    ...stringArg({
        description: `${getDesc('activeTabId')} ${playgroundNote}`,
        propName: 'activeTabId',
        shouldDisableControl: true,
    }),
    ...stringArg({
        description: `${getDesc('defaultActiveTabId')} ${playgroundNote}`,
        propName: 'defaultActiveTabId',
        shouldDisableControl: true,
    }),
    ...stringArg({
        defaultValue: 'useId()',
        description: getDesc('id'),
        propName: 'id',
        shouldDisableControl: true,
    }),
    ...contextClsArgType,
    ...selectArg({
        defaultValue: OVERLINE_SEGMENTED,
        description: `${variantArgType.variant.description} ${getDesc(
            'variant',
        )}`,
        options: Object.keys(VARIANTS).map(
            (VARIANT_KEY) => VARIANTS[VARIANT_KEY],
        ),
        propName: 'variant',
    }),
    ...boolArg({
        defaultValue: 'false',
        description: getDesc('isAutomaticSelection'),
        propName: 'isAutomaticSelection',
    }),
    ...boolArg({
        defaultValue: 'false',
        description: getDesc('isVerticalTabs'),
        propName: 'isVerticalTabs',
    }),
    ...boolArg({
        defaultValue: 'true',
        description: getDesc('hasMicrointeractions'),
        propName: 'hasMicrointeractions',
    }),
    ...funcArg({
        action: 'change',
        description: getDesc('onChange'),
        propName: 'onChange',
    }),
    ...funcArg({
        action: 'activate',
        description: getDesc('onActivate'),
        propName: 'onActivate',
    }),
    ...funcArg({
        action: 'deactivate',
        description: getDesc('onDeactivate'),
        propName: 'onDeactivate',
    }),
    ...funcArg({
        action: 'tabContextMenu',
        description: getDesc('onTabContextMenu'),
        propName: 'onTabContextMenu',
    }),
    ...funcArg({
        description: `${getDesc('onTabRemove')} See Adding and Removing Tabs.`,
        propName: 'onTabRemove',
    }),
    ...funcArg({
        description: getDesc('renderTab'),
        propName: 'renderTab',
    }),
    ...funcArg({
        description: getDesc('renderPanel'),
        propName: 'renderPanel',
    }),
    ...funcArg({
        description: `${getDesc(
            'renderTabsList',
        )} See Content Beside the Tab List.`,
        propName: 'renderTabsList',
    }),
};
