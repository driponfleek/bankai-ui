import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ThemeBuilderStepLayoutWithPreview from '../layouts/ThemeBuilderStepLayoutWithPreview';
import SetupSidebar from '../sidebars/SetupSidebar';

/**
 * Content of the Setup step.
 * @returns {React.ReactElement} The Setup step
 */
const StepSetup = () => {
    const baseCls = genSBBaseCls('theme-builder-step');

    return (
        <ThemeBuilderStepLayoutWithPreview contextCls={`${baseCls}__setup`}>
            <SetupSidebar />
        </ThemeBuilderStepLayoutWithPreview>
    );
};

export default StepSetup;
