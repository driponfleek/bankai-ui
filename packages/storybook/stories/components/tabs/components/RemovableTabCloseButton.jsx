import { BankaiX } from '@driponfleek/bankai-ui-icons';

/**
 * Mouse-only close button for a removable tab; keyboard users press Delete.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the button
 * @param {string} props.tabId - ID of the tab to remove
 * @param {Function} props.onRemove - Called with the tab's ID
 * @returns {React.ReactElement} The button
 */
const RemovableTabCloseButton = (props) => {
    const { contextCls, tabId, onRemove } = props;
    const handleClick = () => {
        onRemove(tabId);
    };

    return (
        <button
            className={contextCls}
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            onClick={handleClick}
        >
            <BankaiX />
        </button>
    );
};

export default RemovableTabCloseButton;
