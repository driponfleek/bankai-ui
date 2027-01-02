import { useState, useEffect, useRef } from 'react';
import cx from 'classnames';
import { Button } from '@driponfleek/bankai-ui-buttons';
import { BankaiCheck, BankaiCopy } from '@driponfleek/bankai-ui-icons';
import { Tooltip } from '@driponfleek/bankai-ui-tooltips';
import {
    genSBBaseCls,
    copyTextToClipboard,
} from '@driponfleek/bankai-lib-storybook';

// Utils
import { getIsElHoveredOrFocused } from '../../utils/elementUtils';
import { getLocale } from '../../utils/localeUtils';

// Styles
import './styles/copy-token-value-btn.scss';

// TODO: This needs to be in Storybook Lib so the swatch there can use it.
// I Should evaluate other components to see if they should be in the lib too.
/**
 * Button that copies a token's value to the clipboard.
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the button
 * @param {string} [props.token] - Design token name used in the button's aria-label
 * @param {string} [props.color] - Color value to copy to the clipboard
 * @param {string} [props.ariaLabel] - Accessible label; overrides the one built from token
 * @param {boolean} [props.isTransparent] - When true, copies "transparent" instead of the color value
 */
const CopyTokenValueBtn = (props) => {
    const {
        contextCls,
        token,
        color,
        ariaLabel,
        isTransparent = false,
    } = props;
    const [copiedValue, setCopiedValue] = useState(undefined);
    const baseCls = genSBBaseCls('copy-token-value-btn');
    const Icon = !copiedValue ? BankaiCopy : BankaiCheck;
    const modCls = {
        [`${baseCls}--copied`]: !!copiedValue,
    };
    const handleClickTimeout = useRef(undefined);
    const tooltipInstance = useRef(undefined);
    const isConfirmingCopy = useRef(false);
    const handleClick = () => {
        isConfirmingCopy.current = true;
        setCopiedValue(isTransparent ? 'transparent' : color);
        tooltipInstance.current?.show();
    };
    const handleTooltipCreate = (instance) => {
        tooltipInstance.current = instance;
    };
    // Returning false cancels Tippy's hide
    const handleTooltipHide = () => !isConfirmingCopy.current;
    useEffect(() => {
        clearTimeout(handleClickTimeout.current);

        if (copiedValue) {
            copyTextToClipboard(copiedValue);
            handleClickTimeout.current = setTimeout(() => {
                const instance = tooltipInstance.current;

                isConfirmingCopy.current = false;
                setCopiedValue(undefined);

                if (!getIsElHoveredOrFocused(instance?.reference)) {
                    instance?.hide();
                }
            }, 1500);
        }

        return () => {
            clearTimeout(handleClickTimeout.current);
        };
    }, [copiedValue]);

    return (
        <>
            <Tooltip
                content={getLocale(
                    copiedValue
                        ? 'shared.copiedToClipboard'
                        : 'shared.copyColorToClipboard',
                )}
                shouldWrapChildrenInBtn={false}
                onCreate={handleTooltipCreate}
                onHide={handleTooltipHide}
            >
                <Button
                    aria-label={
                        ariaLabel ?? `Click to copy the value of ${token}`
                    }
                    contextCls={cx(baseCls, contextCls, modCls)}
                    onClick={handleClick}
                    renderIcon={Icon}
                />
            </Tooltip>
            <span className={`${baseCls}__status`} role="status">
                {copiedValue ? getLocale('shared.copiedToClipboard') : ''}
            </span>
        </>
    );
};

export default CopyTokenValueBtn;
