import { useEffect, useId, useRef, useState } from 'react';
import cx from 'classnames';
import AccordionItem from './AccordionItem';
import AccordionContext from './context/AccordionContext';

// Utils
import {
    getAccordionWarnings,
    getChange,
    getExpansionWarnings,
    getIdsFromKey,
    getIdsKey,
    getItemIds,
    getLockedId,
    getNextItemsState,
    getToggledIds,
    resolveExpandedIds,
    warn,
} from './utils/accordionUtils';

/**
 * Unstyled accordion. Use a variant (AccordionCard, AccordionTree, AccordionLink) for a styled one.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {Array} [props.defaultExpandedIds] - Initially expanded item IDs (uncontrolled)
 * @param {Array} [props.expandedIds] - Expanded item IDs (controlled)
 * @param {boolean} [props.hasHeadings] - Whether each trigger is wrapped in a heading
 * @param {number} [props.headingLvl] - Heading level for the triggers; doesn't change how they look
 * @param {string} [props.id] - Prefix for generated DOM IDs; defaults to a unique generated ID
 * @param {boolean} [props.isMultiExpand] - Whether several items can be expanded at once
 * @param {boolean} [props.shouldKeepOneExpanded] - Whether one item must always stay expanded
 * @param {Function} [props.onChange] - Called with { id, isExpanded, expandedIds } when the expanded items change
 * @param {Function} [props.onItemIdsChange] - Called with the item IDs when items are added or removed
 * @param {Function} [props.renderTriggerIcon] - Default render function for trigger icons, called with ({ contextCls }, { isExpanded })
 */
const Accordion = (props) => {
    const {
        contextCls,
        defaultExpandedIds = [],
        expandedIds: controlledExpandedIds,
        hasHeadings = true,
        headingLvl = 3,
        id,
        isMultiExpand = false,
        shouldKeepOneExpanded = false,
        onChange = Accordion.onChange,
        onItemIdsChange = Accordion.onItemIdsChange,
        renderTriggerIcon,
        children,
        ...rest
    } = props;
    const baseCls = 'bankai-accordion';
    const generatedId = useId();
    const prefix = id || generatedId;
    const { itemIds, missingIdCount, unknownCount } = getItemIds(
        children,
        AccordionItem,
    );
    const itemIdsKey = getIdsKey(itemIds);
    const isControlled = controlledExpandedIds !== undefined;
    const [uncontrolledExpandedIds, setUncontrolledExpandedIds] =
        useState(defaultExpandedIds);
    const [focusedId, setFocusedId] = useState();
    const [correction, setCorrection] = useState();
    const requestedIds = isControlled
        ? controlledExpandedIds
        : uncontrolledExpandedIds;
    const [itemsState, setItemsState] = useState({
        key: itemIdsKey,
        ids: itemIds,
        removedIds: [],
        fallbackId: undefined,
        focusId: undefined,
    });
    let currentItemsState = itemsState;

    if (itemsState.key !== itemIdsKey) {
        currentItemsState = getNextItemsState(
            itemsState,
            itemIds,
            requestedIds,
            focusedId,
        );
        setItemsState(currentItemsState);
    }

    const { removedIds, fallbackId, focusId } = currentItemsState;
    const expandedIds = resolveExpandedIds({
        itemIds,
        requestedIds,
        removedIds,
        fallbackId,
        isMultiExpand,
        shouldKeepOneExpanded,
    });
    const expandedIdsKey = getIdsKey(expandedIds);
    const requestedIdsKey = getIdsKey(requestedIds);
    const isNewCorrection =
        expandedIdsKey !== requestedIdsKey &&
        (!isControlled ||
            correction?.fromKey !== requestedIdsKey ||
            correction?.toKey !== expandedIdsKey);

    // Corrected during render; the effect below only reports it
    if (isNewCorrection) {
        setCorrection({
            fromKey: requestedIdsKey,
            toKey: expandedIdsKey,
            warnings: getExpansionWarnings(requestedIds, expandedIds, {
                isMultiExpand,
                itemIds,
            }),
        });

        if (!isControlled) {
            setUncontrolledExpandedIds(expandedIds);
        }
    }

    const lockedId = getLockedId(itemIds, expandedIds, shouldKeepOneExpanded);
    const triggerRefs = useRef(new Map());
    const callbacksRef = useRef({});
    // Joined so the warning effect only re-runs when the warnings change
    const warningsKey = getAccordionWarnings(itemIds, {
        missingIdCount,
        unknownCount,
    }).join('\n');

    useEffect(() => {
        callbacksRef.current = { onChange, onItemIdsChange };
    });

    useEffect(() => {
        if (warningsKey) {
            warningsKey.split('\n').forEach(warn);
        }
    }, [warningsKey]);

    useEffect(() => {
        callbacksRef.current.onItemIdsChange(getIdsFromKey(itemIdsKey));
    }, [itemIdsKey]);

    useEffect(() => {
        if (!correction) {
            return;
        }

        correction.warnings.forEach(warn);
        callbacksRef.current.onChange(
            getChange(
                getIdsFromKey(correction.fromKey),
                getIdsFromKey(correction.toKey),
            ),
        );
    }, [correction]);

    useEffect(() => {
        if (focusId === undefined) {
            return;
        }

        const { activeElement } = document;

        if (!activeElement || activeElement === document.body) {
            triggerRefs.current.get(focusId)?.focus();
        }
        // itemIdsKey re-runs it for each removal, even when focusId is the same
    }, [focusId, itemIdsKey]);

    const toggle = (itemId) => {
        if (itemId === lockedId) {
            return;
        }

        const nextIds = getToggledIds(expandedIds, itemId, isMultiExpand);

        if (!isControlled) {
            setUncontrolledExpandedIds(nextIds);
        }

        onChange({
            id: itemId,
            isExpanded: nextIds.includes(itemId),
            expandedIds: nextIds,
        });
    };

    const registerTrigger = (itemId, node) => {
        if (node) {
            triggerRefs.current.set(itemId, node);
        } else {
            triggerRefs.current.delete(itemId);
        }
    };

    const contextValue = {
        expandedIds,
        hasHeadings,
        headingLvl,
        lockedId,
        prefix,
        renderTriggerIcon,
        onItemFocusChange: setFocusedId,
        registerTrigger,
        toggle,
    };

    return (
        <div {...rest} className={cx(baseCls, contextCls)}>
            <AccordionContext value={contextValue}>{children}</AccordionContext>
        </div>
    );
};

Accordion.onChange = () => Promise.resolve();
Accordion.onItemIdsChange = () => Promise.resolve();

export default Accordion;
