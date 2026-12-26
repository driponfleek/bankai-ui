// Utils
import {
    getSwatchStyle,
    getSwatchToggleButtonCls,
} from '../../utils/colorSwatchUtils';

// Styles
import './styles/swatch-toggle-button.scss';

const baseCls = 'bankai-sb-swatch-toggle-button';

/**
 * Color swatch toggle button.
 * @param {Object} props
 * @param {string} [props.id] - Button ID
 * @param {string} props.color - Hex color of the swatch
 * @param {string} props.label - Name of the color, for screen readers
 * @param {string} [props.note] - Short status shown under the hex, e.g. "Adjusted"
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {boolean} [props.isLabelVisible] - Whether the label shows; otherwise it's for screen readers only
 * @param {boolean} [props.isPressed] - Whether the swatch is selected
 * @param {boolean} [props.isDisabled] - Whether the swatch is disabled
 * @param {Object} [props.data] - Data passed back to onClick
 * @param {Function} [props.onClick] - Called with { e, data } when pressed
 */
const SwatchToggleButton = (props) => {
    const {
        id,
        color,
        label,
        note,
        isPressed = false,
        isDisabled = false,
        data,
        onClick = SwatchToggleButton.onClick,
    } = props;

    const handleClick = (e) => {
        onClick({ e, ...(data && { data }) });
    };

    return (
        <button
            aria-pressed={isPressed}
            className={getSwatchToggleButtonCls(props, baseCls)}
            disabled={isDisabled}
            id={id}
            type="button"
            onClick={handleClick}
        >
            <span
                aria-hidden="true"
                className={`${baseCls}__swatch`}
                style={getSwatchStyle(color)}
            />
            <span className={`${baseCls}__label`}>{label} </span>
            <span className={`${baseCls}__hex`}>{color}</span>
            {!!note && (
                <span className={`${baseCls}__note`}>
                    {/* Pause before the note for screen readers */}
                    <span className={`${baseCls}__sr-only`}>, </span>
                    {note}
                </span>
            )}
        </button>
    );
};

SwatchToggleButton.onClick = () => Promise.resolve();

export default SwatchToggleButton;
