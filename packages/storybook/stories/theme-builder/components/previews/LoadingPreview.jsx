import { Heading } from '@driponfleek/bankai-ui-typography';
import {
    LoadingSpinners,
    LOADING_SPINNERS_VARIANTS,
} from '@driponfleek/bankai-ui-loading';

/**
 * Loading example for the theme preview.
 * @param {Object} props
 * @param {string} props.baseCls - The preview's base class
 * @param {number} [props.headingLvl] - The preview's heading level
 */
const LoadingPreview = (props) => {
    const { baseCls, headingLvl = 2 } = props;

    return (
        <div className={`${baseCls}__example ${baseCls}__loading-example`}>
            <Heading
                headingLvl={headingLvl + 1}
                contextCls={`${baseCls}__example-title`}
            >
                Loading
            </Heading>
            <div className={`${baseCls}__example-inner`}>
                <LoadingSpinners variant={LOADING_SPINNERS_VARIANTS.ARCS} />
                <LoadingSpinners variant={LOADING_SPINNERS_VARIANTS.CUBES} />
                <LoadingSpinners variant={LOADING_SPINNERS_VARIANTS.CYBER} />
            </div>
        </div>
    );
};

export default LoadingPreview;
