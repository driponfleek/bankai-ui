import { Heading, Paragraph } from '@driponfleek/bankai-ui-typography';
import {
    AccordionCard,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';

/**
 * Accordions example for the theme preview.
 * @param {Object} props
 * @param {string} props.baseCls - The preview's base class
 * @param {number} [props.headingLvl] - The preview's heading level
 */
const AccordionsPreview = (props) => {
    const { baseCls, headingLvl = 2 } = props;

    return (
        <div className={`${baseCls}__example ${baseCls}__accordions-example`}>
            <Heading
                headingLvl={headingLvl + 1}
                contextCls={`${baseCls}__example-title`}
            >
                Accordions
            </Heading>
            <AccordionCard
                defaultExpandedIds={['shipping']}
                headingLvl={headingLvl + 2}
            >
                <AccordionItem id="shipping">
                    <AccordionTrigger>Shipping</AccordionTrigger>
                    <AccordionPanel>
                        <Paragraph>
                            Orders ship within two business days.
                        </Paragraph>
                    </AccordionPanel>
                </AccordionItem>
                <AccordionItem id="returns">
                    <AccordionTrigger>Returns</AccordionTrigger>
                    <AccordionPanel>
                        <Paragraph>Return anything within 30 days.</Paragraph>
                    </AccordionPanel>
                </AccordionItem>
                <AccordionItem id="warranty">
                    <AccordionTrigger>Warranty</AccordionTrigger>
                    <AccordionPanel>
                        <Paragraph>
                            Every product has a one-year warranty.
                        </Paragraph>
                    </AccordionPanel>
                </AccordionItem>
            </AccordionCard>
        </div>
    );
};

export default AccordionsPreview;
