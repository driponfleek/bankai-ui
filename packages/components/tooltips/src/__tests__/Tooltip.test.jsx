import { render, screen } from '@driponfleek/bankai-lib-react-unit-test-utils';
import Tooltip from '../Tooltip';

describe('<Tooltip />', () => {
    it('should wrap children in its own trigger button by default', () => {
        render(
            <Tooltip ariaLabel="More info" content="Details">
                <span>i</span>
            </Tooltip>,
        );

        expect(
            screen.getByRole('button', { name: 'More info' }),
        ).toBeInTheDocument();
    });

    it('should use the child as the trigger when shouldWrapChildrenInBtn is false', () => {
        render(
            <Tooltip content="Details" shouldWrapChildrenInBtn={false}>
                <button type="button">Save</button>
            </Tooltip>,
        );

        expect(screen.getAllByRole('button')).toHaveLength(1);
    });
});
