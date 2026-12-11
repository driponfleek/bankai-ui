import { render, screen } from '@driponfleek/bankai-lib-react-unit-test-utils';
import userEvent from '@testing-library/user-event';
import RWNumberPicker from 'react-widgets/NumberPicker';
import NumberPicker from '../NumberPicker';

const getIncrement = () => screen.getByRole('button', { name: /increment/i });
const getDecrement = () => screen.getByRole('button', { name: /decrement/i });

describe('<NumberPicker />', () => {
    const { defaultProps } = RWNumberPicker;

    // React 19 ignores defaultProps on function components, so simulate it
    beforeAll(() => {
        RWNumberPicker.defaultProps = undefined;
    });

    afterAll(() => {
        RWNumberPicker.defaultProps = defaultProps;
    });

    it('should step by 1 by default', async () => {
        const onChange = jest.fn();

        render(<NumberPicker name="qty" value={5} onChange={onChange} />);
        await userEvent.click(getIncrement());
        await userEvent.click(getDecrement());

        expect(onChange.mock.calls).toEqual([
            [{ name: 'qty', newValue: 6 }],
            [{ name: 'qty', newValue: 4 }],
        ]);
    });

    it('should use the step, min and max passed in', async () => {
        const onChange = jest.fn();

        render(
            <NumberPicker value={8} step={5} max={10} onChange={onChange} />,
        );
        await userEvent.click(getIncrement());

        expect(onChange).toHaveBeenCalledWith(
            expect.objectContaining({ newValue: 10 }),
        );
    });
});
