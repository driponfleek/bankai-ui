import { useCallback, useMemo, useReducer, useState } from 'react';
import { Tab, Tabs, TabItem, VARIANTS } from '@driponfleek/bankai-ui-tabs';
import { BankaiLock } from '@driponfleek/bankai-ui-icons';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import StoryLayout from '../../sb-components/layout/StoryLayout';
import ThemeBuilderTabBar from './components/tabs/ThemeBuilderTabBar';
import StepSetup from './components/steps/StepSetup';
import StepRefine from './components/steps/StepRefine';
import StepReviewAndExport from './components/steps/StepReviewAndExport';
import ThemeBuilderContext from './context/ThemeBuilderContext';
import themeBuilderReducer from './state/themeBuilderReducer';
import { THEME_BUILDER_INITIAL_STATE } from './state/themeBuilderInitialState';

// Utils
import { getAreSeedsComplete } from './utils/themeBuilderStateUtils';
import { getLocale } from '../../utils/localeUtils';

// Constants
import { THEME_BUILDER_ACTIONS } from './const/themeBuilderActionTypesConst';
import {
    LOCALE_PREFIX,
    LOCK_MESSAGE_ID,
    STEP_IDS,
} from './const/themeBuilderConst';

// Styles
import './styles/story-theme-builder.scss';

/**
 * Renders the step tabs inside the tab bar, next to the settings actions.
 * @param {Object} listProps - Props from Tabs for the tab list
 * @returns {React.ReactElement} The tab bar holding the tab list
 */
const renderTabsList = (listProps) => (
    <ThemeBuilderTabBar listProps={listProps} />
);

/**
 * Renders the lock icon on a locked step's tab. It's decorative: the tab's
 * aria-disabled already tells assistive technology the step is locked.
 * @param {Object} iconProps - Props from the tab, including contextCls
 * @returns {React.ReactElement} The lock icon
 */
const renderLockIcon = (iconProps) => (
    <BankaiLock {...iconProps} aria-hidden="true" />
);

/**
 * Renders a locked step's tab, pointing it at the lock message so assistive
 * technology says why the step is locked.
 * @param {Object} tabProps - Props from Tabs for the tab
 * @returns {React.ReactElement} The locked tab
 */
const renderLockedTab = (tabProps) => (
    <Tab {...tabProps} aria-describedby={LOCK_MESSAGE_ID} />
);

/**
 * Builds a step's tab label with its number, so the order of the steps
 * reads at a glance.
 * @param {number} number - The step's position, starting at 1
 * @param {string} key - The step's key under steps in the locale file
 * @returns {string} The numbered label, e.g. "1. Setup"
 */
const getStepLabel = (number, key) =>
    `${number}. ${getLocale(`${LOCALE_PREFIX}.steps.${key}`)}`;

const { UNDERLINE_SEGMENTED } = VARIANTS;

/**
 * Theme Builder page. It uses the full width of the screen because the
 * builder's controls and previews sit side by side.
 * @returns {React.ReactElement} The Theme Builder page
 */
const StoryThemeBuilder = () => {
    const baseCls = genSBBaseCls('theme-builder');
    const [state, dispatch] = useReducer(
        themeBuilderReducer,
        THEME_BUILDER_INITIAL_STATE,
    );
    const [activeStepId, setActiveStepId] = useState(STEP_IDS.SETUP);
    // Resetting locks Refine and Review & Export again, so the builder
    // goes back to Setup rather than staying on a locked step
    const resetBuilder = useCallback(() => {
        dispatch({ type: THEME_BUILDER_ACTIONS.RESET });
        setActiveStepId(STEP_IDS.SETUP);
    }, []);
    const contextValue = useMemo(
        () => ({ state, dispatch, resetBuilder }),
        [state, resetBuilder],
    );
    // Refine and Review & Export need tokens, and there are none until
    // every seed has a color
    const areLaterStepsLocked = !getAreSeedsComplete(state);
    const lockedStepIcon = areLaterStepsLocked ? renderLockIcon : undefined;
    const lockedStepTab = areLaterStepsLocked ? renderLockedTab : undefined;

    return (
        <StoryLayout
            contextCls={baseCls}
            title={getLocale('titles.themeBuilder')}
            isFullWidth
        >
            <ThemeBuilderContext value={contextValue}>
                <Tabs
                    contextCls={`${baseCls}__steps`}
                    activeTabId={activeStepId}
                    renderTabsList={renderTabsList}
                    onChange={setActiveStepId}
                    variant={UNDERLINE_SEGMENTED}
                >
                    <TabItem
                        id={STEP_IDS.SETUP}
                        text={getStepLabel(1, 'setup')}
                    >
                        <StepSetup />
                    </TabItem>
                    <TabItem
                        id={STEP_IDS.REFINE}
                        isDisabled={areLaterStepsLocked}
                        renderIcon={lockedStepIcon}
                        renderTab={lockedStepTab}
                        text={getStepLabel(2, 'refine')}
                    >
                        <StepRefine />
                    </TabItem>
                    <TabItem
                        id={STEP_IDS.REVIEW_AND_EXPORT}
                        isDisabled={areLaterStepsLocked}
                        renderIcon={lockedStepIcon}
                        renderTab={lockedStepTab}
                        text={getStepLabel(3, 'reviewAndExport')}
                    >
                        <StepReviewAndExport />
                    </TabItem>
                </Tabs>
            </ThemeBuilderContext>
        </StoryLayout>
    );
};

export default StoryThemeBuilder;
