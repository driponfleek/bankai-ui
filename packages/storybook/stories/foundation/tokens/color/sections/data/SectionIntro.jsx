import { StorySection, genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

// Utils
import { getLocale } from '../../../../../../utils/localeUtils';

const SectionIntro = () => {
    return (
        <StorySection contextCls={genSBBaseCls('color-swatch-list')}>
            <Paragraph>
                {getLocale('designSystemName')} includes data visualization
                palettes from two libraries: CARTOColors and ColorBrewer.
                They&apos;re great defaults for visualizations, and if you need
                more control, you can always build your own.
            </Paragraph>
        </StorySection>
    );
};

export default SectionIntro;
