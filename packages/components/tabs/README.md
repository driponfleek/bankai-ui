# @driponfleek/bankai-ui-tabs
Tab components for your UIs.

## Getting Started

### Prerequisites
Check the `peerDependencies` section of the `package.json` and ensure that they are available somewhere in your project before using these components.

```
"peerDependencies": {
    "@driponfleek/bankai-lib-style-utils": "^0.1.0",
    "@driponfleek/bankai-lib-theme-utils": "^0.1.0",
    "classnames": "^2.3.1",
    "react": "18",
    "react-dom": "18",
    ...
},
```

## Installing
```
npm i @driponfleek/bankai-ui-tabs
```

## Usage

### Tabs
For the full list of component props, examples, guidance on usage and more please reference the the [Bankai UI documentation](https://bankai-ui.com/).

```
import { Tabs, VARIANTS } from '@driponfleek/bankai-ui-tabs';
```

### TabsWrapper
For the full list of component props, examples, guidance on usage and more please reference the the [Bankai UI documentation](https://bankai-ui.com/).

```
import { TabsWrapper } from '@driponfleek/bankai-ui-tabs';
```

### TabsList
For the full list of component props, examples, guidance on usage and more please reference the the [Bankai UI documentation](https://bankai-ui.com/).

```
import { TabsList } from '@driponfleek/bankai-ui-tabs';
```

### Tab
For the full list of component props, examples, guidance on usage and more please reference the the [Bankai UI documentation](https://bankai-ui.com/).

```
import { Tab } from '@driponfleek/bankai-ui-tabs';
```

### TabPanel
For the full list of component props, examples, guidance on usage and more please reference the the [Bankai UI documentation](https://bankai-ui.com/).

```
import { TabPanel } from '@driponfleek/bankai-ui-tabs';
```

### TabItem
Declares one tab and its panel inside `Tabs`. Place `TabsList` before or after the items to choose where the tab list renders.

```
import { Tabs, TabsList, TabItem } from '@driponfleek/bankai-ui-tabs';

<Tabs>
    <TabsList aria-label="Sections" />
    <TabItem id="info" text="Info">…</TabItem>
    <TabItem id="cart" text="Cart" isDisabled>…</TabItem>
</Tabs>
```

## Built With
* [React](https://github.com/facebook/react)
* [SASS](https://github.com/sass/sass)

## License
[MIT](../../../LICENSE)
