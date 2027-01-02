import { Heading } from '@driponfleek/bankai-ui-typography';
import {
    Badge,
    BadgeAffirmative,
    BadgeCautionary,
    BadgeDanger,
    BadgeInfo,
} from '@driponfleek/bankai-ui-badges';

const BadgesPreview = (props) => {
    const { baseCls, headingLvl = 2 } = props;

    return (
        <div className={`${baseCls}__example ${baseCls}__badges-example`}>
            <Heading
                headingLvl={headingLvl + 1}
                contextCls={`${baseCls}__example-title`}
            >
                Badges
            </Heading>
            <div className={`${baseCls}__example-inner`}>
                <Badge>Default</Badge>
                <BadgeAffirmative>Affirmative</BadgeAffirmative>
                <BadgeCautionary>Cautionary</BadgeCautionary>
                <BadgeDanger>Danger</BadgeDanger>
                <BadgeInfo>Info</BadgeInfo>
            </div>
        </div>
    );
};

export default BadgesPreview;
