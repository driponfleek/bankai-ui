import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionImplementation from './sections/SectionImplementation';
import SectionPlayground from './sections/callout/SectionPlayground';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import {
    STORY_SUB_TITLE,
    PKG_JSON,
    CALLOUT_VARIANTS,
} from './const/storyConst';

const { CAUTIONARY } = CALLOUT_VARIANTS;

const StoryCalloutCautionary = (props) => {
    const baseCls = genSBBaseCls('callout-cautionary');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale(
                'stories.components.callouts.calloutCautionary.title',
            )}
            subTitle={STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} variant={CAUTIONARY} />
            <SectionImplementation variant="Cautionary" isCallout />
        </StoryLayout>
    );
};

export default StoryCalloutCautionary;
