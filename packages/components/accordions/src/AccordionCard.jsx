import cx from 'classnames';
import Accordion from './Accordion';

// Styles
import './styles/accordion-card.scss';

/**
 * Accordion where each item is a card, with the icon on the trailing side. Takes the same props as Accordion.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 */
const AccordionCard = (props) => {
    const { contextCls, ...rest } = props;

    return (
        <Accordion
            {...rest}
            contextCls={cx('bankai-accordion-card', contextCls)}
        />
    );
};

export default AccordionCard;
