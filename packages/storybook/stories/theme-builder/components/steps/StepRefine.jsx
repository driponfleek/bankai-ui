import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';

/**
 * Content of the Refine step.
 * @returns {React.ReactElement} The Refine step
 */
const StepRefine = () => {
    const baseCls = genSBBaseCls('theme-builder-step');

    return <div className={`${baseCls} ${baseCls}--refine`} />;
};

export default StepRefine;
