import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ThemeBuilderStepLayoutWithPreview from '../layouts/ThemeBuilderStepLayoutWithPreview';
import RefineSidebar from '../sidebars/RefineSidebar';

/**
 * Content of the Refine step.
 * @returns {React.ReactElement} The Refine step
 */
const StepRefine = () => {
    const baseCls = genSBBaseCls('theme-builder-step');

    return (
        <ThemeBuilderStepLayoutWithPreview contextCls={`${baseCls}__refine`}>
            <RefineSidebar />
        </ThemeBuilderStepLayoutWithPreview>
    );
};

export default StepRefine;
