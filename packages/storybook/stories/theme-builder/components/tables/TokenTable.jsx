import { useId } from 'react';
import cx from 'classnames';
import { Heading } from '@driponfleek/bankai-ui-typography';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import TokenTableColorCell from './TokenTableColorCell';

// Utils
import { getLocale } from '../../../../utils/localeUtils';

// Constants
import { LOCALE_PREFIX } from '../../const/themeBuilderConst';

// Styles
import './styles/token-table.scss';

const TABLE_PREFIX = `${LOCALE_PREFIX}.tokenTable`;
const baseCls = genSBBaseCls('token-table');

/**
 * Table of one group's color tokens, with their light and dark values.
 * @param {Object} props
 * @param {string} [props.heading] - The group's name
 * @param {number} [props.headingLvl] - Heading level (1–6); defaults to 3
 * @param {Array<{ token: string, light: { color: string, check?: Object }, dark: { color: string, check?: Object } }>} [props.tokens] - The group's tokens
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 */
const TokenTable = (props) => {
    const { heading, headingLvl = 3, tokens = [], contextCls } = props;
    const headingId = useId();
    const lightLabel = getLocale(`${TABLE_PREFIX}.light`);
    const darkLabel = getLocale(`${TABLE_PREFIX}.dark`);

    return (
        <section className={cx(baseCls, contextCls)}>
            <Heading
                contextCls={`${baseCls}__heading`}
                headingLvl={headingLvl}
                id={headingId}
            >
                {heading}
            </Heading>
            <table className={`${baseCls}__table`} aria-labelledby={headingId}>
                <thead>
                    <tr>
                        <th className={`${baseCls}__col-header`} scope="col">
                            {getLocale(`${TABLE_PREFIX}.token`)}
                        </th>
                        <th className={`${baseCls}__col-header`} scope="col">
                            {lightLabel}
                        </th>
                        <th className={`${baseCls}__col-header`} scope="col">
                            {darkLabel}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {tokens.map((row) => (
                        <tr key={row.token}>
                            <th
                                className={`${baseCls}__row-header`}
                                scope="row"
                            >
                                {row.token}
                            </th>
                            <td className={`${baseCls}__cell`}>
                                <TokenTableColorCell
                                    check={row.light?.check}
                                    color={row.light?.color}
                                    modeLabel={lightLabel}
                                    token={row.token}
                                />
                            </td>
                            <td className={`${baseCls}__cell`}>
                                <TokenTableColorCell
                                    check={row.dark?.check}
                                    color={row.dark?.color}
                                    modeLabel={darkLabel}
                                    token={row.token}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TokenTable;
