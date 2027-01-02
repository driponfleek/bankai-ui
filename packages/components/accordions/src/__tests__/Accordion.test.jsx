import {
    act,
    render,
    screen,
} from '@driponfleek/bankai-lib-react-unit-test-utils';
import { BankaiPlus } from '@driponfleek/bankai-ui-icons';
import Accordion from '../Accordion';
import AccordionCard from '../AccordionCard';
import AccordionHeader from '../AccordionHeader';
import AccordionIcon from '../AccordionIcon';
import AccordionItem from '../AccordionItem';
import AccordionLink from '../AccordionLink';
import AccordionPanel from '../AccordionPanel';
import AccordionTree from '../AccordionTree';
import AccordionTrigger from '../AccordionTrigger';
import RemovableAccordion from '../mocks/RemovableAccordion';
import StatefulAccordion from '../mocks/StatefulAccordion';

const ids = ['one', 'two', 'three'];

const renderItems = (itemIds = ids) =>
    itemIds.map((id) => (
        <AccordionItem key={id} id={id}>
            <AccordionTrigger>{id}</AccordionTrigger>
            <AccordionPanel>
                {`${id} content`}
                <a href="#top">{`${id} link`}</a>
            </AccordionPanel>
        </AccordionItem>
    ));

const renderStateIcon = ({ contextCls }, { isExpanded }) => (
    <span data-testid="state-icon" className={contextCls}>
        {isExpanded ? '-' : '+'}
    </span>
);

const renderNoIcon = () => undefined;

const getTrigger = (name) => screen.getByRole('button', { name });
const getPanel = (id) =>
    document.getElementById(getTrigger(id).getAttribute('aria-controls'));
const expectExpanded = (id, isExpanded) => {
    expect(getTrigger(id)).toHaveAttribute('aria-expanded', String(isExpanded));
    expect(getPanel(id).hidden).toBe(!isExpanded);
};

describe('<Accordion />', () => {
    let warnSpy;

    beforeEach(() => {
        warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(() => {
        warnSpy.mockRestore();
    });

    it('should wire triggers, headings and panels together', () => {
        render(<Accordion headingLvl={2}>{renderItems()}</Accordion>);
        const trigger = getTrigger('one');
        const panel = getPanel('one');

        expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(3);
        expect(trigger).toHaveAttribute('type', 'button');
        expect(panel).toHaveAttribute('role', 'region');
        expect(panel).toHaveAttribute('aria-labelledby', trigger.id);
        expect(panel.hidden).toBe(true);
    });

    it('should leave out headings when hasHeadings is off', () => {
        render(<Accordion hasHeadings={false}>{renderItems()}</Accordion>);

        expect(screen.queryByRole('heading')).not.toBeInTheDocument();
        expect(getTrigger('one')).toBeInTheDocument();
    });

    it('should expand one item at a time by default', async () => {
        const onChange = jest.fn();
        const { user } = render(
            <Accordion onChange={onChange}>{renderItems()}</Accordion>,
        );

        await user.click(getTrigger('one'));
        expectExpanded('one', true);

        await user.click(getTrigger('two'));
        expectExpanded('one', false);
        expectExpanded('two', true);
        expect(onChange).toHaveBeenLastCalledWith({
            id: 'two',
            isExpanded: true,
            expandedIds: ['two'],
        });

        await user.click(getTrigger('two'));
        expectExpanded('two', false);
        expect(onChange).toHaveBeenLastCalledWith({
            id: 'two',
            isExpanded: false,
            expandedIds: [],
        });
    });

    it('should toggle with Enter and Space', async () => {
        const { user } = render(<Accordion>{renderItems()}</Accordion>);

        await user.tab();
        await user.keyboard('{Enter}');
        expectExpanded('one', true);

        await user.keyboard(' ');
        expectExpanded('one', false);
    });

    it('should expand several items with isMultiExpand', async () => {
        const { user } = render(
            <Accordion isMultiExpand defaultExpandedIds={['one']}>
                {renderItems()}
            </Accordion>,
        );

        await user.click(getTrigger('two'));
        expectExpanded('one', true);
        expectExpanded('two', true);
    });

    it('should keep collapsed panel content out of the tab order', async () => {
        const { user } = render(
            <Accordion defaultExpandedIds={['two']}>{renderItems()}</Accordion>,
        );

        await user.tab();
        expect(getTrigger('one')).toHaveFocus();
        await user.tab();
        expect(getTrigger('two')).toHaveFocus();
        await user.tab();
        expect(screen.getByRole('link', { name: 'two link' })).toHaveFocus();
        await user.tab();
        expect(getTrigger('three')).toHaveFocus();
    });

    describe('shouldKeepOneExpanded', () => {
        it('should lock the only expanded item and keep it focusable', async () => {
            const onChange = jest.fn();
            const { user } = render(
                <Accordion
                    shouldKeepOneExpanded
                    defaultExpandedIds={['two']}
                    onChange={onChange}
                >
                    {renderItems()}
                </Accordion>,
            );
            const trigger = getTrigger('two');

            expect(trigger).toHaveAttribute('aria-disabled', 'true');
            expect(trigger).toHaveClass('bankai-accordion-trigger--is-locked');
            expect(trigger.closest('.bankai-accordion-item')).toHaveClass(
                'bankai-accordion-item--is-locked',
            );

            await user.click(trigger);
            expect(trigger).toHaveFocus();
            expectExpanded('two', true);
            expect(onChange).not.toHaveBeenCalled();

            await user.click(getTrigger('one'));
            expectExpanded('one', true);
            expectExpanded('two', false);
            expect(getTrigger('one')).toHaveAttribute('aria-disabled', 'true');
        });

        it('should only lock the last expanded item in multi mode', async () => {
            const { user } = render(
                <Accordion
                    isMultiExpand
                    shouldKeepOneExpanded
                    defaultExpandedIds={['one']}
                >
                    {renderItems()}
                </Accordion>,
            );

            await user.click(getTrigger('two'));
            expect(getTrigger('one')).not.toHaveAttribute('aria-disabled');
            expect(getTrigger('two')).not.toHaveAttribute('aria-disabled');

            await user.click(getTrigger('one'));
            expectExpanded('one', false);
            expect(getTrigger('two')).toHaveAttribute('aria-disabled', 'true');
        });

        it('should expand the first item without a warning when none is expanded', () => {
            const onChange = jest.fn();

            render(
                <Accordion shouldKeepOneExpanded onChange={onChange}>
                    {renderItems()}
                </Accordion>,
            );

            expectExpanded('one', true);
            expect(onChange).toHaveBeenCalledWith({
                id: 'one',
                isExpanded: true,
                expandedIds: ['one'],
            });
            expect(warnSpy).not.toHaveBeenCalled();
        });
    });

    describe('controlled', () => {
        it('should follow expandedIds and report changes', async () => {
            const onChange = jest.fn();
            const { user, rerender } = render(
                <Accordion expandedIds={['one']} onChange={onChange}>
                    {renderItems()}
                </Accordion>,
            );

            await user.click(getTrigger('two'));
            expect(onChange).toHaveBeenCalledWith({
                id: 'two',
                isExpanded: true,
                expandedIds: ['two'],
            });
            expectExpanded('one', true);
            expectExpanded('two', false);

            rerender(
                <Accordion expandedIds={['two']} onChange={onChange}>
                    {renderItems()}
                </Accordion>,
            );
            expectExpanded('one', false);
            expectExpanded('two', true);
        });

        it('should correct several expanded IDs in single mode and warn', () => {
            const onChange = jest.fn();

            render(
                <Accordion expandedIds={['two', 'three']} onChange={onChange}>
                    {renderItems()}
                </Accordion>,
            );

            expectExpanded('two', true);
            expectExpanded('three', false);
            expect(onChange).toHaveBeenCalledWith({
                id: 'three',
                isExpanded: false,
                expandedIds: ['two'],
            });
            expect(warnSpy).toHaveBeenCalledWith(
                expect.stringContaining('isMultiExpand'),
            );
        });
    });

    describe('useAccordionState', () => {
        it('should expand and collapse every item', async () => {
            const { user } = render(
                <StatefulAccordion ids={ids} isMultiExpand />,
            );

            await user.click(getTrigger('Expand all'));
            ids.forEach((id) => expectExpanded(id, true));

            await user.click(getTrigger('Collapse all'));
            ids.forEach((id) => expectExpanded(id, false));

            await user.click(getTrigger('two'));
            expect(screen.getByRole('status')).toHaveTextContent('two');
        });

        it('should not expand all without isMultiExpand', async () => {
            const { user } = render(<StatefulAccordion ids={ids} />);

            await user.click(getTrigger('Expand all'));
            ids.forEach((id) => expectExpanded(id, false));
            expect(warnSpy).toHaveBeenCalledWith(
                expect.stringContaining('expandAll'),
            );
        });

        it('should not collapse all with shouldKeepOneExpanded', async () => {
            const { user } = render(
                <StatefulAccordion
                    ids={ids}
                    isMultiExpand
                    shouldKeepOneExpanded
                />,
            );

            expectExpanded('one', true);
            await user.click(getTrigger('Expand all'));
            ids.forEach((id) => expectExpanded(id, true));

            await user.click(getTrigger('Collapse all'));
            ids.forEach((id) => expectExpanded(id, true));
            expect(warnSpy).toHaveBeenCalledWith(
                expect.stringContaining('collapseAll'),
            );
        });
    });

    describe('adding and removing items', () => {
        it('should move focus to the next trigger when the focused item is removed', async () => {
            const { user } = render(<RemovableAccordion initialIds={ids} />);

            await user.click(getTrigger('Remove two'));
            expect(screen.queryByText('two')).not.toBeInTheDocument();
            expect(getTrigger('three')).toHaveFocus();

            await user.click(getTrigger('Remove three'));
            expect(getTrigger('one')).toHaveFocus();
        });

        it('should move focus again when a later removal focuses the same trigger', async () => {
            const { user } = render(
                <RemovableAccordion
                    initialIds={['one', 'two', 'three', 'four']}
                />,
            );

            await user.click(getTrigger('Remove three'));
            expect(getTrigger('four')).toHaveFocus();

            await user.click(getTrigger('Remove two'));
            expect(getTrigger('four')).toHaveFocus();
        });

        it('should drop a removed item from the expanded IDs', async () => {
            const onChange = jest.fn();
            const { user } = render(
                <RemovableAccordion
                    initialIds={ids}
                    isMultiExpand
                    defaultExpandedIds={['one', 'two']}
                    onChange={onChange}
                />,
            );

            await user.click(getTrigger('Remove two'));
            expect(onChange).toHaveBeenLastCalledWith({
                id: 'two',
                isExpanded: false,
                expandedIds: ['one'],
            });
            expectExpanded('one', true);
        });

        it('should expand the neighbor when the only expanded item is removed with shouldKeepOneExpanded', async () => {
            const { user } = render(
                <RemovableAccordion
                    initialIds={ids}
                    shouldKeepOneExpanded
                    defaultExpandedIds={['two']}
                />,
            );

            await user.click(getTrigger('Remove two'));
            expectExpanded('three', true);
            expect(warnSpy).not.toHaveBeenCalled();
        });

        it('should render nothing inside without crashing when every item is removed', async () => {
            const { user } = render(
                <RemovableAccordion
                    initialIds={['one']}
                    shouldKeepOneExpanded
                />,
            );

            await user.click(getTrigger('Remove one'));
            expect(screen.queryByRole('button')).not.toBeInTheDocument();
        });

        it('should report item IDs as they change', async () => {
            const onItemIdsChange = jest.fn();
            const { user } = render(
                <RemovableAccordion
                    initialIds={ids}
                    onItemIdsChange={onItemIdsChange}
                />,
            );

            expect(onItemIdsChange).toHaveBeenLastCalledWith(ids);
            await user.click(getTrigger('Remove one'));
            expect(onItemIdsChange).toHaveBeenLastCalledWith(['two', 'three']);
        });
    });

    describe('composition', () => {
        it('should render header actions beside the heading, not inside it', () => {
            render(
                <Accordion>
                    <AccordionItem id="one">
                        <AccordionHeader>
                            <AccordionTrigger>One</AccordionTrigger>
                            <button type="button">Edit</button>
                        </AccordionHeader>
                        <AccordionPanel>One content</AccordionPanel>
                    </AccordionItem>
                </Accordion>,
            );
            const heading = screen.getByRole('heading');

            expect(heading).toContainElement(getTrigger('One'));
            expect(heading).not.toContainElement(getTrigger('Edit'));
        });

        it('should move the icon out of the trigger with AccordionIcon', async () => {
            const { user } = render(
                <Accordion>
                    <AccordionItem id="one">
                        <AccordionHeader>
                            <AccordionTrigger>One</AccordionTrigger>
                            <button type="button">Edit</button>
                            <AccordionIcon />
                        </AccordionHeader>
                        <AccordionPanel>One content</AccordionPanel>
                    </AccordionItem>
                </Accordion>,
            );
            const icon = document.querySelector('.bankai-accordion-icon');

            expect(
                getTrigger('One').querySelector(
                    '.bankai-accordion-trigger__icon-container',
                ),
            ).not.toBeInTheDocument();
            expect(icon).toHaveAttribute('aria-hidden', 'true');
            expect(icon).toHaveAttribute('tabindex', '-1');
            expect(icon.previousSibling).toBe(getTrigger('Edit'));

            await user.click(icon);
            expectExpanded('One', true);
            expect(icon).toHaveClass('bankai-accordion-icon--is-expanded');
        });

        it('should switch to expandedLabel and leave out aria-expanded', async () => {
            const { user } = render(
                <Accordion>
                    <AccordionItem id="one">
                        <AccordionTrigger expandedLabel="Hide specs">
                            Show specs
                        </AccordionTrigger>
                    </AccordionItem>
                </Accordion>,
            );

            expect(getTrigger('Show specs')).not.toHaveAttribute(
                'aria-expanded',
            );
            await user.click(getTrigger('Show specs'));
            expect(getTrigger('Hide specs')).toBeInTheDocument();
        });

        it('should render the panel before the header when placed first', () => {
            const { container } = render(
                <Accordion>
                    <AccordionItem id="one">
                        <AccordionPanel>One content</AccordionPanel>
                        <AccordionTrigger>One</AccordionTrigger>
                    </AccordionItem>
                </Accordion>,
            );
            const item = container.querySelector('.bankai-accordion-item');

            expect(item.firstChild).toHaveClass('bankai-accordion-panel');
        });

        it('should render icons, with item state, and allow none', () => {
            render(
                <Accordion defaultExpandedIds={['two']}>
                    <AccordionItem id="one">
                        <AccordionTrigger renderIcon={BankaiPlus}>
                            One
                        </AccordionTrigger>
                    </AccordionItem>
                    <AccordionItem id="two">
                        <AccordionTrigger renderIcon={renderStateIcon}>
                            Two
                        </AccordionTrigger>
                    </AccordionItem>
                    <AccordionItem id="three">
                        <AccordionTrigger renderIcon={renderNoIcon}>
                            Three
                        </AccordionTrigger>
                    </AccordionItem>
                </Accordion>,
            );

            expect(
                getTrigger('One').querySelector('.bankai-icon-plus'),
            ).toHaveClass('bankai-accordion-trigger__icon');
            expect(screen.getByTestId('state-icon')).toHaveTextContent('-');
            expect(
                getTrigger('Three').querySelector(
                    '.bankai-accordion-trigger__icon-container',
                ),
            ).not.toBeInTheDocument();
        });

        it('should warn about missing and duplicate IDs and other children', () => {
            render(
                <Accordion>
                    <AccordionItem id="one" />
                    <AccordionItem id="one" />
                    <AccordionItem />
                    <div>Not an item</div>
                </Accordion>,
            );

            expect(warnSpy).toHaveBeenCalledWith(
                expect.stringContaining('Duplicates: one'),
            );
            expect(warnSpy).toHaveBeenCalledWith(
                expect.stringContaining('needs an id'),
            );
            expect(warnSpy).toHaveBeenCalledWith(
                expect.stringContaining('other child element'),
            );
        });

        it.each([
            ['no children', undefined],
            ['an empty array', []],
        ])('should render without crashing with %s', (_, children) => {
            const { container } = render(<Accordion>{children}</Accordion>);

            expect(container.firstChild).toHaveClass('bankai-accordion');
        });

        it('should render the building blocks without crashing outside an Accordion', () => {
            render(
                <AccordionItem id="one">
                    <AccordionHeader>
                        <AccordionTrigger />
                    </AccordionHeader>
                    <AccordionPanel />
                </AccordionItem>,
            );

            expect(screen.getByRole('button')).toBeInTheDocument();
        });
    });

    describe('panel closing animation', () => {
        it('should keep a closing panel visible and inert until its animation ends', async () => {
            const getComputedStyle = window.getComputedStyle;
            const styleSpy = jest
                .spyOn(window, 'getComputedStyle')
                .mockImplementation((node) => {
                    if (
                        node.classList?.contains(
                            'bankai-accordion-panel--is-closing',
                        )
                    ) {
                        return {
                            animationName: 'close',
                            animationDuration: '0.2s',
                            animationDelay: '0s',
                        };
                    }

                    return getComputedStyle(node);
                });
            const { user } = render(
                <Accordion defaultExpandedIds={['one']}>
                    {renderItems()}
                </Accordion>,
            );
            const panel = getPanel('one');

            await user.click(getTrigger('one'));
            expect(panel.hidden).toBe(false);
            expect(panel).toHaveAttribute('inert');

            act(() => {
                panel.dispatchEvent(
                    new Event('animationend', { bubbles: true }),
                );
            });
            expect(panel.hidden).toBe(true);
            expect(panel).not.toHaveAttribute('inert');
            styleSpy.mockRestore();
        });
    });

    describe('variants', () => {
        it.each([
            [AccordionCard, 'bankai-accordion-card'],
            [AccordionTree, 'bankai-accordion-tree'],
            [AccordionLink, 'bankai-accordion-link'],
        ])('should render %p with its class', (Variant, cls) => {
            const { container } = render(
                <Variant contextCls="custom">{renderItems(['one'])}</Variant>,
            );

            expect(container.firstChild).toHaveClass(
                'bankai-accordion',
                cls,
                'custom',
            );
        });

        it('should give the tree variant a leading chevron and the link variant no heading', () => {
            const { unmount } = render(
                <AccordionTree>{renderItems(['one'])}</AccordionTree>,
            );

            expect(
                getTrigger('one').querySelector('.bankai-icon-chevron-right'),
            ).toBeInTheDocument();
            unmount();

            render(<AccordionLink>{renderItems(['one'])}</AccordionLink>);
            expect(screen.queryByRole('heading')).not.toBeInTheDocument();
        });
    });
});
