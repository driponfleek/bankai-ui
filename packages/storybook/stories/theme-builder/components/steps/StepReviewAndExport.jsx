import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ThemeBuilderStepLayoutWithTokens from '../layouts/ThemeBuilderStepLayoutWithTokens';
import ReviewAndExportSidebar from '../sidebars/ReviewAndExportSidebar';

/**
 * Content of the Review & Export step.
 * @returns {React.ReactElement} The Review & Export step
 */
const StepReviewAndExport = () => {
    const baseCls = genSBBaseCls('theme-builder-step');

    return (
        <ThemeBuilderStepLayoutWithTokens
            contextCls={`${baseCls}__review-and-export`}
        >
            <ReviewAndExportSidebar />
        </ThemeBuilderStepLayoutWithTokens>
    );
};

export default StepReviewAndExport;
