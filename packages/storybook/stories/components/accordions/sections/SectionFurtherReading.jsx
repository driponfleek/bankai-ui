import { OmniList, OmniListItem } from '@driponfleek/bankai-ui-typography';
import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Hyperlink } from '@driponfleek/bankai-ui-navigation';

// Utils
import { getLocale } from '../../../../utils/localeUtils';

const SectionFurtherReading = () => {
    return (
        <StorySection>
            <SectionTitle>{getLocale('titles.furtherReading')}</SectionTitle>
            <StorySection>
                <OmniList>
                    <OmniListItem>
                        <Hyperlink
                            href="https://www.w3.org/WAI/ARIA/apg/patterns/accordion/"
                            shouldOpenInNewWindow
                        >
                            WAI-ARIA Authoring Practices: Accordion Pattern
                        </Hyperlink>
                    </OmniListItem>
                    <OmniListItem>
                        <Hyperlink
                            href="https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/"
                            shouldOpenInNewWindow
                        >
                            WAI-ARIA Authoring Practices: Disclosure Pattern
                        </Hyperlink>
                    </OmniListItem>
                </OmniList>
            </StorySection>
        </StorySection>
    );
};

export default SectionFurtherReading;
