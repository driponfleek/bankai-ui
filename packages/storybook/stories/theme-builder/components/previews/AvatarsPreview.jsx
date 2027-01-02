import { Heading } from '@driponfleek/bankai-ui-typography';
import { Avatar, AvatarGroup } from '@driponfleek/bankai-ui-avatars';

/**
 * Avatars example for the theme preview.
 * @param {Object} props
 * @param {string} props.baseCls - The preview's base class
 * @param {number} [props.headingLvl] - The preview's heading level
 */
const AvatarsPreview = (props) => {
    const { baseCls, headingLvl = 2 } = props;

    return (
        <div className={`${baseCls}__example ${baseCls}__avatars-example`}>
            <Heading
                headingLvl={headingLvl + 1}
                contextCls={`${baseCls}__example-title`}
            >
                Avatars
            </Heading>
            <div className={`${baseCls}__example-inner`}>
                <Avatar>
                    <span aria-hidden="true">DY</span>
                    <span className={`${baseCls}__visually-hidden`}>
                        Dana Yu
                    </span>
                </Avatar>
                <AvatarGroup>
                    <Avatar>
                        <span aria-hidden="true">KM</span>
                        <span className={`${baseCls}__visually-hidden`}>
                            Kai Moreno
                        </span>
                    </Avatar>
                    <Avatar>
                        <span aria-hidden="true">PS</span>
                        <span className={`${baseCls}__visually-hidden`}>
                            Priya Shah
                        </span>
                    </Avatar>
                    <Avatar>
                        <span aria-hidden="true">SL</span>
                        <span className={`${baseCls}__visually-hidden`}>
                            Sam Lee
                        </span>
                    </Avatar>
                </AvatarGroup>
            </div>
        </div>
    );
};

export default AvatarsPreview;
