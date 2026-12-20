import { ColorSwatch, genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import { IFLFormFieldComposer } from '@driponfleek/bankai-ui-form-elements';
import { Dropdown } from '@driponfleek/bankai-ui-form-elements-rw';
import CanvasVariantMenuOp from './CanvasVariantMenuOp';

const DropdownInput = IFLFormFieldComposer(Dropdown);

/**
 * The chosen variant's hex, for the closed dropdown; the swatch card above
 * it already shows the color.
 * @param {Object} props
 * @param {{hex: string}} [props.item]
 * @returns {string}
 */
const renderValue = ({ item } = {}) => item?.hex ?? '';

/**
 * Canvas or canvas-alt variant picker, shown as a swatch card like the
 * palette generator's: the card shows the chosen variant and the dropdown
 * lists the variants as swatches.
 * @param {Object} props
 * @param {string} [props.label] - Dropdown label
 * @param {Array<{id: number, hex: string, text: string, note?: string, isDisabled: boolean}>} [props.options] - Variants, from getCanvasVariantOps
 * @param {number} [props.value] - The chosen variant's lightness
 * @param {string} [props.fieldId] - Passed as the second argument to onChange, e.g. "canvas" or "canvasAlt"
 * @param {Function} [props.onChange] - Called with the chosen option and fieldId
 */
const CanvasVariantSwatch = (props) => {
    const {
        label,
        options = [],
        value,
        fieldId,
        onChange = CanvasVariantSwatch.onChange,
    } = props;
    const baseCls = genSBBaseCls('canvas-variant-swatch');
    const selectedOption = options.find((option) => option.id === value);
    const handleChange = (option) => {
        onChange(option, fieldId);
    };

    return (
        <ColorSwatch contextCls={baseCls} color={selectedOption?.hex} isCard>
            <DropdownInput
                labelProps={{ content: label }}
                data={options}
                disabledOptions={options.filter((option) => option.isDisabled)}
                value={selectedOption}
                dataKey="id"
                textField="text"
                renderListItem={CanvasVariantMenuOp}
                renderValue={renderValue}
                onChange={handleChange}
            />
        </ColorSwatch>
    );
};

CanvasVariantSwatch.onChange = () => Promise.resolve();

export default CanvasVariantSwatch;
