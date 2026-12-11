import { useCallback, useState } from 'react';
import Tabs from '../Tabs';
import TabItem from '../TabItem';

const RemovableTabs = ({ initialTabs = [] }) => {
    const [tabs, setTabs] = useState(initialTabs);
    const handleRemove = useCallback((tabId) => {
        setTabs((current) => current.filter((tab) => tab.id !== tabId));
    }, []);

    return (
        <Tabs onTabRemove={handleRemove}>
            {tabs.map((tab) => (
                <TabItem key={tab.id} {...tab}>
                    {`${tab.text} content`}
                </TabItem>
            ))}
        </Tabs>
    );
};

export default RemovableTabs;
