import { Tabs, TabsList } from '@driponfleek/bankai-ui-tabs';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import DemoTabItems from './DemoTabItems';

// Constants
import { DEMO_TABS } from '../const/demoTabsConst';
import { CODE_STR_DISABLED_TABS } from '../const/exampleCodeStrConst';

const DISABLED_TABS = DEMO_TABS.map((tab, index) => ({
    ...tab,
    isDisabled: index === 1 || index === 3,
}));

/**
 * @param {Object} props
 * @param {string} [props.baseCls] - Base BEM class applied to story elements
 */
const ExampleDisabledTabs = (props) => {
    const { baseCls, ...rest } = props;

    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Disabled Tabs</SectionTitle>
            <Paragraph>
                Disabled tabs stay focusable with the arrow keys so they can be
                discovered, but they can never be selected.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_DISABLED_TABS}
                shouldCheckA11Y
                shouldShowCopy
            >
                <Tabs {...rest}>
                    <TabsList aria-label="Disabled tabs" />
                    {DemoTabItems({
                        imgCls: `${baseCls}__panel-content-img`,
                        tabs: DISABLED_TABS,
                    })}
                </Tabs>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleDisabledTabs;
