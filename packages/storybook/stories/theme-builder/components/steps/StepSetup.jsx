import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';

/**
 * Content of the Setup step.
 * @returns {React.ReactElement} The Setup step
 */
const StepSetup = () => {
    const baseCls = genSBBaseCls('theme-builder-step');

    return <div className={`${baseCls} ${baseCls}--setup`} />;
};

export default StepSetup;
