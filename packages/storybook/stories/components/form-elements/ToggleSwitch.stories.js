import { ToggleSwitch as BankaiToggleSwitch } from '@driponfleek/bankai-ui-form-elements';
import StoryToggleSwitch from './StoryToggleSwitch';
import { argTypes, args } from './args/toggleSwitchArgs';

export default {
    title: 'Components/Form Elements',
    component: BankaiToggleSwitch,
    argTypes,
    args,
};

export const ToggleSwitch = {
    name: 'Toggle Switch',
    render: StoryToggleSwitch,
};
