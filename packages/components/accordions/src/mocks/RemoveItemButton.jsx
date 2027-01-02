/**
 * Button that removes one accordion item, for tests.
 * @param {Object} props
 * @param {string} props.itemId - ID of the item to remove
 * @param {Function} props.onRemove - Called with the item's ID
 * @returns {React.ReactElement} The button
 */
const RemoveItemButton = (props) => {
    const { itemId, onRemove } = props;
    const handleClick = () => {
        onRemove(itemId);
    };

    return (
        <button type="button" onClick={handleClick}>
            {`Remove ${itemId}`}
        </button>
    );
};

export default RemoveItemButton;
