import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import { Tabs, TabsList } from '@driponfleek/bankai-ui-tabs';
import {
    StorySection,
    SectionTitle,
    genSBBaseCls,
} from '@driponfleek/bankai-lib-storybook';
import ComponentPreviewWithCodeBlock from '../../../../sb-components/docblocks/ComponentPreviewWithCodeBlock';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import DemoTabItems from './DemoTabItems';

// Constants
import { DEMO_TABS } from '../const/demoTabsConst';
import { CODE_STR_INLINE_CONTENT } from '../const/exampleCodeStrConst';

const renderTabsListWithActions = (listProps) => (
    <div className={`${genSBBaseCls('tabs')}__tabs-list-row`}>
        <TabsList {...listProps} />
        <ButtonSecondary text="Manage" />
    </div>
);

/**
 * @param {Object} props
 * @param {string} [props.baseCls] - Base BEM class applied to story elements
 */
const ExampleInlineContent = (props) => {
    const { baseCls, ...rest } = props;

    return (
        <StorySection>
            <SectionTitle headingLvl={3}>
                Content Beside the Tab List
            </SectionTitle>
            <Paragraph>
                Use renderTabsList to place other content, like actions, next to
                the tab list. Keep it outside the TabsList element: a tab list
                may only contain tabs.
            </Paragraph>
            <ComponentPreviewWithCodeBlock
                codeString={CODE_STR_INLINE_CONTENT}
                shouldCheckA11Y
                shouldShowCopy
            >
                <Tabs {...rest} renderTabsList={renderTabsListWithActions}>
                    <TabsList aria-label="Tabs with actions" />
                    {DemoTabItems({
                        imgCls: `${baseCls}__panel-content-img`,
                        tabs: DEMO_TABS,
                    })}
                </Tabs>
            </ComponentPreviewWithCodeBlock>
        </StorySection>
    );
};

export default ExampleInlineContent;
