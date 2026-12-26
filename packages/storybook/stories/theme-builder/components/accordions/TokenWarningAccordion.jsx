import {
    AccordionItem,
    AccordionLink,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { BankaiTriangleAlert } from '@driponfleek/bankai-ui-icons';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import { getLocale } from '../../../../utils/localeUtils';
import { getContrastDetail } from '../../utils/contrastUtils';
import {
    getTokenWarningSummary,
    renderNoIcon,
} from '../../utils/tokenWarningUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

// Styles
import './styles/token-warning-accordion.scss';

const WARNING_PREFIX = `${LOCALE_PREFIX}.tokenWarning`;
const ITEM_ID = 'tokens';
const baseCls = genSBBaseCls('token-warning-accordion');

/**
 * Warning listing the tokens that fail contrast. Renders nothing when none fail.
 * @param {Object} props
 * @param {Array<{ tokenName: string, contrast: number, against: string, required: number }>} [props.failures] - The failing tokens
 */
const TokenWarningAccordion = (props) => {
    const { failures = [] } = props;

    if (failures.length === 0) {
        return undefined;
    }

    return (
        <AccordionLink contextCls={baseCls}>
            <AccordionItem id={ITEM_ID}>
                <div className={`${baseCls}__header`}>
                    <span className={`${baseCls}__icon`} aria-hidden="true">
                        <BankaiTriangleAlert />
                    </span>
                    <Paragraph contextCls={`${baseCls}__summary`}>
                        {getTokenWarningSummary(failures.length)}
                    </Paragraph>
                    <AccordionTrigger
                        contextCls={`${baseCls}__trigger`}
                        expandedLabel={getLocale(`${WARNING_PREFIX}.hide`)}
                        renderIcon={renderNoIcon}
                    >
                        {getLocale(`${WARNING_PREFIX}.show`)}
                    </AccordionTrigger>
                </div>
                <AccordionPanel contextCls={`${baseCls}__panel`}>
                    <ul className={`${baseCls}__list`}>
                        {failures.map((failure) => (
                            <li
                                key={`${failure.tokenName}-${failure.against}`}
                                className={`${baseCls}__list-item`}
                            >
                                <strong>{failure.tokenName}</strong>
                                {`: ${getContrastDetail(failure)}`}
                            </li>
                        ))}
                    </ul>
                </AccordionPanel>
            </AccordionItem>
        </AccordionLink>
    );
};

export default TokenWarningAccordion;
