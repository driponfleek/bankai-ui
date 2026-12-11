import cx from 'classnames';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';

// Styles
import './styles/props-table.scss';

/**
 * @param {Object} props
 * @param {string} [props.caption] - Accessible caption for the table, e.g. "Tabs props"
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 * @param {Array} [props.rows] - Props to list: { name, type, defaultValue, description, isRequired }
 */
const PropsTable = (props) => {
    const { caption, contextCls, rows = [] } = props;
    const baseCls = genSBBaseCls('props-table');

    return (
        <div className={cx(baseCls, contextCls)}>
            <table className={`${baseCls}__table`}>
                {!!caption && (
                    <caption className={`${baseCls}__caption`}>
                        {caption}
                    </caption>
                )}
                <thead>
                    <tr>
                        <th scope="col">Prop</th>
                        <th scope="col">Type</th>
                        <th scope="col">Default</th>
                        <th scope="col">Description</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => {
                        const {
                            name,
                            type,
                            defaultValue,
                            description,
                            isRequired,
                        } = row;

                        return (
                            <tr key={name}>
                                <th scope="row">
                                    <code>{name}</code>
                                    {isRequired && (
                                        <span
                                            className={`${baseCls}__required`}
                                        >
                                            {' '}
                                            (required)
                                        </span>
                                    )}
                                </th>
                                <td>
                                    <code>{type}</code>
                                </td>
                                <td>
                                    {defaultValue === undefined ? (
                                        '—'
                                    ) : (
                                        <code>{defaultValue}</code>
                                    )}
                                </td>
                                <td>{description}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default PropsTable;
