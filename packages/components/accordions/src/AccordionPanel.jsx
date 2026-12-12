import { useContext, useRef } from 'react';
import cx from 'classnames';
import AccordionItemContext from './context/AccordionItemContext';
import usePanelVisibility from './hooks/usePanelVisibility';

/**
 * Content of an AccordionItem. Hidden while collapsed, and inert while its closing animation plays.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 */
const AccordionPanel = (props) => {
    const { contextCls, children, ...rest } = props;
    const { isExpanded, panelDomId, triggerDomId } =
        useContext(AccordionItemContext);
    const panelRef = useRef();
    const { isHidden, isClosing, hasToggled } = usePanelVisibility(
        isExpanded,
        panelRef,
    );
    const baseCls = 'bankai-accordion-panel';
    const modCls = {
        [`${baseCls}--is-expanded`]: isExpanded,
        [`${baseCls}--is-closing`]: isClosing,
        [`${baseCls}--has-toggled`]: hasToggled,
    };

    return (
        <div
            id={panelDomId}
            role="region"
            aria-labelledby={triggerDomId}
            {...rest}
            ref={panelRef}
            className={cx(baseCls, modCls, contextCls)}
            hidden={isHidden}
            inert={isClosing || undefined}
        >
            <div className={`${baseCls}__content`}>
                <div className={`${baseCls}__content-inner`}>{children}</div>
            </div>
        </div>
    );
};

export default AccordionPanel;
