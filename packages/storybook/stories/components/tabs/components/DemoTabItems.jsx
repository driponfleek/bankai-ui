import { TabItem } from '@driponfleek/bankai-ui-tabs';
import TabPanelContent from './TabPanelContent';

/**
 * Renders a TabItem per tab, each with an image panel. Call it as a function inside Tabs, {DemoTabItems({...})}, so Tabs receives the TabItems directly.
 * @param {Object} props
 * @param {string} [props.imgCls] - Class name for the panel images
 * @param {Array} [props.tabs] - Tabs to render: { id, text, renderIcon, img, alt, ...itemProps }
 */
const DemoTabItems = ({ imgCls, tabs = [] }) =>
    tabs.map(({ img, alt, ...tab }) => (
        <TabItem key={tab.id} {...tab}>
            <TabPanelContent>
                <img className={imgCls} src={img} alt={alt} />
            </TabPanelContent>
        </TabItem>
    ));

export default DemoTabItems;
