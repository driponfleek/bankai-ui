import { ColorSwatch, genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import { IFLFormFieldComposer } from '@driponfleek/bankai-ui-form-elements';
import { Dropdown } from '@driponfleek/bankai-ui-form-elements-rw';
import ColorPaletteGenSwatchMenuOp from './ColorPaletteGenSwatchMenuOp';
import { getSwatchLabel } from '../utils/colorPaletteGenStoryUtils';

// Styles
import './styles/color-palette-gen-swatch.scss';

const DropdownInput = IFLFormFieldComposer(Dropdown);

/**
 * @param {Object} props
 * @param {string} [props.color] - Current color value shown in the swatch and selected in the dropdown
 * @param {string} [props.token] - Semantic color token name used to derive the dropdown label
 * @param {string|React.ReactNode} [props.label] - Dropdown label; defaults to one built from the token name
 * @param {boolean} [props.isDisabled] - When true, disables the color picker dropdown
 * @param {Array<Object>} [props.options] - Available color options for the dropdown
 * @param {Function} [props.onChange] - Called with { token, value } when the selected color changes
 */
const ColorPaletteGenSwatch = (props) => {
    const {
        color,
        token = '',
        label,
        isDisabled = false,
        options = [],
        onChange = () => Promise.resolve(),
    } = props;
    const baseCls = genSBBaseCls('color-palette-gen-swatch');
    const labelText = label ?? getSwatchLabel(token);

    const handleChange = (value) => {
        onChange({ token, value });
    };

    return (
        <ColorSwatch contextCls={baseCls} color={color} isCard>
            <DropdownInput
                labelProps={{ content: labelText }}
                data={options}
                value={color}
                isDisabled={isDisabled}
                renderListItem={ColorPaletteGenSwatchMenuOp}
                onChange={handleChange}
            />
        </ColorSwatch>
    );
};

export default ColorPaletteGenSwatch;
