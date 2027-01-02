# @driponfleek/bankai-lib-internationalization
Internationalization setup for apps, built on i18next and react-i18next.

## Installing
```
npm i @driponfleek/bankai-lib-internationalization
```

## Usage

### setupInternationalization

Call it once, before anything is translated, with the app's strings. Keys are
flat, so dots in a key are part of the key.

```
import { setupInternationalization } from '@driponfleek/bankai-lib-internationalization';

setupInternationalization({
    resources: {
        'en-US': { translation: { 'nav.home': 'Home' } },
        es: { translation: { 'nav.home': 'Inicio' } },
    },
    language: 'en-US',
});
```

### translate

Gets the string for a key. Placeholders use `{{name}}`, and plurals use the
`_one` and `_other` key suffixes with `count`.

```
import { translate } from '@driponfleek/bankai-lib-internationalization';

translate('greeting.named', { name: 'Daniel' });
// 'items.count_one': '{{count}} item', 'items.count_other': '{{count}} items'
translate('items.count', { count: 3 });
```

### useTranslation

For components that should re-render when the language changes.

```
import { useTranslation } from '@driponfleek/bankai-lib-internationalization';

const { translate, language } = useTranslation();
```

### changeLanguage

```
import { changeLanguage } from '@driponfleek/bankai-lib-internationalization';

await changeLanguage('es');
```
