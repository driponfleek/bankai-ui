export const getTextInputExtantProps = (props) => {
    const {
        hasError = false,
        isDisabled = false,
        isReadOnly = false,
        isTextarea = false,
        shouldAutoFocus = false,
        shouldSpellCheck = false,
        ...rest
    } = props ?? {};

    return {
        ...rest,
        ...(hasError && { 'aria-invalid': hasError }),
        ...(isDisabled && { disabled: isDisabled }),
        ...(isReadOnly && { readOnly: isReadOnly }),
        ...(shouldAutoFocus && { autoFocus: shouldAutoFocus }),
        ...(shouldSpellCheck && { spellCheck: shouldSpellCheck }),
        ...(!isTextarea && { type: 'text' }),
    };
};

export const getProtectedInputExtantProps = (props) => {
    const { autoComplete, isProtected = true, ...rest } = props ?? {};
    const isAutoCompleteValid =
        autoComplete === 'off' ||
        autoComplete === 'current-password' ||
        autoComplete === 'new-password';

    return {
        ...getTextInputExtantProps(rest),
        autoComplete: isAutoCompleteValid ? autoComplete : 'off',
        type: isProtected ? 'password' : 'text',
        spellCheck: false,
    };
};

export const getToggleInputExtantProps = (props) => {
    const {
        contextCls,
        isChecked,
        isDisabled,
        isRadio,
        data,
        onChange,
        renderCheckedIcon,
        ...rest
    } = props ?? {};

    return {
        ...rest,
        disabled: isDisabled,
        checked: isChecked,
    };
};

export const getToggleSwitchExtantProps = (props) => {
    const {
        contextCls,
        id,
        name,
        value,
        isBusy,
        isChecked,
        isDefaultChecked,
        isDisabled,
        onChange,
        renderBusyIcon,
        renderOffIcon,
        renderOnIcon,
        ...rest
    } = props ?? {};

    return rest;
};

/**
 * Picks which render function fills the toggle switch track.
 * @param {Object} params
 * @param {boolean} params.isBusy - Whether the switch is busy
 * @param {boolean} params.isOn - Whether the switch is on
 * @param {Function} params.renderBusyIcon - Renders the track content while busy
 * @param {Function} [params.renderOffIcon] - Renders the track content while off
 * @param {Function} [params.renderOnIcon] - Renders the track content while on
 * @returns {Function|undefined} The render function to call, if any
 */
export const getToggleSwitchContentRenderer = ({
    isBusy,
    isOn,
    renderBusyIcon,
    renderOffIcon,
    renderOnIcon,
}) => {
    if (isBusy) {
        return renderBusyIcon;
    }

    return isOn ? renderOnIcon : renderOffIcon;
};
