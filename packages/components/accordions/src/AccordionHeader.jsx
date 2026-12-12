import cx from 'classnames';

/**
 * Row holding an AccordionTrigger and anything rendered beside it, such as actions. Only the trigger goes inside the heading.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 */
const AccordionHeader = (props) => {
    const { contextCls, children, ...rest } = props;

    return (
        <div {...rest} className={cx('bankai-accordion-header', contextCls)}>
            {children}
        </div>
    );
};

export default AccordionHeader;
