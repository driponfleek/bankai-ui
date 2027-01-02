import { useContext } from 'react';
import cx from 'classnames';
import { BankaiChevronDown } from '@driponfleek/bankai-ui-icons';
import AccordionContext from './context/AccordionContext';
import AccordionItemContext from './context/AccordionItemContext';

/**
 * Button that expands and collapses its AccordionItem. Wrapped in a heading unless the Accordion has hasHeadings off. Other props go on the button.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the button
 * @param {React.ReactNode} [props.expandedLabel] - Label shown while expanded, e.g. Hide specs when children is Show specs; leaves out aria-expanded so the state isn't announced twice
 * @param {Function} [props.onClick] - Click handler for the button
 * @param {Function} [props.renderIcon] - Render function for the icon, called with ({ contextCls }, { isExpanded }); overrides the Accordion's renderTriggerIcon. Not rendered when the item has an AccordionIcon
 */
const AccordionTrigger = (props) => {
    const {
        contextCls,
        expandedLabel,
        onClick = AccordionTrigger.onClick,
        renderIcon,
        children,
        ...rest
    } = props;
    const {
        hasHeadings,
        headingLvl,
        renderTriggerIcon,
        registerTrigger,
        toggle,
    } = useContext(AccordionContext);
    const {
        hasStandaloneIcon,
        id,
        isExpanded,
        isLocked,
        panelDomId,
        triggerDomId,
    } = useContext(AccordionItemContext);
    const baseCls = 'bankai-accordion-trigger';
    const hasExpandedLabel = expandedLabel !== undefined;
    const label = isExpanded && hasExpandedLabel ? expandedLabel : children;
    const modCls = {
        [`${baseCls}--is-expanded`]: isExpanded,
        [`${baseCls}--is-locked`]: isLocked,
    };
    const render = renderIcon ?? renderTriggerIcon ?? BankaiChevronDown;
    const icon = hasStandaloneIcon
        ? undefined
        : render({ contextCls: `${baseCls}__icon` }, { isExpanded });

    const handleClick = (evt) => {
        toggle(id);
        onClick(evt);
    };

    const handleRef = (node) => {
        registerTrigger(id, node);
    };

    const button = (
        <button
            {...rest}
            ref={handleRef}
            type="button"
            id={triggerDomId}
            className={cx(baseCls, modCls, contextCls)}
            aria-controls={panelDomId}
            aria-disabled={isLocked || undefined}
            aria-expanded={hasExpandedLabel ? undefined : isExpanded}
            onClick={handleClick}
        >
            <span className={`${baseCls}__text`}>{label}</span>
            {!!icon && (
                <span className={`${baseCls}__icon-container`} aria-hidden>
                    {icon}
                </span>
            )}
        </button>
    );

    if (!hasHeadings) {
        return button;
    }

    return (
        <div
            className={`${baseCls}-heading`}
            role="heading"
            aria-level={headingLvl}
        >
            {button}
        </div>
    );
};

AccordionTrigger.onClick = () => Promise.resolve();

export default AccordionTrigger;
