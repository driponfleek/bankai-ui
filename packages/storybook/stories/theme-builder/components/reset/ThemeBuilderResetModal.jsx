import { Modal } from '@driponfleek/bankai-ui-modals';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import { getLocale } from '../../../../utils/localeUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

const RESET_MODAL_PREFIX = `${LOCALE_PREFIX}.resetModal`;
const ACTIONS = {
    CONFIRM: 'confirm',
    CANCEL: 'cancel',
};
const baseCls = genSBBaseCls('theme-builder-reset-modal');
const cancelBtnCls = `${baseCls}__cancel`;
const bodyId = `${baseCls}-body`;

/**
 * Moves focus to Cancel when the modal opens, so pressing Enter right away
 * can't wipe the user's work.
 */
const focusCancel = () => {
    document.querySelector(`.${cancelBtnCls}`)?.focus();
};

/**
 * Asks the user to confirm before the Theme Builder starts over, and
 * reminds them to export their settings first if they want to keep them.
 * @param {Object} props
 * @param {boolean} [props.isOpen] - Whether the modal is open
 * @param {Function} [props.onCancel] - Called when the user keeps their work (Cancel, Escape, the close button or the overlay)
 * @param {Function} [props.onConfirm] - Called when the user confirms the reset
 */
const ThemeBuilderResetModal = (props) => {
    const { isOpen = false, onCancel, onConfirm } = props;
    const modalActions = [
        {
            isPrimary: true,
            isDestructive: true,
            text: getLocale(`${RESET_MODAL_PREFIX}.confirm`),
            data: { action: ACTIONS.CONFIRM },
        },
        {
            contextCls: cancelBtnCls,
            text: getLocale(`${RESET_MODAL_PREFIX}.cancel`),
            data: { action: ACTIONS.CANCEL },
        },
    ];

    /**
     * Runs the reset or closes the modal, depending on the button clicked.
     * @param {{ data: { action: string } }} evt - Click details from the action button
     */
    const handleActionClick = (evt) => {
        if (evt?.data?.action === ACTIONS.CONFIRM) {
            onConfirm?.();

            return;
        }

        onCancel?.();
    };

    return (
        <Modal
            appElement={document.getElementById('storybook-root')}
            ariaDescribedby={bodyId}
            closeBtnARIALabel={getLocale(`${RESET_MODAL_PREFIX}.cancel`)}
            dialogContextCls={baseCls}
            headingProps={{ title: getLocale(`${RESET_MODAL_PREFIX}.title`) }}
            isOpen={isOpen}
            modalActions={modalActions}
            role="alertdialog"
            onActionClick={handleActionClick}
            onAfterOpen={focusCancel}
            onExit={onCancel}
        >
            <div id={bodyId}>
                <Paragraph>{getLocale(`${RESET_MODAL_PREFIX}.body`)}</Paragraph>
                <Paragraph>
                    {getLocale(`${RESET_MODAL_PREFIX}.saveTip`)}
                </Paragraph>
            </div>
        </Modal>
    );
};

export default ThemeBuilderResetModal;
