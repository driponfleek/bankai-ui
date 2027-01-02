import { Heading, Paragraph } from '@driponfleek/bankai-ui-typography';
import { Hyperlink } from '@driponfleek/bankai-ui-navigation';

const TypographyPreview = (props) => {
    const { baseCls, headingLvl = 2 } = props;

    return (
        <div className={`${baseCls}__example ${baseCls}__typography-example`}>
            <Heading
                headingLvl={headingLvl + 1}
                contextCls={`${baseCls}__example-title`}
            >
                Typography
            </Heading>
            <div
                className={`${baseCls}__typography-example-heading-and-sub-text`}
            >
                <Heading headingLvl={headingLvl + 2}>Heading</Heading>
                <Paragraph>Sub-text for details</Paragraph>
            </div>
            <Paragraph>
                Body text <Hyperlink href="#"> with a link</Hyperlink>. Lorem
                ipsum dolor sit amet, consectetur adipiscing elit. Nulla dapibus
                metus quam, convallis imperdiet mauris congue vel.
            </Paragraph>
        </div>
    );
};

export default TypographyPreview;
