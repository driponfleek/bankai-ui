import cx from 'classnames';
import Accordion from './Accordion';

// Styles
import './styles/accordion-link.scss';

/**
 * Accordion styled as a link-like "Show more" trigger. Takes the same props as Accordion; triggers aren't wrapped in headings unless hasHeadings is set.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {boolean} [props.hasHeadings] - Whether each trigger is wrapped in a heading
 */
const AccordionLink = (props) => {
    const { contextCls, hasHeadings = false, ...rest } = props;

    return (
        <Accordion
            {...rest}
            contextCls={cx('bankai-accordion-link', contextCls)}
            hasHeadings={hasHeadings}
        />
    );
};

export default AccordionLink;
