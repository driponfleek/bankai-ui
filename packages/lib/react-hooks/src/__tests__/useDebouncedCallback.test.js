import { act, renderHook } from '@driponfleek/bankai-lib-react-unit-test-utils';
import useDebouncedCallback from '../useDebouncedCallback';

describe('useDebouncedCallback', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('should call the callback once, with the last arguments, after the delay', () => {
        const callback = jest.fn();
        const { result } = renderHook(() =>
            useDebouncedCallback(callback, 200),
        );

        act(() => {
            result.current('a');
            result.current('b');
            result.current('c');
        });
        expect(callback).not.toHaveBeenCalled();

        act(() => {
            jest.advanceTimersByTime(200);
        });
        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith('c');
    });

    it('should keep the same debounced function across re-renders', () => {
        const callback = jest.fn();
        const { result, rerender } = renderHook(
            ({ cb }) => useDebouncedCallback(cb, 200),
            { initialProps: { cb: callback } },
        );
        const first = result.current;

        rerender({ cb: jest.fn() });
        expect(result.current).toBe(first);
    });

    it('should call the latest callback when calls span a re-render', () => {
        const first = jest.fn();
        const latest = jest.fn();
        const { result, rerender } = renderHook(
            ({ cb }) => useDebouncedCallback(cb, 200),
            { initialProps: { cb: first } },
        );

        act(() => {
            result.current('a');
        });
        rerender({ cb: latest });
        act(() => {
            result.current('b');
            jest.advanceTimersByTime(200);
        });

        expect(first).not.toHaveBeenCalled();
        expect(latest).toHaveBeenCalledTimes(1);
        expect(latest).toHaveBeenCalledWith('b');
    });

    it('should flush a pending call on unmount instead of dropping it', () => {
        const callback = jest.fn();
        const { result, unmount } = renderHook(() =>
            useDebouncedCallback(callback, 200),
        );

        act(() => {
            result.current('final');
        });
        unmount();

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith('final');
    });
});
