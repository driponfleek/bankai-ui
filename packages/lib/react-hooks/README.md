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

## Built With
* [lodash.debounce](https://www.npmjs.com/package/lodash.debounce)

## License
[MIT](../../../LICENSE)
