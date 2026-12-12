import { useCallback, useContext, useState } from 'react';
import cx from 'classnames';
import AccordionContext from './context/AccordionContext';
import AccordionItemContext from './context/AccordionItemContext';

// Utils
import { getDomIds } from './utils/accordionUtils';

/**
 * One item in an Accordion. Compose it from AccordionHeader (or AccordionTrigger) and AccordionPanel, in either order.
 * @param {Object} props
 * @param {string} props.id - Unique item ID within the Accordion
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {Function} [props.onBlur] - Blur handler for the root element
 * @param {Function} [props.onFocus] - Focus handler for the root element
 */
const AccordionItem = (props) => {
    const {
        contextCls,
        id,
        onBlur = AccordionItem.onBlur,
        onFocus = AccordionItem.onFocus,
        children,
        ...rest
    } = props;
    const { expandedIds, lockedId, prefix, onItemFocusChange } =
        useContext(AccordionContext);
    const [hasStandaloneIcon, setHasStandaloneIcon] = useState(false);
    const registerIcon = useCallback(() => {
        setHasStandaloneIcon(true);

        return () => setHasStandaloneIcon(false);
    }, []);
    const baseCls = 'bankai-accordion-item';
    const isExpanded = expandedIds.includes(id);
    const isLocked = lockedId !== undefined && lockedId === id;
    const modCls = {
        [`${baseCls}--is-expanded`]: isExpanded,
        [`${baseCls}--is-locked`]: isLocked,
    };
    const itemContextValue = {
        id,
        hasStandaloneIcon,
        isExpanded,
        isLocked,
        registerIcon,
        ...getDomIds(prefix, id),
    };

    const handleFocus = (evt) => {
        onItemFocusChange(id);
        onFocus(evt);
    };

    const handleBlur = (evt) => {
        if (!evt.currentTarget.contains(evt.relatedTarget)) {
            onItemFocusChange();
        }

        onBlur(evt);
    };

    return (
        <div
            {...rest}
            className={cx(baseCls, modCls, contextCls)}
            onBlur={handleBlur}
            onFocus={handleFocus}
        >
            <AccordionItemContext value={itemContextValue}>
                {children}
            </AccordionItemContext>
        </div>
    );
};

AccordionItem.onBlur = () => Promise.resolve();
AccordionItem.onFocus = () => Promise.resolve();

export default AccordionItem;
