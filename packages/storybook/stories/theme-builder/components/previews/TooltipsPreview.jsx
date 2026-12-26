import { Heading } from '@driponfleek/bankai-ui-typography';
import {
    Tooltip,
    TooltipIcon,
    POSITIONS,
} from '@driponfleek/bankai-ui-tooltips';

/**
 * Tooltips example for the theme preview.
 * @param {Object} props
 * @param {string} props.baseCls - The preview's base class
 * @param {number} [props.headingLvl] - The preview's heading level
 */
const TooltipsPreview = (props) => {
    const { baseCls, headingLvl = 2 } = props;

    return (
        <div className={`${baseCls}__example ${baseCls}__tooltips-example`}>
            <Heading
                headingLvl={headingLvl + 1}
                contextCls={`${baseCls}__example-title`}
            >
                Tooltips
            </Heading>
            <div className={`${baseCls}__example-inner`}>
                <Tooltip
                    appendTo="parent"
                    ariaLabel="More info"
                    content="Here is some helpful information."
                    position={POSITIONS.RIGHT}
                    isOpen
                >
                    <TooltipIcon />
                </Tooltip>
            </div>
        </div>
    );
};

export default TooltipsPreview;
