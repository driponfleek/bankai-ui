import { renderHook } from '@driponfleek/bankai-lib-react-unit-test-utils';
import useMutationObserver from '../useMutationObserver';

const options = { attributes: true, attributeFilter: ['class'] };

const flushMutations = () => Promise.resolve();

describe('useMutationObserver', () => {
    it('should call the callback with records when the element changes', async () => {
        const ref = { current: document.createElement('div') };
        const callback = jest.fn();
        renderHook(() => useMutationObserver(ref, callback, options));

        ref.current.classList.add('is-active');
        await flushMutations();

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback.mock.calls[0][0][0]).toMatchObject({
            type: 'attributes',
            attributeName: 'class',
        });
    });

    it('should only report the attributes in attributeFilter', async () => {
        const ref = { current: document.createElement('div') };
        const callback = jest.fn();
        renderHook(() => useMutationObserver(ref, callback, options));

        ref.current.setAttribute('data-theme', 'dark');
        await flushMutations();

        expect(callback).not.toHaveBeenCalled();
    });

    it('should call the latest callback after a re-render', async () => {
        const ref = { current: document.createElement('div') };
        const first = jest.fn();
        const latest = jest.fn();
        const { rerender } = renderHook(
            ({ cb }) => useMutationObserver(ref, cb, options),
            { initialProps: { cb: first } },
        );

        rerender({ cb: latest });
        ref.current.classList.add('is-active');
        await flushMutations();

        expect(first).not.toHaveBeenCalled();
        expect(latest).toHaveBeenCalledTimes(1);
    });

    it('should stop observing on unmount', async () => {
        const ref = { current: document.createElement('div') };
        const callback = jest.fn();
        const { unmount } = renderHook(() =>
            useMutationObserver(ref, callback, options),
        );

        unmount();
        ref.current.classList.add('is-active');
        await flushMutations();

        expect(callback).not.toHaveBeenCalled();
    });
});
