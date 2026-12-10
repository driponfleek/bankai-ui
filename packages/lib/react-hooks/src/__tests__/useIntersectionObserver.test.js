import { renderHook } from '@driponfleek/bankai-lib-react-unit-test-utils';
import useIntersectionObserver from '../useIntersectionObserver';

let observers = [];

class MockIntersectionObserver {
    constructor(callback, options) {
        this.callback = callback;
        this.options = options;
        this.observe = jest.fn();
        this.disconnect = jest.fn();
        observers.push(this);
    }
}

describe('useIntersectionObserver', () => {
    beforeEach(() => {
        observers = [];
        window.IntersectionObserver = MockIntersectionObserver;
    });

    afterEach(() => {
        delete window.IntersectionObserver;
    });

    it('should observe the element and disconnect on unmount', () => {
        const ref = { current: document.createElement('div') };
        const { unmount } = renderHook(() =>
            useIntersectionObserver(ref, jest.fn()),
        );

        expect(observers).toHaveLength(1);
        expect(observers[0].observe).toHaveBeenCalledWith(ref.current);

        unmount();
        expect(observers[0].disconnect).toHaveBeenCalledTimes(1);
    });

    it('should pass options to the observer', () => {
        const ref = { current: document.createElement('div') };
        const root = document.createElement('div');
        renderHook(() =>
            useIntersectionObserver(ref, jest.fn(), {
                root,
                rootMargin: '10px',
                threshold: 0.5,
            }),
        );

        expect(observers[0].options).toEqual({
            root,
            rootMargin: '10px',
            threshold: 0.5,
        });
    });

    it('should call the latest callback with each entry', () => {
        const ref = { current: document.createElement('div') };
        const first = jest.fn();
        const latest = jest.fn();
        const { rerender } = renderHook(
            ({ cb }) => useIntersectionObserver(ref, cb),
            { initialProps: { cb: first } },
        );
        const entries = [{ isIntersecting: true }, { isIntersecting: false }];

        rerender({ cb: latest });
        observers[0].callback(entries);

        expect(observers).toHaveLength(1);
        expect(first).not.toHaveBeenCalled();
        expect(latest).toHaveBeenCalledTimes(2);
        expect(latest).toHaveBeenNthCalledWith(1, entries[0]);
        expect(latest).toHaveBeenNthCalledWith(2, entries[1]);
    });

    it('should not observe when the ref is empty', () => {
        renderHook(() =>
            useIntersectionObserver({ current: undefined }, jest.fn()),
        );

        expect(observers).toHaveLength(0);
    });
});
