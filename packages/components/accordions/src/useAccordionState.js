import { useState } from 'react';

// Utils
import { warn } from './utils/accordionUtils';

/**
 * Holds an Accordion's expanded items so it can be expanded or collapsed from outside. Spread `props` onto the Accordion.
 * @param {Object} [options]
 * @param {Array} [options.defaultExpandedIds] - Initially expanded item IDs
 * @param {boolean} [options.isMultiExpand] - Whether several items can be expanded at once
 * @param {boolean} [options.shouldKeepOneExpanded] - Whether one item must always stay expanded
 * @param {Function} [options.onChange] - Called with { id, isExpanded, expandedIds } when the expanded items change
 * @returns {Object} { expandedIds, props, expandAll, collapseAll, canExpandAll, canCollapseAll }
 */
const useAccordionState = (options = {}) => {
    const {
        defaultExpandedIds = [],
        isMultiExpand = false,
        shouldKeepOneExpanded = false,
        onChange = useAccordionState.onChange,
    } = options;
    const [expandedIds, setExpandedIds] = useState(defaultExpandedIds);
    const [itemIds, setItemIds] = useState([]);
    const canExpandAll = isMultiExpand;
    const canCollapseAll = !shouldKeepOneExpanded;

    const update = (nextIds, change) => {
        setExpandedIds(nextIds);
        onChange(change);
    };

    const expandAll = () => {
        if (!canExpandAll) {
            warn('expandAll needs isMultiExpand, so nothing was expanded.');

            return;
        }

        update(itemIds, { expandedIds: itemIds });
    };

    const collapseAll = () => {
        if (!canCollapseAll) {
            warn(
                "collapseAll can't be used with shouldKeepOneExpanded, so nothing was collapsed.",
            );

            return;
        }

        update([], { expandedIds: [] });
    };

    const handleChange = (change) => {
        update(change.expandedIds, change);
    };

    return {
        expandedIds,
        canExpandAll,
        canCollapseAll,
        expandAll,
        collapseAll,
        props: {
            expandedIds,
            isMultiExpand,
            shouldKeepOneExpanded,
            onChange: handleChange,
            onItemIdsChange: setItemIds,
        },
    };
};

useAccordionState.onChange = () => Promise.resolve();

export default useAccordionState;
