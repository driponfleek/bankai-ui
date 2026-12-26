import { renderHook } from '@testing-library/react';
import useCloseOnEscapeOrClickOutside from '../useCloseOnEscapeOrClickOutside';

describe('useCloseOnEscapeOrClickOutside', () => {
    const container = document.createElement('div');
    const inside = document.createElement('button');
    const containerRef = { current: container };

    container.appendChild(inside);
    document.body.appendChild(container);

    it('should close on Escape while open', () => {
        const onClose = jest.fn();

        renderHook(() =>
            useCloseOnEscapeOrClickOutside(true, containerRef, onClose),
        );
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should close on a click outside the container', () => {
        const onClose = jest.fn();

        renderHook(() =>
            useCloseOnEscapeOrClickOutside(true, containerRef, onClose),
        );
        document.body.dispatchEvent(
            new MouseEvent('mouseup', { bubbles: true }),
        );

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should not close on a click inside the container', () => {
        const onClose = jest.fn();

        renderHook(() =>
            useCloseOnEscapeOrClickOutside(true, containerRef, onClose),
        );
        inside.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));

        expect(onClose).not.toHaveBeenCalled();
    });

    it('should not listen while closed', () => {
        const onClose = jest.fn();

        renderHook(() =>
            useCloseOnEscapeOrClickOutside(false, containerRef, onClose),
        );
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

        expect(onClose).not.toHaveBeenCalled();
    });

    it('should stop listening after unmount', () => {
        const onClose = jest.fn();
        const { unmount } = renderHook(() =>
            useCloseOnEscapeOrClickOutside(true, containerRef, onClose),
        );

        unmount();
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

        expect(onClose).not.toHaveBeenCalled();
    });
});
