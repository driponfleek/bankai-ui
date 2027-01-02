import { Button } from '@driponfleek/bankai-ui-buttons';
import { BankaiX } from '@driponfleek/bankai-ui-icons';
import { Fieldset } from '@driponfleek/bankai-ui-form-elements';
import { Tooltip, POSITIONS } from '@driponfleek/bankai-ui-tooltips';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SwatchRadioGroup from '../form-elements/SwatchRadioGroup';

// Utils
import { getLocale } from '../../../../utils/localeUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

// Styles
import './styles/adjust-color.scss';

const baseCls = genSBBaseCls('theme-builder-adjust-color');
const LOCALE_KEY = `${LOCALE_PREFIX}.adjustColor`;

/**
 * Panel for adjusting a suggested color to a lighter or darker option.
 * @param {Object} props
 * @param {string} props.legend - Panel label
 * @param {string} props.defaultColor - Generated hex, shown first as Default
 * @param {string[]} [props.colors] - Options after the default
 * @param {string} [props.value] - Hex of the selected option
 * @param {Function} [props.onColorChange] - Called with { e, value } when an option is picked
 * @param {Function} [props.onCancelClick] - Called when Cancel is pressed
 * @returns {React.ReactElement} The panel
 */
const AdjustColor = (props) => {
    const {
        legend,
        defaultColor,
        colors = [],
        value,
        onColorChange = AdjustColor.onColorChange,
        onCancelClick = AdjustColor.onCancelClick,
    } = props;
    const cancelLabel = getLocale(`${LOCALE_KEY}.cancel`);

    return (
        <Fieldset contextCls={baseCls} legend={legend}>
            <Tooltip
                content={cancelLabel}
                position={POSITIONS.TOP}
                shouldWrapChildrenInBtn={false}
            >
                <Button
                    aria-label={cancelLabel}
                    contextCls={`${baseCls}__cancel-btn`}
                    renderIcon={BankaiX}
                    onClick={onCancelClick}
                />
            </Tooltip>
            <Paragraph>{getLocale(`${LOCALE_KEY}.description`)}</Paragraph>
            <SwatchRadioGroup
                colors={colors}
                defaultColor={defaultColor}
                label={legend}
                value={value}
                onChange={onColorChange}
            />
        </Fieldset>
    );
};

AdjustColor.onColorChange = () => Promise.resolve();
AdjustColor.onCancelClick = () => Promise.resolve();

export default AdjustColor;
