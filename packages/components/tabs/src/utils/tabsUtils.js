import { Children, Fragment } from 'react';
import VARIANTS from '../const/variantsConst';

const flattenChildren = (children) =>
    Children.toArray(children).flatMap((child) =>
        child?.type === Fragment
            ? flattenChildren(child.props.children)
            : [child],
    );

export const splitChildren = (children, { ItemComponent, ListComponent }) => {
    const flatChildren = flattenChildren(children);
    const listIndex = flatChildren.findIndex(
        (child) => child?.type === ListComponent,
    );
    const firstItemIndex = flatChildren.findIndex(
        (child) => child?.type === ItemComponent,
    );
    const allItems = flatChildren.filter(
        (child) => child?.type === ItemComponent,
    );
    const items = allItems.filter(
        (item) => item.props.id !== undefined && item.props.id !== '',
    );
    const unknownCount = flatChildren.filter(
        (child) =>
            child?.type !== ItemComponent && child?.type !== ListComponent,
    ).length;

    return {
        items,
        listElement: flatChildren[listIndex],
        isListAtEnd: firstItemIndex > -1 && listIndex > firstItemIndex,
        missingIdCount: allItems.length - items.length,
        unknownCount,
    };
};

export const getTabs = (items) =>
    items.map((item) => {
        const { children, ...tab } = item.props;

        return tab;
    });

export const getModCls = (props, baseCls) => {
    const { hasMicrointeractions, isListAtEnd, isVerticalTabs, variant } =
        props;
    const variantModCls = {};
    const VARIANT_KEYS = Object.keys(VARIANTS);

    for (let index = 0; index < VARIANT_KEYS.length; index += 1) {
        const VARIANT_KEY = VARIANT_KEYS[index];
        variantModCls[
            `${baseCls}--${VARIANT_KEY.replace(/(_)/, '-').toLowerCase()}`
        ] = variant === VARIANT_KEY;
    }

    return {
        ...variantModCls,
        [`${baseCls}--has-microinteractions`]: hasMicrointeractions,
        [`${baseCls}--is-vertical-tabs`]: isVerticalTabs,
        [`${baseCls}--list-end`]: isListAtEnd,
    };
};

export const getDomIds = (prefix, tabId) => {
    const safeTabId = String(tabId).replace(/\s+/g, '-');

    return {
        tabDomId: `${prefix}-tab-${safeTabId}`,
        panelDomId: `${prefix}-panel-${safeTabId}`,
    };
};

const isEnabled = (tab) => !tab.isDisabled;

export const getIsTabEnabled = (tabs, tabId) => {
    const tab = tabs.find((item) => item.id === tabId);

    return !!tab && isEnabled(tab);
};

export const resolveActiveTabId = (tabs, requestedId, preferredId) => {
    if (getIsTabEnabled(tabs, requestedId)) {
        return requestedId;
    }

    if (getIsTabEnabled(tabs, preferredId)) {
        return preferredId;
    }

    return tabs.find(isEnabled)?.id;
};

export const getTargetIndex = (key, index, count, keys) => {
    const { nextKey, prevKey } = keys;

    switch (key) {
        case nextKey:
            return (index + 1) % count;
        case prevKey:
            return (index - 1 + count) % count;
        case 'Home':
            return 0;
        case 'End':
            return count - 1;
        default:
            return -1;
    }
};

export const getArrowKeys = (isVerticalTabs, isRTL) => {
    if (isVerticalTabs) {
        return { nextKey: 'ArrowDown', prevKey: 'ArrowUp' };
    }

    return isRTL
        ? { nextKey: 'ArrowLeft', prevKey: 'ArrowRight' }
        : { nextKey: 'ArrowRight', prevKey: 'ArrowLeft' };
};

export const warn = (message) => {
    if (process.env.NODE_ENV !== 'production') {
        // eslint-disable-next-line no-console
        console.warn(`[bankai-ui-tabs] ${message}`);
    }
};

export const getTabsWarnings = (
    tabs,
    { missingIdCount = 0, unknownCount = 0 } = {},
) => {
    const warnings = [];

    if (missingIdCount) {
        warnings.push(
            `Every TabItem needs an id. ${missingIdCount} TabItem(s) without one were skipped.`,
        );
    }

    if (unknownCount) {
        warnings.push(
            `Tabs only renders <TabItem> and <TabsList> children (fragments are fine). ${unknownCount} other child element(s) were ignored; use conditionals or .map() instead of wrapping TabItem in another component.`,
        );
    }
    const ids = tabs.map((tab) => tab.id);
    const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);

    if (duplicateIds.length) {
        warnings.push(
            `Tab IDs must be unique within a Tabs instance. Duplicates: ${[
                ...new Set(duplicateIds),
            ].join(', ')}.`,
        );
    }

    if (tabs.length && !tabs.some(isEnabled)) {
        warnings.push(
            'Every tab is disabled, so no panel can be shown. Render something other than Tabs when there is nothing to show.',
        );
    }

    return warnings;
};

/**
 * Gets the warning for a requested tab that had to be replaced because it's disabled.
 * @param {Array} tabs - The tabs
 * @param {string} [requestedId] - ID of the requested active tab
 * @returns {Array<string>} The warning, or an empty array
 */
export const getRequestedTabWarnings = (tabs, requestedId) => {
    const isDisabledTab =
        tabs.some((tab) => tab.id === requestedId) &&
        !getIsTabEnabled(tabs, requestedId);

    return isDisabledTab
        ? [
              `Tab "${requestedId}" is disabled and can't be the active tab. The first enabled tab is shown instead.`,
          ]
        : [];
};
