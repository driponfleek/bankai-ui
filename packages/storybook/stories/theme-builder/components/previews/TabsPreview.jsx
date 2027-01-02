import { Heading, Paragraph } from '@driponfleek/bankai-ui-typography';
import { Tabs, TabItem, VARIANTS } from '@driponfleek/bankai-ui-tabs';

const { UNDERLINE_SEGMENTED } = VARIANTS;

/**
 * Tabs example for the theme preview.
 * @param {Object} props
 * @param {string} props.baseCls - The preview's base class
 * @param {number} [props.headingLvl] - The preview's heading level
 */
const TabsPreview = (props) => {
    const { baseCls, headingLvl = 2 } = props;

    return (
        <div className={`${baseCls}__example ${baseCls}__tabs-example`}>
            <Heading
                headingLvl={headingLvl + 1}
                contextCls={`${baseCls}__example-title`}
            >
                Tabs
            </Heading>
            <Tabs defaultActiveTabId="overview" variant={UNDERLINE_SEGMENTED}>
                <TabItem id="overview" text="Overview">
                    <Paragraph>An overview of the account.</Paragraph>
                </TabItem>
                <TabItem id="activity" text="Activity">
                    <Paragraph>Recent activity on the account.</Paragraph>
                </TabItem>
                <TabItem id="settings" text="Settings">
                    <Paragraph>Settings for the account.</Paragraph>
                </TabItem>
                <TabItem id="archived" text="Archived" isDisabled>
                    <Paragraph>Archived items.</Paragraph>
                </TabItem>
            </Tabs>
        </div>
    );
};

export default TabsPreview;
