import { useEffect, useMemo, useRef } from 'react';
import debounce from 'lodash.debounce';

/**
 * Debounces a callback. The returned function is stable across renders,
 * always calls the latest callback, and flushes pending calls on unmount.
 *
 * @param {Function} callback - Function to debounce
 * @param {number} [delay=300] - Delay in ms
 * @returns {Function} Debounced function with `cancel` and `flush`
 */
const useDebouncedCallback = (callback, delay = 300) => {
    const callbackRef = useRef(callback);

    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    const debouncedCallback = useMemo(
        () => debounce((...args) => callbackRef.current(...args), delay),
        [delay],
    );

    useEffect(() => () => debouncedCallback.flush(), [debouncedCallback]);

    return debouncedCallback;
};

export default useDebouncedCallback;
