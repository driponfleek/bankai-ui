import { useState } from 'react';
import { Tabs, TabsList } from '@driponfleek/bankai-ui-tabs';
import {
    StorySection,
    ComponentPreview,
} from '@driponfleek/bankai-lib-storybook';
import DemoTabItems from '../components/DemoTabItems';

// Constants
import { DEMO_TABS } from '../const/demoTabsConst';

/**
 * @param {Object} props
 * @param {string} [props.baseCls] - Base BEM class applied to story elements
 * @param {Function} [props.onChange] - Called with the active tab ID when the selected tab changes
 */
const SectionPlayground = (props) => {
    const { baseCls, onChange = SectionPlayground.onChange, ...rest } = props;
    const [activeTabId, setActiveTabId] = useState(DEMO_TABS[0].id);
    const handleTabChange = (tabId) => {
        onChange(tabId);
        setActiveTabId(tabId);
    };

    return (
        <StorySection>
            <ComponentPreview shouldCheckA11Y>
                <Tabs
                    {...rest}
                    activeTabId={activeTabId}
                    onChange={handleTabChange}
                >
                    <TabsList aria-label="Playground" />
                    {DemoTabItems({
                        imgCls: `${baseCls}__panel-content-img`,
                        tabs: DEMO_TABS,
                    })}
                </Tabs>
            </ComponentPreview>
        </StorySection>
    );
};

SectionPlayground.onChange = () => Promise.resolve();

export default SectionPlayground;
