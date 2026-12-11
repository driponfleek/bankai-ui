import {
    BankaiCalendar,
    BankaiCircleInfo,
    BankaiStorefront,
    BankaiCart,
} from '@driponfleek/bankai-ui-icons';

// Images
import neverGonna1 from '../../../../media/images/gifs/never-gonna-1.gif';
import neverGonna2 from '../../../../media/images/gifs/never-gonna-2.gif';
import neverGonna3 from '../../../../media/images/gifs/never-gonna-3.gif';
import noice from '../../../../media/images/gifs/noice.gif';

export const DEMO_TABS = [
    {
        id: '961c2e20-a681-4054-acc1-01e75b361009',
        text: 'Tab 1',
        renderIcon: BankaiCalendar,
        img: neverGonna1,
        alt: 'Never Gonna Give You Up',
    },
    {
        id: '2c3762b4-d70e-4884-a6ab-26d94c2f915c',
        text: 'Tab 2',
        renderIcon: BankaiCircleInfo,
        img: neverGonna2,
        alt: 'Never Gonna Let You Down',
    },
    {
        id: 'f01b4d64-1518-4cf1-af01-4d1558b687ee',
        text: 'Tab 3',
        renderIcon: BankaiStorefront,
        img: neverGonna3,
        alt: 'Never Gonna Run Around and Desert You',
    },
    {
        id: '14a064f8-a539-4176-852a-22dffcf80c56',
        text: 'Tab 4',
        renderIcon: BankaiCart,
        img: noice,
        alt: 'Noice',
    },
];

export const DEMO_IMAGES = DEMO_TABS.map(({ img, alt }) => ({ img, alt }));
