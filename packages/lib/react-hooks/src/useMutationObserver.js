import { useEffect, useRef } from 'react';

/**
 * Observes an element with MutationObserver and calls the latest callback
 * with each batch of records. Disconnects on unmount.
 *
 * @param {Object} ref - Ref to the element to observe
 * @param {Function} callback - Called with an array of MutationRecords
 * @param {Object} options - MutationObserver options. Memoize or define outside the component.
 */
const useMutationObserver = (ref, callback, options) => {
    const callbackRef = useRef(callback);

    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    useEffect(() => {
        const el = ref.current;

        if (!el) {
            return undefined;
        }

        const observer = new MutationObserver((records) =>
            callbackRef.current(records),
        );
        observer.observe(el, options);

        return () => observer.disconnect();
    }, [ref, options]);
};

export default useMutationObserver;
