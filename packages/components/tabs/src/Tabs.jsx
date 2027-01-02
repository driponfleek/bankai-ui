import { Fragment, useEffect, useId, useRef, useState } from 'react';
import cx from 'classnames';
import Tab from './Tab';
import TabItem from './TabItem';
import TabPanel from './TabPanel';
import TabsList from './TabsList';
import TabsWrapper from './TabsWrapper';

// Utils
import {
    getArrowKeys,
    getDomIds,
    getIsTabEnabled,
    getModCls,
    getTabs,
    getRequestedTabWarnings,
    getTabsWarnings,
    getTargetIndex,
    resolveActiveTabId,
    splitChildren,
    warn,
} from './utils/tabsUtils';

// Constants
import VARIANTS from './const/variantsConst';

// Styles
import './styles/tabs.scss';

const { OVERLINE_SEGMENTED } = VARIANTS;

const renderDefaultTab = (tabProps) => <Tab {...tabProps} />;
const renderDefaultPanel = (panelProps) => <TabPanel {...panelProps} />;
const renderDefaultTabsList = (listProps) => <TabsList {...listProps} />;

/**
 * @param {Object} props
 * @param {string} [props.activeTabId] - Active tab ID (controlled)
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {string} [props.defaultActiveTabId] - Initially active tab ID (uncontrolled)
 * @param {string} [props.id] - Prefix for generated DOM IDs; defaults to a unique generated ID
 * @param {string} [props.variant] - Visual variant of the tabs
 * @param {boolean} [props.hasMicrointeractions] - Whether to enable microinteraction animations
 * @param {boolean} [props.isAutomaticSelection] - Whether arrow keys select tabs; by default they only move focus and Enter/Space selects
 * @param {boolean} [props.isVerticalTabs] - Whether to render tabs in a vertical layout
 * @param {Function} [props.onActivate] - Called with the tab ID when a tab becomes active
 * @param {Function} [props.onChange] - Called with the tab ID when the user selects a tab
 * @param {Function} [props.onDeactivate] - Called with the tab ID when the active tab is switched away from
 * @param {Function} [props.onTabContextMenu] - Called with { tabId, event } on right-click or Shift+F10
 * @param {Function} [props.onTabRemove] - Called with the tab ID on Delete; enables tab removal
 * @param {Function} [props.renderPanel] - Custom render function for panels, called with (panelProps, item); spread panelProps
 * @param {Function} [props.renderTab] - Custom render function for tabs, called with (tabProps, item); spread tabProps. A TabItem's own renderTab takes precedence
 * @param {Function} [props.renderTabsList] - Custom render function for the tab list; spread the props it receives
 */
const Tabs = (props) => {
    const {
        activeTabId: controlledActiveTabId,
        contextCls,
        defaultActiveTabId,
        hasMicrointeractions = true,
        id,
        isAutomaticSelection = false,
        isVerticalTabs = false,
        variant = OVERLINE_SEGMENTED,
        onActivate = Tabs.onActivate,
        onChange = Tabs.onChange,
        onDeactivate = Tabs.onDeactivate,
        onTabContextMenu,
        onTabRemove,
        renderPanel = renderDefaultPanel,
        renderTab = renderDefaultTab,
        renderTabsList = renderDefaultTabsList,
        children,
        ...rest
    } = props;
    const baseCls = 'bankai-tabs';
    const generatedId = useId();
    const prefix = id || generatedId;
    const { items, listElement, isListAtEnd, missingIdCount, unknownCount } =
        splitChildren(children, {
            ItemComponent: TabItem,
            ListComponent: TabsList,
        });
    const tabs = getTabs(items);
    const isControlled = controlledActiveTabId !== undefined;
    const [uncontrolledActiveTabId, setUncontrolledActiveTabId] =
        useState(defaultActiveTabId);
    const [focusedTabId, setFocusedTabId] = useState();
    const [pendingRemoval, setPendingRemoval] = useState();
    const [correction, setCorrection] = useState();
    const requestedTabId = isControlled
        ? controlledActiveTabId
        : uncontrolledActiveTabId;
    // Only while the removed tab is still the requested one
    const isRemovingActiveTab =
        !!pendingRemoval && requestedTabId === pendingRemoval.removedTabId;
    const activeTabId = resolveActiveTabId(
        tabs,
        requestedTabId,
        isRemovingActiveTab ? pendingRemoval.focusTabId : undefined,
    );

    const isNewCorrection =
        activeTabId !== undefined &&
        activeTabId !== requestedTabId &&
        (!isControlled ||
            correction?.fromTabId !== requestedTabId ||
            correction?.toTabId !== activeTabId);

    // Corrected during render; the effect below only reports it
    if (isNewCorrection) {
        setCorrection({
            fromTabId: requestedTabId,
            toTabId: activeTabId,
            shouldReportChange: isControlled,
            warnings: getRequestedTabWarnings(tabs, requestedTabId),
        });

        if (!isControlled) {
            setUncontrolledActiveTabId(activeTabId);
        }
    }

    const hasFocusedTab = tabs.some((tab) => tab.id === focusedTabId);
    const rovingTabId = hasFocusedTab
        ? focusedTabId
        : activeTabId ?? tabs[0]?.id;
    const listRef = useRef();
    const callbacksRef = useRef({});
    const prevActiveTabIdRef = useRef();
    // Joined so the warning effect only re-runs when the warnings change
    const warningsKey = getTabsWarnings(tabs, {
        missingIdCount,
        unknownCount,
    }).join('\n');
    const isPendingRemovalDone =
        !!pendingRemoval &&
        !tabs.some((tab) => tab.id === pendingRemoval.removedTabId);
    const modCls = getModCls(
        { hasMicrointeractions, isListAtEnd, isVerticalTabs, variant },
        baseCls,
    );

    useEffect(() => {
        callbacksRef.current = { onActivate, onChange, onDeactivate };
    });

    useEffect(() => {
        if (warningsKey) {
            warningsKey.split('\n').forEach(warn);
        }
    }, [warningsKey]);

    useEffect(() => {
        if (!correction) {
            return;
        }

        correction.warnings.forEach(warn);

        if (correction.shouldReportChange) {
            callbacksRef.current.onChange(correction.toTabId);
        }
    }, [correction]);

    useEffect(() => {
        const prevActiveTabId = prevActiveTabIdRef.current;

        if (prevActiveTabId === activeTabId) {
            return;
        }

        prevActiveTabIdRef.current = activeTabId;

        if (prevActiveTabId !== undefined) {
            callbacksRef.current.onDeactivate(prevActiveTabId);
        }

        if (activeTabId !== undefined) {
            callbacksRef.current.onActivate(activeTabId);
        }
    }, [activeTabId]);

    useEffect(() => {
        if (!pendingRemoval || !isPendingRemovalDone) {
            return;
        }

        const { tabDomId } = getDomIds(prefix, pendingRemoval.focusTabId);

        document.getElementById(tabDomId)?.focus();
    }, [pendingRemoval, isPendingRemovalDone, prefix]);

    const focusTab = (tabId) => {
        document.getElementById(getDomIds(prefix, tabId).tabDomId)?.focus();
    };

    const requestActivate = (tabId) => {
        if (!getIsTabEnabled(tabs, tabId) || tabId === activeTabId) {
            return;
        }

        if (!isControlled) {
            setUncontrolledActiveTabId(tabId);
        }

        onChange(tabId);
    };

    const removeTab = (tabId, index) => {
        const neighborTab = tabs[index + 1] ?? tabs[index - 1];

        setPendingRemoval({
            removedTabId: tabId,
            focusTabId: neighborTab?.id,
        });
        onTabRemove(tabId);
    };

    const handleListBlur = (event) => {
        if (!listRef.current?.contains(event.relatedTarget)) {
            setFocusedTabId();
        }
    };

    const getTabHandlers = (tab, index) => {
        const { id: tabId, isDisabled = false } = tab;

        return {
            onClick: () => requestActivate(tabId),
            onContextMenu: (event) => onTabContextMenu?.({ tabId, event }),
            onFocus: (event) => {
                setFocusedTabId(tabId);
                event.currentTarget.scrollIntoView?.({
                    block: 'nearest',
                    inline: 'nearest',
                });
            },
            onKeyDown: (event) => {
                const { key, shiftKey } = event;

                if (key === 'F10' && shiftKey) {
                    if (onTabContextMenu) {
                        event.preventDefault();
                        onTabContextMenu({ tabId, event });
                    }

                    return;
                }

                if (key === 'Enter' || key === ' ') {
                    event.preventDefault();
                    requestActivate(tabId);

                    return;
                }

                if (key === 'Delete') {
                    if (onTabRemove && !isDisabled) {
                        event.preventDefault();
                        removeTab(tabId, index);
                    }

                    return;
                }

                const isRTL =
                    window.getComputedStyle(event.currentTarget).direction ===
                    'rtl';
                const targetIndex = getTargetIndex(
                    key,
                    index,
                    tabs.length,
                    getArrowKeys(isVerticalTabs, isRTL),
                );

                if (targetIndex === -1) {
                    return;
                }

                event.preventDefault();
                const targetTabId = tabs[targetIndex].id;
                focusTab(targetTabId);

                if (isAutomaticSelection) {
                    requestActivate(targetTabId);
                }
            },
        };
    };

    const tabElements = tabs.map((tab, index) => {
        const {
            id: tabId,
            isDisabled = false,
            renderIcon,
            renderTab: renderItemTab,
            text,
        } = tab;
        const isActive = tabId === activeTabId;
        const { tabDomId, panelDomId } = getDomIds(prefix, tabId);
        const render = renderItemTab || renderTab;

        return (
            <Fragment key={tabId}>
                {render(
                    {
                        ...getTabHandlers(tab, index),
                        text,
                        renderIcon,
                        tabId,
                        isActive,
                        isDisabled,
                        isFocused: tabId === focusedTabId,
                        id: tabDomId,
                        role: 'tab',
                        'aria-selected': isActive,
                        'aria-controls': panelDomId,
                        'aria-disabled': isDisabled || undefined,
                        tabIndex: tabId === rovingTabId ? 0 : -1,
                    },
                    tab,
                )}
            </Fragment>
        );
    });

    const panelElements = items.map((item, index) => {
        const tab = tabs[index];
        const { id: tabId } = tab;
        const isActive = tabId === activeTabId;
        const { tabDomId, panelDomId } = getDomIds(prefix, tabId);

        return (
            <Fragment key={tabId}>
                {renderPanel(
                    {
                        tabId,
                        isActive,
                        id: panelDomId,
                        role: 'tabpanel',
                        'aria-labelledby': tabDomId,
                        hidden: !isActive,
                        tabIndex: 0,
                        children: item.props.children,
                    },
                    tab,
                )}
            </Fragment>
        );
    });

    const hasTabs = tabs.length > 0;
    const tabsList = (
        <div className={`${baseCls}__tabs-list-container`}>
            {renderTabsList({
                ...listElement?.props,
                isVerticalTabs,
                ref: listRef,
                onBlur: handleListBlur,
                children: tabElements,
            })}
        </div>
    );

    return (
        <TabsWrapper {...rest} contextCls={cx(baseCls, modCls, contextCls)}>
            {hasTabs && !isListAtEnd && tabsList}
            {hasTabs && (
                <div className={`${baseCls}__content-container`}>
                    {panelElements}
                </div>
            )}
            {hasTabs && isListAtEnd && tabsList}
        </TabsWrapper>
    );
};

Tabs.onActivate = () => Promise.resolve();
Tabs.onChange = () => Promise.resolve();
Tabs.onDeactivate = () => Promise.resolve();

export default Tabs;
