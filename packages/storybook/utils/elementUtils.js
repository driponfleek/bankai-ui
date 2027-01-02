/* eslint-disable import-x/prefer-default-export */
/**
 * Checks whether an element is hovered or has keyboard focus.
 * @param {Element} [el] - The element to check
 * @returns {boolean} True when the element is hovered or keyboard-focused
 */
export const getIsElHoveredOrFocused = (el) =>
    !!el && el.matches(':hover, :focus-visible');
