import { boolArg, funcArg, stringArg } from '@driponfleek/bankai-lib-storybook';
import { contextClsArg, contextClsArgType } from '../../../../args/sharedArgs';

export const args = {
    ...contextClsArg,
    isBusy: false,
    isDefaultChecked: false,
    isDisabled: false,
};

export const argTypes = {
    ...stringArg({
        description:
            'ID for the switch input. Pair it with a label (htmlFor) or pass aria-label.',
        propName: 'id',
    }),
    ...stringArg({
        description:
            'Name for form submission. Left off while disabled or busy, so the value is not submitted.',
        propName: 'name',
    }),
    ...stringArg({
        description:
            'Value submitted with the form and passed back in onChange.',
        propName: 'value',
    }),
    ...boolArg({
        description:
            'Whether the switch is on, for controlled use. Pair with onChange. Not editable here: the playground is uncontrolled.',
        propName: 'isChecked',
        shouldDisableControl: true,
    }),
    ...boolArg({
        defaultValue: 'false',
        description: 'Initial state for uncontrolled use.',
        propName: 'isDefaultChecked',
    }),
    ...boolArg({
        defaultValue: 'false',
        description:
            'Ignores changes but stays focusable, so keyboard and screen reader users can still find it.',
        propName: 'isDisabled',
    }),
    ...boolArg({
        defaultValue: 'false',
        description:
            'Shows the busy icon in the track and ignores changes. Stays focusable, so focus is not lost while a change saves.',
        propName: 'isBusy',
    }),
    ...contextClsArgType,
    ...funcArg({
        action: 'change',
        description:
            'Called when the user flips the switch. isChecked is the new state.',
        propName: 'onChange',
    }),
    ...funcArg({
        description:
            'Content for the track while on. Pass a Bankai icon directly (renderOnIcon={BankaiCheck}) or render text. See Icons.',
        propName: 'renderOnIcon',
    }),
    ...funcArg({
        description: 'Content for the track while off.',
        propName: 'renderOffIcon',
    }),
    ...funcArg({
        defaultValue: 'spinner',
        description: 'Replaces the on or off content while busy.',
        propName: 'renderBusyIcon',
    }),
};
