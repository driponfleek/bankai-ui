import { StorySection, SectionTitle } from '@driponfleek/bankai-lib-storybook';
import CompImportAndUsage from '../../../../sb-components/docblocks/CompImportAndUsage';

// Utils
import { getLocale } from '../../../../utils/localeUtils';

const importCodeStr = `import {
    AccordionCard,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';`;
const usageCodeStr = `<AccordionCard>
    <AccordionItem id="shipping">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionPanel>…</AccordionPanel>
    </AccordionItem>
</AccordionCard>`;

const SectionImplementation = () => {
    return (
        <StorySection>
            <SectionTitle>{getLocale('titles.implementation')}</SectionTitle>
            <StorySection>
                <CompImportAndUsage
                    importCodeStr={importCodeStr}
                    usageCodeStr={usageCodeStr}
                    shouldShowUsageCopy={false}
                />
            </StorySection>
        </StorySection>
    );
};

export default SectionImplementation;
