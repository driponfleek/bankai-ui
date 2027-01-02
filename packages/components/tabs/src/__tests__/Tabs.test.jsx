import { render, screen } from '@driponfleek/bankai-lib-react-unit-test-utils';
import Tabs from '../Tabs';
import TabsList from '../TabsList';
import Tab from '../Tab';
import TabItem from '../TabItem';
import TabPanel from '../TabPanel';
import TabsWrapper from '../TabsWrapper';
import RemovableTabs from '../mocks/RemovableTabs';

const renderPanels = (tabs) =>
    tabs.map((tab) => (
        <TabItem key={tab.id} {...tab}>
            {`${tab.text} content`}
        </TabItem>
    ));

const renderButtonTab = ({
    text,
    renderIcon,
    isActive,
    isDisabled,
    isFocused,
    tabId,
    ...tabProps
}) => (
    <button type="button" {...tabProps}>
        {text}
    </button>
);

const renderBadgeTab = (tabProps, { badge }) => (
    <div role="presentation">
        {renderButtonTab(tabProps)}
        <span>{badge}</span>
    </div>
);

const defaultTabs = [
    { id: 'one', text: 'One' },
    { id: 'two', text: 'Two' },
    { id: 'three', text: 'Three' },
];

const getTab = (name) => screen.getByRole('tab', { name });
const getVisiblePanel = () => screen.getByRole('tabpanel');

describe('<Tabs />', () => {
    let warnSpy;

    beforeEach(() => {
        warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(() => {
        warnSpy.mockRestore();
    });

    it('should wire tabs and panels together with unique DOM IDs', () => {
        render(
            <>
                <Tabs>{renderPanels(defaultTabs)}</Tabs>
                <Tabs>{renderPanels(defaultTabs)}</Tabs>
            </>,
        );
        const [firstTab, secondTab] = screen.getAllByRole('tab', {
            name: 'One',
        });
        const panel = document.getElementById(
            firstTab.getAttribute('aria-controls'),
        );

        expect(firstTab.id).not.toBe(secondTab.id);
        expect(panel).toHaveAttribute('role', 'tabpanel');
        expect(panel).toHaveAttribute('aria-labelledby', firstTab.id);
    });

    it('should activate the first enabled tab by default and only make it tabbable', () => {
        render(<Tabs>{renderPanels(defaultTabs)}</Tabs>);

        expect(getTab('One')).toHaveAttribute('aria-selected', 'true');
        expect(getTab('One')).toHaveAttribute('tabindex', '0');
        expect(getTab('Two')).toHaveAttribute('tabindex', '-1');
        expect(getVisiblePanel()).toHaveTextContent('One content');
    });

    it('should move focus without activating by default, and activate on Enter', async () => {
        const onChange = jest.fn();
        const onActivate = jest.fn();
        const onDeactivate = jest.fn();
        const { user } = render(
            <Tabs
                defaultActiveTabId="one"
                onActivate={onActivate}
                onChange={onChange}
                onDeactivate={onDeactivate}
            >
                {renderPanels(defaultTabs)}
            </Tabs>,
        );

        await user.click(getTab('One'));
        await user.keyboard('{ArrowRight}');

        expect(getTab('Two')).toHaveFocus();
        expect(getTab('One')).toHaveAttribute('aria-selected', 'true');
        expect(onChange).not.toHaveBeenCalled();

        await user.keyboard('{Enter}');

        expect(getTab('Two')).toHaveAttribute('aria-selected', 'true');
        expect(getVisiblePanel()).toHaveTextContent('Two content');
        expect(onChange).toHaveBeenCalledWith('two');
        expect(onDeactivate).toHaveBeenCalledWith('one');
        expect(onActivate).toHaveBeenLastCalledWith('two');
    });

    it('should select on arrow keys with isAutomaticSelection', async () => {
        const { user } = render(
            <Tabs isAutomaticSelection>{renderPanels(defaultTabs)}</Tabs>,
        );

        await user.click(getTab('One'));
        await user.keyboard('{ArrowLeft}');

        expect(getTab('Three')).toHaveFocus();
        expect(getTab('Three')).toHaveAttribute('aria-selected', 'true');
    });

    it('should support Home, End and vertical arrow keys', async () => {
        const { user } = render(
            <Tabs isVerticalTabs>{renderPanels(defaultTabs)}</Tabs>,
        );

        expect(screen.getByRole('tablist')).toHaveAttribute(
            'aria-orientation',
            'vertical',
        );

        await user.click(getTab('One'));
        await user.keyboard('{ArrowDown}');
        expect(getTab('Two')).toHaveFocus();

        await user.keyboard('{End}');
        expect(getTab('Three')).toHaveFocus();

        await user.keyboard('{Home}');
        expect(getTab('One')).toHaveFocus();
    });

    it('should keep disabled tabs focusable but never activate them', async () => {
        const tabs = [
            { id: 'one', text: 'One' },
            { id: 'two', text: 'Two', isDisabled: true },
        ];
        const { user } = render(
            <Tabs isAutomaticSelection>{renderPanels(tabs)}</Tabs>,
        );

        await user.click(getTab('One'));
        await user.keyboard('{ArrowRight}');

        expect(getTab('Two')).toHaveFocus();
        expect(getTab('Two')).toHaveAttribute('aria-disabled', 'true');
        expect(getTab('Two')).toHaveAttribute('aria-selected', 'false');

        await user.keyboard('{Enter}');
        await user.click(getTab('Two'));

        expect(getTab('One')).toHaveAttribute('aria-selected', 'true');
    });

    it('should fall back to the first enabled tab and warn when a disabled tab is requested', () => {
        const tabs = [
            { id: 'one', text: 'One', isDisabled: true },
            { id: 'two', text: 'Two' },
        ];
        render(<Tabs defaultActiveTabId="one">{renderPanels(tabs)}</Tabs>);

        expect(getTab('Two')).toHaveAttribute('aria-selected', 'true');
        expect(warnSpy).toHaveBeenCalledWith(
            expect.stringContaining('is disabled'),
        );
    });

    it('should call onChange with the corrected tab when controlled', () => {
        const onChange = jest.fn();
        const tabs = [
            { id: 'one', text: 'One', isDisabled: true },
            { id: 'two', text: 'Two' },
        ];
        render(
            <Tabs activeTabId="one" onChange={onChange}>
                {renderPanels(tabs)}
            </Tabs>,
        );

        expect(onChange).toHaveBeenCalledWith('two');
    });

    it('should show no panel and warn when every tab is disabled', () => {
        const tabs = defaultTabs.map((tab) => ({ ...tab, isDisabled: true }));
        render(<Tabs>{renderPanels(tabs)}</Tabs>);

        expect(screen.queryByRole('tabpanel')).not.toBeInTheDocument();
        expect(getTab('One')).toHaveAttribute('tabindex', '0');
        expect(warnSpy).toHaveBeenCalledWith(
            expect.stringContaining('Every tab is disabled'),
        );
    });

    it('should warn about duplicate tab IDs', () => {
        const errorSpy = jest
            .spyOn(console, 'error')
            .mockImplementation(() => {});
        const tabs = [
            { id: 'one', text: 'One' },
            { id: 'one', text: 'Again' },
        ];
        render(<Tabs>{renderPanels(tabs)}</Tabs>);
        errorSpy.mockRestore();

        expect(warnSpy).toHaveBeenCalledWith(
            expect.stringContaining('Duplicates: one'),
        );
    });

    it('should remove a tab on Delete and move focus to its neighbor', async () => {
        const { user } = render(<RemovableTabs initialTabs={defaultTabs} />);

        await user.click(getTab('One'));
        await user.keyboard('{Delete}');

        expect(
            screen.queryByRole('tab', { name: 'One' }),
        ).not.toBeInTheDocument();
        expect(getTab('Two')).toHaveFocus();
        expect(getTab('Two')).toHaveAttribute('aria-selected', 'true');
    });

    it('should move focus again when a later Delete focuses the same tab', async () => {
        const { user } = render(
            <RemovableTabs
                initialTabs={[...defaultTabs, { id: 'four', text: 'Four' }]}
            />,
        );

        await user.click(getTab('Two'));
        await user.keyboard('{Delete}');
        expect(getTab('Three')).toHaveFocus();

        await user.click(getTab('Four'));
        await user.keyboard('{Delete}');
        expect(getTab('Three')).toHaveFocus();
        expect(getTab('Three')).toHaveAttribute('aria-selected', 'true');
    });

    it('should ignore Delete when onTabRemove is not provided', async () => {
        const { user } = render(<Tabs>{renderPanels(defaultTabs)}</Tabs>);

        await user.click(getTab('One'));
        await user.keyboard('{Delete}');

        expect(getTab('One')).toBeInTheDocument();
    });

    it('should call onTabContextMenu on Shift+F10', async () => {
        const onTabContextMenu = jest.fn();
        const { user } = render(
            <Tabs onTabContextMenu={onTabContextMenu}>
                {renderPanels(defaultTabs)}
            </Tabs>,
        );

        await user.click(getTab('One'));
        await user.keyboard('{Shift>}{F10}{/Shift}');

        expect(onTabContextMenu).toHaveBeenCalledWith(
            expect.objectContaining({ tabId: 'one' }),
        );
    });

    it('should let consumers render their own tabs', () => {
        render(
            <Tabs renderTab={renderButtonTab}>
                {renderPanels(defaultTabs)}
            </Tabs>,
        );

        expect(getTab('One').tagName).toBe('BUTTON');
        expect(getTab('One')).toHaveAttribute('aria-selected', 'true');
    });

    it('should render the tab list where it is placed among the children', () => {
        const { container } = render(
            <Tabs>
                {renderPanels(defaultTabs)}
                <TabsList aria-label="Sections" />
            </Tabs>,
        );
        const root = container.firstChild;

        expect(root).toHaveClass('bankai-tabs--list-end');
        expect(root.firstChild).toHaveClass('bankai-tabs__content-container');
        expect(root.lastChild).toHaveClass('bankai-tabs__tabs-list-container');
        expect(screen.getByRole('tablist')).toHaveAttribute(
            'aria-label',
            'Sections',
        );
        expect(screen.getAllByRole('tab')).toHaveLength(defaultTabs.length);
    });

    it('should render the tab list first when it is placed first or omitted', () => {
        const { container } = render(
            <>
                <Tabs>
                    <TabsList />
                    {renderPanels(defaultTabs)}
                </Tabs>
                <Tabs>{renderPanels(defaultTabs)}</Tabs>
            </>,
        );

        container.childNodes.forEach((root) => {
            expect(root).not.toHaveClass('bankai-tabs--list-end');
            expect(root.firstChild).toHaveClass(
                'bankai-tabs__tabs-list-container',
            );
        });
    });

    it('should let a TabItem override renderTab and pass its extra props as item data', () => {
        render(
            <Tabs>
                <TabItem id="one" text="One">
                    One content
                </TabItem>
                <TabItem
                    id="two"
                    text="Two"
                    badge="3 new"
                    renderTab={renderBadgeTab}
                >
                    Two content
                </TabItem>
            </Tabs>,
        );

        expect(getTab('One').tagName).toBe('DIV');
        expect(getTab('Two').tagName).toBe('BUTTON');
        expect(screen.getByText('3 new')).toBeInTheDocument();
        expect(getTab('One')).not.toHaveAttribute('badge');
    });

    it('should read TabItems inside fragments and warn about other children', () => {
        render(
            <Tabs>
                <>{renderPanels(defaultTabs.slice(0, 2))}</>
                <div>Not a tab</div>
            </Tabs>,
        );

        expect(screen.getAllByRole('tab')).toHaveLength(2);
        expect(screen.queryByText('Not a tab')).not.toBeInTheDocument();
        expect(warnSpy).toHaveBeenCalledWith(
            expect.stringContaining('1 other child element(s) were ignored'),
        );
    });

    describe('without children', () => {
        it.each([
            ['no children', () => <Tabs />],
            [
                'only a TabsList',
                () => (
                    <Tabs>
                        <TabsList />
                    </Tabs>
                ),
            ],
            [
                'falsy children',
                () => (
                    <Tabs>
                        {false}
                        {undefined}
                    </Tabs>
                ),
            ],
            ['an empty array', () => <Tabs>{[]}</Tabs>],
        ])('should render no tab list or panels with %s', (_, renderTabs) => {
            const { container } = render(renderTabs());
            const root = container.firstChild;

            expect(root).toHaveClass('bankai-tabs');
            expect(root).not.toHaveClass('bankai-tabs--list-end');
            expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
            expect(screen.queryByRole('tabpanel')).not.toBeInTheDocument();
        });

        it('should render an empty panel for a TabItem without children', () => {
            render(
                <Tabs>
                    <TabItem id="one" text="One" />
                </Tabs>,
            );

            expect(getTab('One')).toHaveAttribute('aria-selected', 'true');
            expect(getVisiblePanel()).toBeEmptyDOMElement();
        });

        it('should skip TabItems without an id and warn', () => {
            render(
                <Tabs>
                    <TabItem text="No id">Missing</TabItem>
                    <TabItem id="two" text="Two">
                        Two content
                    </TabItem>
                </Tabs>,
            );

            expect(screen.getAllByRole('tab')).toHaveLength(1);
            expect(getVisiblePanel()).toHaveTextContent('Two content');
            expect(warnSpy).toHaveBeenCalledWith(
                expect.stringContaining('Every TabItem needs an id'),
            );
        });

        it('should render the building blocks without crashing when given no props', () => {
            render(
                <>
                    <Tab />
                    <TabPanel />
                    <TabsList />
                    <TabsWrapper />
                    <TabItem />
                </>,
            );

            expect(screen.getByRole('tablist')).toBeEmptyDOMElement();
        });
    });
});
