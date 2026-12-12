import { useContext, useLayoutEffect } from 'react';
import cx from 'classnames';
import { BankaiChevronDown } from '@driponfleek/bankai-ui-icons';
import AccordionContext from './context/AccordionContext';
import AccordionItemContext from './context/AccordionItemContext';

/**
 * Expand/collapse icon placed anywhere in an AccordionHeader, such as after actions. The item's trigger then leaves out its own icon. Mouse only: hidden from assistive tech and the tab order, since the trigger already does the same thing.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {Function} [props.renderIcon] - Render function for the icon, called with ({ contextCls }, { isExpanded }); overrides the Accordion's renderTriggerIcon
 */
const AccordionIcon = (props) => {
    const { contextCls, renderIcon } = props;
    const { renderTriggerIcon, toggle } = useContext(AccordionContext);
    const { id, isExpanded, isLocked, registerIcon } =
        useContext(AccordionItemContext);
    const baseCls = 'bankai-accordion-icon';
    const modCls = {
        [`${baseCls}--is-expanded`]: isExpanded,
        [`${baseCls}--is-locked`]: isLocked,
    };
    const render = renderIcon ?? renderTriggerIcon ?? BankaiChevronDown;

    useLayoutEffect(() => registerIcon(), [registerIcon]);

    const handleClick = () => {
        toggle(id);
    };

    return (
        <button
            className={cx(baseCls, modCls, contextCls)}
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            onClick={handleClick}
        >
            {render({ contextCls: `${baseCls}__icon` }, { isExpanded })}
        </button>
    );
};

export default AccordionIcon;
