import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';

/**
 * Content of the Review & Export step.
 * @returns {React.ReactElement} The Review & Export step
 */
const StepReviewAndExport = () => {
    const baseCls = genSBBaseCls('theme-builder-step');

    return <div className={`${baseCls} ${baseCls}--review-and-export`} />;
};

export default StepReviewAndExport;
