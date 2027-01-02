import cx from 'classnames';
import { BadgeAffirmative, BadgeDanger } from '@driponfleek/bankai-ui-badges';
import {
    BankaiCircleCheck,
    BankaiTriangleAlert,
} from '@driponfleek/bankai-ui-icons';
import { Tooltip } from '@driponfleek/bankai-ui-tooltips';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';

// Utils
import {
    getContrastBadgeLabel,
    getContrastDetail,
    getContrastStatus,
} from '../../utils/contrastUtils';

// Styles
import './styles/contrast-badge.scss';

const baseCls = genSBBaseCls('contrast-badge');

/**
 * Badge showing whether a token passes its contrast check, with the details
 * in a tooltip. Renders nothing without a check.
 * @param {Object} props
 * @param {{ isPassing: boolean, contrast: number, against: string, required: number }} [props.check] - The contrast check
 * @param {string} [props.modeLabel] - The mode's display name, e.g. "Light"
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the badge
 */
const ContrastBadge = (props) => {
    const { check, modeLabel, contextCls } = props;

    if (!check) {
        return undefined;
    }

    const { isPassing } = check;
    const StatusBadge = isPassing ? BadgeAffirmative : BadgeDanger;
    const Icon = isPassing ? BankaiCircleCheck : BankaiTriangleAlert;

    return (
        <Tooltip
            ariaLabel={getContrastBadgeLabel(check, modeLabel)}
            content={getContrastDetail(check)}
            contextCls={`${baseCls}__tooltip`}
        >
            <StatusBadge contextCls={cx(baseCls, contextCls)}>
                <span className={`${baseCls}__icon`} aria-hidden="true">
                    <Icon />
                </span>
                {getContrastStatus(check)}
            </StatusBadge>
        </Tooltip>
    );
};

export default ContrastBadge;
