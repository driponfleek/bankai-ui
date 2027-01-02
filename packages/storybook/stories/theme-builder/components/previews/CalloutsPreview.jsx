import { Heading } from '@driponfleek/bankai-ui-typography';
import {
    Callout,
    CalloutAffirmative,
    CalloutCautionary,
    CalloutDanger,
    CalloutInfo,
} from '@driponfleek/bankai-ui-callouts';
import {
    BankaiCheck,
    BankaiCloud,
    BankaiTriangleAlert,
    BankaiCircleInfo,
} from '@driponfleek/bankai-ui-icons';

const CalloutsPreview = (props) => {
    const { baseCls, headingLvl = 2 } = props;

    return (
        <div className={`${baseCls}__example ${baseCls}__callouts-example`}>
            <Heading
                headingLvl={headingLvl + 1}
                contextCls={`${baseCls}__example-title`}
            >
                Callouts
            </Heading>
            <div className={`${baseCls}__example-inner`}>
                <Callout
                    title="Note"
                    msg="Something to keep in mind."
                    renderIcon={BankaiCloud}
                />
                <CalloutAffirmative
                    title="All Done"
                    msg="You're up to date."
                    renderIcon={BankaiCheck}
                />
                <CalloutCautionary
                    title="Almost Full"
                    msg="Storage is at 90%."
                    renderIcon={BankaiTriangleAlert}
                />
                <CalloutDanger
                    title="Something Went Wrong"
                    msg="Try again later."
                    renderIcon={BankaiTriangleAlert}
                />
                <CalloutInfo
                    title="Info"
                    msg="Here is something useful."
                    renderIcon={BankaiCircleInfo}
                />
            </div>
        </div>
    );
};

export default CalloutsPreview;
