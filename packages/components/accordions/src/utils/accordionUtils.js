import { Children, Fragment } from 'react';

const flattenChildren = (children) =>
    Children.toArray(children).flatMap((child) =>
        child?.type === Fragment
            ? flattenChildren(child.props.children)
            : [child],
    );

const getIsValidId = (id) => id !== undefined && id !== '';

export const getItemIds = (children, ItemComponent) => {
    const flatChildren = flattenChildren(children);
    const items = flatChildren.filter((child) => child?.type === ItemComponent);
    const itemIds = items
        .map((item) => item.props.id)
        .filter((id) => getIsValidId(id));

    return {
        itemIds,
        missingIdCount: items.length - itemIds.length,
        unknownCount: flatChildren.length - items.length,
    };
};

export const getIdsKey = (ids) => ids.join('\n');

export const getIdsFromKey = (key) => (key ? key.split('\n') : []);

const getUniqueIds = (ids) => [...new Set(ids)];

export const getNeighborId = (prevIds, currentIds, removedId) => {
    const index = prevIds.indexOf(removedId);
    const nextId = prevIds
        .slice(index + 1)
        .find((id) => currentIds.includes(id));

    return (
        nextId ??
        prevIds
            .slice(0, index)
            .reverse()
            .find((id) => currentIds.includes(id))
    );
};

/**
 * Tracks items that disappeared between renders, and the neighbor to fall back to.
 * @param {Object} prevState - The previous items state
 * @param {Array} itemIds - The current item IDs
 * @param {Array} expandedIds - The expanded IDs before the change
 * @param {string} [focusedId] - The ID of the item whose trigger has focus
 * @returns {Object} The next items state
 */
export const getNextItemsState = (
    prevState,
    itemIds,
    expandedIds,
    focusedId,
) => {
    const { ids: prevIds, removedIds: prevRemovedIds } = prevState;
    const removedIds = prevIds.filter((id) => !itemIds.includes(id));
    const removedExpandedId = removedIds.find((id) => expandedIds.includes(id));
    const isFocusedRemoved = removedIds.includes(focusedId);

    return {
        key: getIdsKey(itemIds),
        ids: itemIds,
        removedIds: getUniqueIds([...prevRemovedIds, ...removedIds]).filter(
            (id) => !itemIds.includes(id),
        ),
        fallbackId:
            removedExpandedId === undefined
                ? undefined
                : getNeighborId(prevIds, itemIds, removedExpandedId),
        focusId: isFocusedRemoved
            ? getNeighborId(prevIds, itemIds, focusedId)
            : undefined,
    };
};

/**
 * Applies the expansion rules to the requested IDs.
 * @param {Object} params
 * @param {Array} params.itemIds - The current item IDs
 * @param {Array} params.requestedIds - The expanded IDs asked for
 * @param {Array} params.removedIds - IDs of items that were removed
 * @param {string} [params.fallbackId] - ID to expand when keeping one open and none is
 * @param {boolean} params.isMultiExpand - Whether several items can be expanded
 * @param {boolean} params.shouldKeepOneExpanded - Whether one item must stay expanded
 * @returns {Array} The expanded IDs
 */
export const resolveExpandedIds = (params) => {
    const {
        itemIds,
        requestedIds,
        removedIds,
        fallbackId,
        isMultiExpand,
        shouldKeepOneExpanded,
    } = params;
    let ids = getUniqueIds(requestedIds).filter(
        (id) => !removedIds.includes(id),
    );

    if (!isMultiExpand && ids.length > 1) {
        ids = [ids.find((id) => itemIds.includes(id)) ?? ids[0]];
    }

    const hasExpandedItem = ids.some((id) => itemIds.includes(id));

    if (shouldKeepOneExpanded && itemIds.length && !hasExpandedItem) {
        const keptId = itemIds.includes(fallbackId) ? fallbackId : itemIds[0];
        ids = isMultiExpand ? [...ids, keptId] : [keptId];
    }

    return ids;
};

export const getLockedId = (itemIds, expandedIds, shouldKeepOneExpanded) => {
    const expandedItemIds = expandedIds.filter((id) => itemIds.includes(id));

    return shouldKeepOneExpanded && expandedItemIds.length === 1
        ? expandedItemIds[0]
        : undefined;
};

export const getToggledIds = (expandedIds, id, isMultiExpand) => {
    if (expandedIds.includes(id)) {
        return expandedIds.filter((expandedId) => expandedId !== id);
    }

    return isMultiExpand ? [...expandedIds, id] : [id];
};

export const getChange = (prevIds, nextIds) => {
    const addedId = nextIds.find((id) => !prevIds.includes(id));

    if (addedId !== undefined) {
        return { id: addedId, isExpanded: true, expandedIds: nextIds };
    }

    return {
        id: prevIds.find((id) => !nextIds.includes(id)),
        isExpanded: false,
        expandedIds: nextIds,
    };
};

export const getDomIds = (prefix, itemId) => {
    const safeId = String(itemId).replace(/\s+/g, '-');

    return {
        triggerDomId: `${prefix}-trigger-${safeId}`,
        panelDomId: `${prefix}-panel-${safeId}`,
    };
};

const parseTimes = (value = '') =>
    value
        .split(',')
        .map((time) => time.trim())
        .filter(Boolean)
        .map((time) =>
            time.endsWith('ms')
                ? parseFloat(time)
                : parseFloat(time) * 1000 || 0,
        );

/**
 * Gets the longest CSS animation on an element, in milliseconds.
 * @param {Element} [node] - The element to check
 * @returns {number} The longest duration plus delay, or 0 when nothing animates
 */
export const getAnimationMs = (node) => {
    if (!node) {
        return 0;
    }

    const { animationName, animationDuration, animationDelay } =
        window.getComputedStyle(node);

    if (!animationName || animationName === 'none') {
        return 0;
    }

    const durations = parseTimes(animationDuration);
    const delays = parseTimes(animationDelay);

    return Math.max(
        0,
        ...durations.map(
            (duration, index) => duration + (delays[index] ?? delays[0] ?? 0),
        ),
    );
};

export const warn = (message) => {
    if (process.env.NODE_ENV !== 'production') {
        // eslint-disable-next-line no-console
        console.warn(`[bankai-ui-accordions] ${message}`);
    }
};

export const getAccordionWarnings = (
    itemIds,
    { missingIdCount = 0, unknownCount = 0 } = {},
) => {
    const warnings = [];
    const duplicateIds = itemIds.filter(
        (id, index) => itemIds.indexOf(id) !== index,
    );

    if (missingIdCount) {
        warnings.push(
            `Every AccordionItem needs an id. ${missingIdCount} AccordionItem(s) without one can't be tracked.`,
        );
    }

    if (unknownCount) {
        warnings.push(
            `Accordion expects <AccordionItem> children (fragments are fine). ${unknownCount} other child element(s) aren't tracked, so removing them can't move focus or keep one item expanded.`,
        );
    }

    if (duplicateIds.length) {
        warnings.push(
            `AccordionItem IDs must be unique within an Accordion. Duplicates: ${getUniqueIds(
                duplicateIds,
            ).join(', ')}.`,
        );
    }

    return warnings;
};

export const getExpansionWarnings = (requestedIds, expandedIds, options) => {
    const { isMultiExpand, shouldKeepOneExpanded, itemIds } = options;
    const warnings = [];
    const requestedItemIds = getUniqueIds(requestedIds).filter((id) =>
        itemIds.includes(id),
    );

    if (!isMultiExpand && requestedItemIds.length > 1) {
        warnings.push(
            `Only one item can be expanded unless isMultiExpand is set. Expanded "${expandedIds[0]}" and collapsed the rest.`,
        );
    }

    if (
        shouldKeepOneExpanded &&
        itemIds.length &&
        !requestedItemIds.length &&
        requestedIds.length === 0
    ) {
        warnings.push(
            'shouldKeepOneExpanded is set but no item was expanded. The first item was expanded.',
        );
    }

    return warnings;
};
