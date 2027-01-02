import { Heading } from '@driponfleek/bankai-ui-typography';
import {
    Banner,
    BannerAffirmative,
    BannerCautionary,
    BannerDanger,
    BannerInfo,
} from '@driponfleek/bankai-ui-callouts';
import {
    BankaiCheck,
    BankaiCloud,
    BankaiTriangleAlert,
    BankaiCircleInfo,
} from '@driponfleek/bankai-ui-icons';

const BannersPreview = (props) => {
    const { baseCls, headingLvl = 2 } = props;

    return (
        <div className={`${baseCls}__example ${baseCls}__banners-example`}>
            <Heading
                headingLvl={headingLvl + 1}
                contextCls={`${baseCls}__example-title`}
            >
                Banners
            </Heading>
            <div className={`${baseCls}__example-inner`}>
                <Banner
                    title="Note"
                    msg="Something to keep in mind."
                    renderIcon={BankaiCloud}
                />
                <BannerAffirmative
                    title="Success"
                    msg="Your changes have been saved."
                    renderIcon={BankaiCheck}
                />
                <BannerCautionary
                    title="Caution"
                    msg="Check this before you go on."
                    renderIcon={BankaiTriangleAlert}
                />
                <BannerDanger
                    title="Danger"
                    msg="Something went wrong."
                    renderIcon={BankaiTriangleAlert}
                />
                <BannerInfo
                    title="Info"
                    msg="Here is something useful."
                    renderIcon={BankaiCircleInfo}
                />
            </div>
        </div>
    );
};

export default BannersPreview;
