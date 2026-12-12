import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import CompImportAndUsage from '../../../../../sb-components/docblocks/CompImportAndUsage';

// Utils
import { getLocale } from '../../../../../utils/localeUtils';

const SectionImplementation = () => {
    const importCodeStr = `import { ToggleSwitchClassic } from '@driponfleek/bankai-ui-form-elements';`;
    const usageCodeStr = `<ToggleSwitchClassic aria-label="Wi-Fi" />`;

    return (
        <StorySection>
            <SectionTitle>{getLocale('titles.implementation')}</SectionTitle>
            <StorySection>
                <CompImportAndUsage
                    importCodeStr={importCodeStr}
                    usageCodeStr={usageCodeStr}
                />
                <Paragraph>
                    Any props not listed in the controls are spread onto the
                    underlying checkbox input, so attributes like aria-label,
                    aria-describedby, required or data-* attributes work as they
                    would on a native input.
                </Paragraph>
            </StorySection>
        </StorySection>
    );
};

export default SectionImplementation;
