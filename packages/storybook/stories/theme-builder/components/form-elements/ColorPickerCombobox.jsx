import { useRef, useState } from 'react';
import { fixHexMissingHash } from '@driponfleek/bankai-lib-color-utils';
import { ColorPicker } from '@driponfleek/bankai-ui-form-elements';
import { Combobox } from '@driponfleek/bankai-ui-form-elements-rw';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ColorPickerComboboxTrigger from './ColorPickerComboboxTrigger';
import ColorPickerComboboxGroup from './ColorPickerComboboxGroup';
import ColorPickerComboboxOption from './ColorPickerComboboxOption';
import useCloseOnEscapeOrClickOutside from '../../hooks/useCloseOnEscapeOrClickOutside';
import { getLocale } from '../../../../utils/localeUtils';
import {
    getHexFromValue,
    getOptionKey,
} from './utils/colorPickerComboboxUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

// Styles
import './styles/color-picker-combobox.scss';

const baseCls = genSBBaseCls('color-picker-combobox');

/**
 * Color field with a list of colors to pick from and a color picker.
 * @param {Object} props
 * @param {string} [props.id] - Base ID for the field; the input's ID is `${id}_input`
 * @param {string} [props.color] - Current color
 * @param {Array<{ hex: string, group?: string, note?: string }>} [props.options] - Colors to pick from
 * @param {boolean} [props.hasError] - Whether the field is in an error state
 * @param {boolean} [props.isDisabled] - Whether the field is disabled
 * @param {Object} [props.inputProps] - Extra props for the input
 * @param {Function} [props.onChange] - Called with the new hex
 */
const ColorPickerCombobox = (props) => {
    const {
        id,
        color = '',
        options = [],
        hasError = false,
        isDisabled = false,
        inputProps,
        onChange = ColorPickerCombobox.onChange,
    } = props;
    const [isListOpen, setIsListOpen] = useState(false);
    const [isPickerOpen, setIsPickerOpen] = useState(false);
    const containerRef = useRef();

    useCloseOnEscapeOrClickOutside(isPickerOpen, containerRef, () =>
        setIsPickerOpen(false),
    );

    /**
     * Handles a change from the combobox.
     * @param {string|Object} value - Value from the combobox
     */
    const handleComboboxChange = (value) => {
        onChange(getHexFromValue(value));
    };

    /**
     * Handles the combobox opening or closing its list.
     * @param {boolean} isOpen - Whether the list should be open
     */
    const handleToggle = (isOpen) => {
        setIsListOpen(isOpen);

        if (isOpen) {
            setIsPickerOpen(false);
        }
    };

    /**
     * Toggles the color picker and closes the list.
     */
    const handleTriggerClick = () => {
        setIsListOpen(false);
        setIsPickerOpen((prev) => !prev);
    };

    /**
     * Handles a change from the color picker.
     * @param {string} newColor - Color from the picker
     */
    const handlePickerChange = (newColor) => {
        onChange(fixHexMissingHash(newColor));
    };

    // react-widgets calls these render props as functions

    /**
     * Renders a list item.
     * @param {{ item: Object }} listItemProps - Props from the combobox
     * @returns {React.ReactElement} The option
     */
    const renderListItem = ({ item }) => (
        <ColorPickerComboboxOption baseCls={baseCls} item={item} />
    );

    /**
     * Renders a list group heading.
     * @param {{ group: string }} listGroupProps - Props from the combobox
     * @returns {React.ReactElement} The heading
     */
    const renderListGroup = ({ group }) => (
        <ColorPickerComboboxGroup baseCls={baseCls} group={group} />
    );

    return (
        <div
            ref={containerRef}
            className={`${baseCls}${hasError ? ` ${baseCls}--has-error` : ''}`}
        >
            <div className={`${baseCls}__input-container`}>
                <Combobox
                    id={id}
                    contextCls={`${baseCls}__combobox`}
                    data={options}
                    dataKey={getOptionKey}
                    filter={false}
                    groupBy="group"
                    hasError={hasError}
                    inputProps={{ ...inputProps, maxLength: 7 }}
                    isDisabled={isDisabled}
                    isOpen={isListOpen}
                    renderListGroup={renderListGroup}
                    renderListItem={renderListItem}
                    shouldHideEmptyPopup
                    textField="hex"
                    value={color}
                    onChange={handleComboboxChange}
                    onToggle={handleToggle}
                />
            </div>
            <div className={`${baseCls}__trigger-container`}>
                <ColorPickerComboboxTrigger
                    ariaLabel={getLocale(
                        `${LOCALE_PREFIX}.colorPickerCombobox.openPicker`,
                    )}
                    baseCls={baseCls}
                    color={color}
                    isDisabled={isDisabled}
                    isPickerOpen={isPickerOpen}
                    onClick={handleTriggerClick}
                />
            </div>
            <div className={`${baseCls}__picker-container`}>
                {isPickerOpen && !isDisabled && (
                    <ColorPicker color={color} onChange={handlePickerChange} />
                )}
            </div>
        </div>
    );
};

ColorPickerCombobox.onChange = () => Promise.resolve();

export default ColorPickerCombobox;
