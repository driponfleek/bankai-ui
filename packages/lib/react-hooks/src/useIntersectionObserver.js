import { useEffect, useRef } from 'react';

/**
 * Observes an element with IntersectionObserver and calls the latest callback
 * for each entry. Disconnects on unmount.
 *
 * @param {Object} ref - Ref to the element to observe
 * @param {Function} callback - Called with each IntersectionObserverEntry
 * @param {Object} [options] - IntersectionObserver options. Memoize an array `threshold`.
 */
const useIntersectionObserver = (ref, callback, options = {}) => {
    const { root, rootMargin, threshold } = options;
    const callbackRef = useRef(callback);

    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    useEffect(() => {
        const el = ref.current;

        if (!el) {
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => callbackRef.current(entry));
            },
            { root, rootMargin, threshold },
        );
        observer.observe(el);

        return () => observer.disconnect();
    }, [ref, root, rootMargin, threshold]);
};

export default useIntersectionObserver;
