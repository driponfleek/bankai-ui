import { useState } from 'react';
import { TabsList } from '@driponfleek/bankai-ui-tabs';
import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import { Tooltip, POSITIONS } from '@driponfleek/bankai-ui-tooltips';
import {
    BankaiDownload,
    BankaiReload,
    BankaiUpload,
} from '@driponfleek/bankai-ui-icons';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import ThemeBuilderResetModal from '../reset/ThemeBuilderResetModal';
import useThemeBuilder from '../../hooks/useThemeBuilder';
import {
    getHasAnySettings,
    getUnsetSeedCount,
} from '../../utils/themeBuilderStateUtils';
import { getLocale } from '../../../../utils/localeUtils';

// Constants
import { LOCALE_PREFIX, LOCK_MESSAGE_ID } from '../../const/themeBuilderConst';

// Styles
import './styles/theme-builder-tab-bar.scss';

/**
 * Builds the message saying how many seeds are left to set.
 * @param {number} count - Seeds still without a color
 * @returns {string} The message, worded for one seed or several
 */
const getLockMessage = (count) =>
    count === 1
        ? getLocale(`${LOCALE_PREFIX}.lockMessage.one`)
        : getLocale(`${LOCALE_PREFIX}.lockMessage.other`).replace(
              '{count}',
              count,
          );

/**
 * The row above the steps: the step tabs on one side and the settings
 * actions on the other, so both stay in view on every step.
 * @param {Object} props
 * @param {Object} props.listProps - Props from Tabs' renderTabsList; spread onto TabsList
 */
const ThemeBuilderTabBar = (props) => {
    const { listProps } = props;
    const baseCls = genSBBaseCls('theme-builder-tab-bar');
    const { state, resetBuilder } = useThemeBuilder();
    const [isResetModalOpen, setIsResetModalOpen] = useState(false);
    const hasAnySettings = getHasAnySettings(state);

    /**
     * Opens the reset confirmation.
     */
    const handleResetClick = () => {
        setIsResetModalOpen(true);
    };

    /**
     * Closes the reset confirmation without changing anything.
     */
    const handleResetCancel = () => {
        setIsResetModalOpen(false);
    };

    /**
     * Starts the builder over and closes the confirmation.
     */
    const handleResetConfirm = () => {
        resetBuilder();
        setIsResetModalOpen(false);
    };
    const unsetSeedCount = getUnsetSeedCount(state);
    const importLabel = getLocale(`${LOCALE_PREFIX}.actions.importSettings`);
    const exportLabel = getLocale(`${LOCALE_PREFIX}.actions.exportSettings`);
    const resetLabel = getLocale(`${LOCALE_PREFIX}.actions.reset`);

    return (
        <div className={baseCls}>
            <div className={`${baseCls}__steps`}>
                <TabsList
                    {...listProps}
                    aria-label={getLocale(`${LOCALE_PREFIX}.steps.label`)}
                />
                {unsetSeedCount > 0 && (
                    <Paragraph
                        contextCls={`${baseCls}__lock-message`}
                        id={LOCK_MESSAGE_ID}
                    >
                        {getLockMessage(unsetSeedCount)}
                    </Paragraph>
                )}
            </div>
            <div className={`${baseCls}__actions`}>
                {/* Icon-only to save room next to the tabs; the tooltip shows
                    the label on hover and focus, and aria-label names each
                    button for assistive technology */}
                <Tooltip
                    content={importLabel}
                    position={POSITIONS.BOTTOM}
                    shouldWrapChildrenInBtn={false}
                >
                    <ButtonSecondary
                        aria-label={importLabel}
                        renderIcon={BankaiUpload}
                    />
                </Tooltip>
                <Tooltip
                    content={exportLabel}
                    position={POSITIONS.BOTTOM}
                    shouldWrapChildrenInBtn={false}
                >
                    <ButtonSecondary
                        aria-label={exportLabel}
                        isDisabled={!hasAnySettings}
                        renderIcon={BankaiDownload}
                    />
                </Tooltip>
                <Tooltip
                    content={resetLabel}
                    position={POSITIONS.BOTTOM}
                    shouldWrapChildrenInBtn={false}
                >
                    <ButtonSecondary
                        aria-label={resetLabel}
                        isDestructive
                        isDisabled={!hasAnySettings}
                        renderIcon={BankaiReload}
                        onClick={handleResetClick}
                    />
                </Tooltip>
            </div>
            <ThemeBuilderResetModal
                isOpen={isResetModalOpen}
                onCancel={handleResetCancel}
                onConfirm={handleResetConfirm}
            />
        </div>
    );
};

export default ThemeBuilderTabBar;
