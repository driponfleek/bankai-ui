import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import SectionImplementation from './sections/fl-form-field-composer/SectionImplementation';
import SectionPlayground from './sections/fl-form-field-composer/SectionPlayground';
import StoryLayout from '../../../sb-components/layout/StoryLayout';

// Utils
import { getLocale } from '../../../utils/localeUtils';

// Constants
import { STORY_SUB_TITLE, PKG_JSON } from './const/storyConst';

const StoryFLFormFieldComposer = (props) => {
    const baseCls = genSBBaseCls('fl-form-field-composer');

    return (
        <StoryLayout
            contextCls={baseCls}
            pkgVer={PKG_JSON.version}
            title={getLocale(
                'stories.components.formElements.flFormFieldComposer.title',
            )}
            subTitle={STORY_SUB_TITLE}
        >
            <SectionPlayground {...props} />
            <SectionImplementation />
        </StoryLayout>
    );
};

export default StoryFLFormFieldComposer;
