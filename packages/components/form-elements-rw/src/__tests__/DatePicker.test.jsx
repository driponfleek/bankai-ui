import { render } from '@driponfleek/bankai-lib-react-unit-test-utils';
import RWDatePicker from 'react-widgets/DatePicker';
import DatePicker from '../DatePicker';

// Capture what the wrapper passes to react-widgets. React 19 ignores
// defaultProps on function components, so the wrapper must pass them.
jest.mock('react-widgets/DatePicker', () => ({
    __esModule: true,
    default: jest.fn(() => undefined),
}));

const getPassedProps = () => RWDatePicker.mock.calls.at(-1)[0];

describe('<DatePicker />', () => {
    beforeEach(() => {
        RWDatePicker.mockClear();
    });

    it('should pass the react-widgets default date range', () => {
        render(<DatePicker />);

        expect(getPassedProps()).toEqual(
            expect.objectContaining({
                min: new Date(1900, 0, 1),
                max: new Date(2099, 11, 31),
            }),
        );
    });

    it('should pass the min and max it is given', () => {
        const min = new Date(2026, 0, 1);
        const max = new Date(2026, 11, 31);

        render(<DatePicker min={min} max={max} />);

        expect(getPassedProps()).toEqual(expect.objectContaining({ min, max }));
    });

    it('should pass the time input defaults, merged with any given', () => {
        render(
            <DatePicker includeTime timeInputProps={{ padValues: false }} />,
        );

        expect(getPassedProps()).toEqual(
            expect.objectContaining({
                timePrecision: 'minutes',
                timeInputProps: {
                    emptyCharacter: '-',
                    hoursAddon: ':',
                    padValues: false,
                },
            }),
        );
    });

    it('should always pass an onChange handler', () => {
        render(<DatePicker />);

        expect(getPassedProps().onChange).toEqual(expect.any(Function));
    });
});
