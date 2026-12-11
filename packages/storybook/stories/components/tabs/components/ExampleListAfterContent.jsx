import { Tabs, TabsList } from '@driponfleek/bankai-ui-tabs';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import DemoTabItems from './DemoTabItems';

// Constants
import { DEMO_TABS } from '../const/demoTabsConst';
import { CODE_STR_LIST_AFTER_CONTENT } from '../const/exampleCodeStrConst';

/**
 * @param {Object} props
 * @param {string} [props.baseCls] - Base BEM class applied to story elements
 */
const ExampleListAfterContent = (props) => {
    const { baseCls, ...rest } = props;

    return (
        <StorySection>
            <SectionTitle headingLvl={3}>Tab List After Content</SectionTitle>
            <Paragraph>
                Place TabsList after the TabItems to render the tab list after
                the panels. Variant styles may not support this position yet.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_LIST_AFTER_CONTENT}
                shouldCheckA11Y
                shouldShowCopy
            >
                <Tabs {...rest}>
                    {DemoTabItems({
                        imgCls: `${baseCls}__panel-content-img`,
                        tabs: DEMO_TABS,
                    })}
                    <TabsList aria-label="Tab list after content" />
                </Tabs>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleListAfterContent;
