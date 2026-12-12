import cx from 'classnames';
import { BankaiChevronRight } from '@driponfleek/bankai-ui-icons';
import Accordion from './Accordion';

// Styles
import './styles/accordion-tree.scss';

/**
 * Accordion with a tree look: the icon leads the trigger and turns when expanded. Takes the same props as Accordion.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {Function} [props.renderTriggerIcon] - Default render function for trigger icons; defaults to a chevron
 */
const AccordionTree = (props) => {
    const {
        contextCls,
        renderTriggerIcon = BankaiChevronRight,
        ...rest
    } = props;

    return (
        <Accordion
            {...rest}
            contextCls={cx('bankai-accordion-tree', contextCls)}
            renderTriggerIcon={renderTriggerIcon}
        />
    );
};

export default AccordionTree;
