import { render, screen } from '@driponfleek/bankai-lib-react-unit-test-utils';
import { BankaiCheck, BankaiX } from '@driponfleek/bankai-ui-icons';
import userEvent from '@testing-library/user-event';
import ToggleSwitch from '../ToggleSwitch';
import ToggleSwitchClassic from '../ToggleSwitchClassic';
import ToggleSwitchInset from '../ToggleSwitchInset';
import ToggleSwitchOutlined from '../ToggleSwitchOutlined';
import ToggleSwitchSquare from '../ToggleSwitchSquare';

const renderCustomBusyIcon = ({ contextCls }) => (
    <span className={contextCls}>Saving</span>
);

const getSwitch = () => screen.getByRole('switch');

describe('<ToggleSwitch />', () => {
    it('should render a labelled switch that is off by default', () => {
        render(
            <>
                <label htmlFor="wifi">Wi-Fi</label>
                <ToggleSwitch id="wifi" />
            </>,
        );

        expect(screen.getByRole('switch', { name: 'Wi-Fi' })).not.toBeChecked();
    });

    it('should toggle itself when uncontrolled and report the new state', async () => {
        const onChange = jest.fn();

        render(
            <ToggleSwitch
                id="wifi"
                name="wifi"
                value="on"
                onChange={onChange}
            />,
        );
        await userEvent.click(getSwitch());

        expect(getSwitch()).toBeChecked();
        expect(onChange).toHaveBeenCalledWith(
            expect.objectContaining({
                id: 'wifi',
                name: 'wifi',
                value: 'on',
                isChecked: true,
            }),
        );
    });

    it('should toggle with the Space key', async () => {
        render(<ToggleSwitch isDefaultChecked />);
        getSwitch().focus();
        await userEvent.keyboard(' ');

        expect(getSwitch()).not.toBeChecked();
    });

    it('should follow isChecked when controlled and report the requested state', async () => {
        const onChange = jest.fn();

        render(<ToggleSwitch isChecked onChange={onChange} />);
        await userEvent.click(getSwitch());

        expect(getSwitch()).toBeChecked();
        expect(onChange).toHaveBeenCalledWith(
            expect.objectContaining({ isChecked: false }),
        );
    });

    it.each([
        ['disabled', { isDisabled: true }],
        ['busy', { isBusy: true }],
    ])(
        'should stay focusable but ignore changes when %s',
        async (_, stateProps) => {
            const onChange = jest.fn();

            render(
                <ToggleSwitch
                    name="wifi"
                    onChange={onChange}
                    {...stateProps}
                />,
            );
            await userEvent.tab();

            expect(getSwitch()).toHaveFocus();
            expect(getSwitch()).toHaveAttribute('aria-disabled', 'true');
            expect(getSwitch()).not.toHaveAttribute('name');

            await userEvent.click(getSwitch());
            await userEvent.keyboard(' ');

            expect(getSwitch()).not.toBeChecked();
            expect(onChange).not.toHaveBeenCalled();
        },
    );

    it('should render the on and off icons in the track', async () => {
        const { container } = render(
            <ToggleSwitch renderOnIcon={BankaiCheck} renderOffIcon={BankaiX} />,
        );
        const getIcon = () =>
            container.querySelector('.bankai-toggle-switch__content svg');

        expect(getIcon()).toHaveClass(
            'bankai-icon-x',
            'bankai-toggle-switch__icon',
        );

        await userEvent.click(getSwitch());

        expect(getIcon()).toHaveClass('bankai-icon-check');
    });

    it('should replace the icon with the busy icon while busy', () => {
        const { container } = render(
            <ToggleSwitch isBusy isChecked renderOnIcon={BankaiCheck} />,
        );

        expect(getSwitch()).toHaveAttribute('aria-busy', 'true');
        expect(
            container.querySelector('.bankai-toggle-switch__content svg'),
        ).toHaveClass('bankai-icon-spinner');
        expect(container.firstChild).toHaveClass(
            'bankai-toggle-switch--is-busy',
        );
        expect(container.firstChild).not.toHaveClass(
            'bankai-toggle-switch--is-disabled',
        );
    });

    it('should use a custom busy icon', () => {
        render(<ToggleSwitch isBusy renderBusyIcon={renderCustomBusyIcon} />);

        expect(screen.getByText('Saving')).toHaveClass(
            'bankai-toggle-switch__icon',
        );
    });

    it('should leave the track empty without icons', () => {
        const { container } = render(<ToggleSwitch />);

        expect(
            container.querySelector('.bankai-toggle-switch__content'),
        ).not.toBeInTheDocument();
    });

    it('should pass other props to the input', () => {
        render(<ToggleSwitch aria-describedby="hint" />);

        expect(getSwitch()).toHaveAttribute('aria-describedby', 'hint');
    });

    it.each([
        [ToggleSwitchClassic, 'bankai-toggle-switch-classic'],
        [ToggleSwitchInset, 'bankai-toggle-switch-inset'],
        [ToggleSwitchOutlined, 'bankai-toggle-switch-outlined'],
        [ToggleSwitchSquare, 'bankai-toggle-switch-square'],
    ])(
        'should render the %p variant as a working switch',
        async (Variant, variantCls) => {
            const { container } = render(<Variant contextCls="extra" />);

            expect(container.firstChild).toHaveClass(
                'bankai-toggle-switch',
                variantCls,
                'extra',
            );

            await userEvent.click(getSwitch());

            expect(getSwitch()).toBeChecked();
        },
    );
});
