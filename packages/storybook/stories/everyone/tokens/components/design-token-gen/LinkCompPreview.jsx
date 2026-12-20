import { Hyperlink } from '@driponfleek/bankai-ui-navigation';
import CompPreviewWithOps from './CompPreviewWithOps';

/**
 * Link preview. Links have no source color option here: their color comes
 * from the Link seed in the form.
 * @param {Object} props
 * @param {string} [props.baseCls] - Base BEM class used to scope the link preview container
 */
const LinkCompPreview = (props) => {
    const { baseCls, ...rest } = props;

    return (
        <CompPreviewWithOps {...rest} contextCls={`${baseCls}__link-preview`}>
            <Hyperlink href="#">Link Text</Hyperlink>
        </CompPreviewWithOps>
    );
};

export default LinkCompPreview;
