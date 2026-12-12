export const CODE_STR_VARIANTS = `import {
    ToggleSwitchClassic,
    ToggleSwitchInset,
    ToggleSwitchOutlined,
    ToggleSwitchSquare,
} from '@driponfleek/bankai-ui-form-elements';

<ToggleSwitchClassic aria-label="Wi-Fi" />
<ToggleSwitchInset aria-label="Wi-Fi" />
<ToggleSwitchOutlined aria-label="Wi-Fi" />
<ToggleSwitchSquare aria-label="Wi-Fi" />`;

export const CODE_STR_ICONS = `import { BankaiCheck, BankaiX } from '@driponfleek/bankai-ui-icons';
import { ToggleSwitchClassic } from '@driponfleek/bankai-ui-form-elements';

<ToggleSwitchClassic
    aria-label="Wi-Fi"
    renderOnIcon={BankaiCheck}
    renderOffIcon={BankaiX}
/>`;

export const CODE_STR_TEXT = `import { ToggleSwitchClassic } from '@driponfleek/bankai-ui-form-elements';

const renderOnText = ({ contextCls }) => <span className={contextCls}>On</span>;
const renderOffText = ({ contextCls }) => <span className={contextCls}>Off</span>;

<ToggleSwitchClassic
    aria-label="Wi-Fi"
    renderOnIcon={renderOnText}
    renderOffIcon={renderOffText}
/>`;

export const CODE_STR_STATES = `import { BankaiCheck, BankaiX } from '@driponfleek/bankai-ui-icons';
import { ToggleSwitchClassic } from '@driponfleek/bankai-ui-form-elements';

<ToggleSwitchClassic aria-label="Wi-Fi" isDisabled />
<ToggleSwitchClassic
    aria-label="Wi-Fi"
    isBusy
    renderOnIcon={BankaiCheck}
    renderOffIcon={BankaiX}
/>`;

export const CODE_STR_UNSTYLED = `import { ToggleSwitch } from '@driponfleek/bankai-ui-form-elements';

// No styles: style .bankai-toggle-switch and its __input, __track,
// __thumb and __content elements yourself
<ToggleSwitch aria-label="Wi-Fi" contextCls="my-switch" />`;
