import { TbDownload as Download } from 'react-icons/tb';

// Utils
import classNameUtil from './utils/classNameUtil';

// Constants
import baseCls from './const/baseClsConst';

// Styles
import './styles/shared.scss';

/**
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {string} [props.className] - Additional CSS class name(s) to apply to the icon element
 */
const BankaiDownload = (props) => {
    const { contextCls, className, ...rest } = props;

    return (
        <Download
            {...rest}
            className={classNameUtil(
                `${baseCls}-download`,
                className,
                contextCls,
            )}
        />
    );
};

export default BankaiDownload;
