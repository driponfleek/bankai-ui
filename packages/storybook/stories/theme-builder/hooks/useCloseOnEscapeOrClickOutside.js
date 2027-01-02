import { useEffect } from 'react';

// TODO: Remove once ColorPickerInput's Escape and click-outside checks move
// into helper-utils
/**
 * Calls onClose on Escape or a click outside the container while isOpen.
 * @param {boolean} isOpen - Whether the element is open
 * @param {{ current: HTMLElement }} containerRef - Ref to the container
 * @param {Function} onClose - Called to close it
 */
const useCloseOnEscapeOrClickOutside = (isOpen, containerRef, onClose) => {
    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }

        const handleKeyDown = (evt) => {
            if (evt.key === 'Escape') {
                onClose();
            }
        };
        const handleMouseUp = (evt) => {
            if (!containerRef.current?.contains(evt.target)) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('mouseup', handleMouseUp);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isOpen, containerRef, onClose]);
};

export default useCloseOnEscapeOrClickOutside;
