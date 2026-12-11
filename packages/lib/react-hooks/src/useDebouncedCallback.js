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
    const debouncedRef = useRef();

    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    // Created in an effect so refs are only read outside render
    useEffect(() => {
        const debounced = debounce(
            (...args) => callbackRef.current(...args),
            delay,
        );

        debouncedRef.current = debounced;

        return () => debounced.flush();
    }, [delay]);

    return useMemo(() => {
        const debouncedCallback = (...args) => debouncedRef.current?.(...args);

        debouncedCallback.cancel = () => debouncedRef.current?.cancel();
        debouncedCallback.flush = () => debouncedRef.current?.flush();

        return debouncedCallback;
    }, []);
};

export default useDebouncedCallback;
