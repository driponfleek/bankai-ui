import { OmniList, OmniListItem } from '@driponfleek/bankai-ui-typography';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Hyperlink } from '@driponfleek/bankai-ui-navigation';

// Utils
import { getLocale } from '../../../../../utils/localeUtils';

const SectionFurtherReading = () => {
    return (
        <StorySection>
            <SectionTitle>{getLocale('titles.furtherReading')}</SectionTitle>
            <StorySection>
                <OmniList>
                    <OmniListItem>
                        <Hyperlink
                            href="https://www.w3.org/WAI/ARIA/apg/patterns/switch/"
                            shouldOpenInNewWindow
                        >
                            WAI-ARIA Authoring Practices: Switch Pattern
                        </Hyperlink>
                    </OmniListItem>
                </OmniList>
            </StorySection>
        </StorySection>
    );
};

export default SectionFurtherReading;
