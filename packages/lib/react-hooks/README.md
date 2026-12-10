# @driponfleek/bankai-lib-react-hooks
React hooks shared across Bankai UI packages. Framework-specific code lives
here so the other `lib` packages stay framework-agnostic.

## Installing
```
npm i @driponfleek/bankai-lib-react-hooks
```

## Usage

### useDebouncedCallback

Returns a debounced function that keeps the same identity across renders and
always calls the latest callback. A pending call is flushed (not dropped) on
unmount.

```
import { useDebouncedCallback } from '@driponfleek/bankai-lib-react-hooks';

const handleChangeComplete = useDebouncedCallback(onChangeComplete, 200);
```

### useIntersectionObserver

Observes an element and calls the latest callback with each
`IntersectionObserverEntry`. The observer disconnects on unmount. Memoize an
array `threshold` so the observer isn't recreated on every render.

```
import { useRef } from 'react';
import { useIntersectionObserver } from '@driponfleek/bankai-lib-react-hooks';

const ref = useRef();

useIntersectionObserver(ref, (entry) => setIsVisible(entry.isIntersecting), {
    rootMargin: '0px 0px -50% 0px',
});
```

### useMutationObserver

Observes an element and calls the latest callback with each batch of
`MutationRecord`s. The observer disconnects on unmount. Define the options
outside the component (or memoize them) so the observer isn't recreated on
every render.

```
import { useRef } from 'react';
import { useMutationObserver } from '@driponfleek/bankai-lib-react-hooks';

const observerOptions = { attributes: true, attributeFilter: ['class'] };

const htmlRef = useRef(document.documentElement);

useMutationObserver(htmlRef, () => setTheme(getTheme()), observerOptions);
```

## Built With
* [lodash.debounce](https://www.npmjs.com/package/lodash.debounce)

## License
[MIT](../../../LICENSE)
