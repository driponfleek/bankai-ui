import {
    ColorSwatchSimple,
    genSBBaseCls,
} from '@driponfleek/bankai-lib-storybook';
import CopyTokenValueBtn from '../../../../sb-components/buttons/CopyTokenValueBtn';
import ContrastBadge from '../badges/ContrastBadge';

// Utils
import {
    getTokenColorMeta,
    getTokenCopyLabel,
} from '../../utils/tokenTableUtils';

// Styles
import './styles/token-table-color-cell.scss';

const baseCls = genSBBaseCls('token-table-color-cell');

/**
 * A token's color in one mode, with its copy button and contrast badge.
 * @param {Object} props
 * @param {string} [props.token] - Design token name
 * @param {string} [props.modeLabel] - The mode's display name, e.g. "Light"
 * @param {string} [props.color] - The token's color in this mode
 * @param {{ isPassing: boolean, contrast: number, against: string, required: number }} [props.check] - The contrast check, if the token has one
 */
const TokenTableColorCell = (props) => {
    const { token, modeLabel, color, check } = props;
    const { hex, isTransparent, text } = getTokenColorMeta(color);
    const copyLabel = getTokenCopyLabel({
        token,
        modeLabel,
        value: isTransparent ? text : hex,
    });

    return (
        <div className={baseCls}>
            <ColorSwatchSimple
                contextCls={`${baseCls}__swatch`}
                color={color}
            />
            <span className={`${baseCls}__value`}>{text}</span>
            <CopyTokenValueBtn
                ariaLabel={copyLabel}
                color={hex}
                isTransparent={isTransparent}
                token={token}
            />
            <ContrastBadge check={check} modeLabel={modeLabel} />
        </div>
    );
};

export default TokenTableColorCell;
