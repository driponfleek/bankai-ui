import { act } from 'react';
import { render, screen } from '@driponfleek/bankai-lib-react-unit-test-utils';
import userEvent from '@testing-library/user-event';
import ColorPickerInput from '../ColorPickerInput';

describe('<ColorPickerInput />', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('should call onChange once per picker change and onChangeComplete once it settles', async () => {
        const user = userEvent.setup({
            advanceTimers: jest.advanceTimersByTime,
        });
        const onChange = jest.fn();
        const onChangeComplete = jest.fn();
        const renderColorPicker = jest.fn(() => undefined);

        render(
            <ColorPickerInput
                color="#000000"
                onChange={onChange}
                onChangeComplete={onChangeComplete}
                renderColorPicker={renderColorPicker}
            />,
        );
        await user.click(screen.getByRole('button'));

        const pickerProps = renderColorPicker.mock.calls.at(-1)[0];

        act(() => {
            pickerProps.onChangeComplete('#999999');

            pickerProps.onChange('#111111');
            pickerProps.onChange('#222222');
            pickerProps.onChange('#333333');
        });

        expect(onChange.mock.calls).toEqual([
            ['#111111'],
            ['#222222'],
            ['#333333'],
        ]);
        expect(onChangeComplete).not.toHaveBeenCalled();

        act(() => {
            jest.advanceTimersByTime(200);
        });

        expect(onChangeComplete.mock.calls).toEqual([['#333333']]);
        expect(onChange).toHaveBeenCalledTimes(3);
    });
});
