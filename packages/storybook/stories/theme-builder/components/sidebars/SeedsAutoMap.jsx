import { useId } from 'react';
import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import { FormLayoutSection } from '@driponfleek/bankai-ui-layouts';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

// Utils
import { getAutoMapText, getMappableSeedNames } from '../../utils/seedsUtils';

/**
 * Auto-Map panel in Seeds, with the empty-seed count.
 * @param {Object} props
 * @param {string} props.baseCls - Base class name of Seeds
 * @param {{ total: number, empty: number, mappable: number, manual: number }} props.counts - Seed counts
 * @param {Function} [props.onAutoMapClick] - Called when Auto-Map is pressed
 * @returns {React.ReactElement} The panel
 */
const SeedsAutoMap = (props) => {
    const {
        baseCls,
        counts,
        onAutoMapClick = SeedsAutoMap.onAutoMapClick,
    } = props;
    const { empty, mappable } = counts;
    const hintId = useId();
    const isAllSet = empty === 0;
    const hasMappable = mappable > 0;

    return (
        <FormLayoutSection contextCls={`${baseCls}__auto-map`}>
            <div className={`${baseCls}__auto-map-text`}>
                <span className={`${baseCls}__auto-map-count`}>
                    {getAutoMapText(isAllSet ? 'allSet' : 'empty', counts)}
                </span>
                <Paragraph contextCls={`${baseCls}__auto-map-hint`} id={hintId}>
                    {isAllSet && getAutoMapText('allSetHint', counts)}
                    {!isAllSet && (
                        <>
                            {getAutoMapText(
                                hasMappable ? 'mappableBefore' : 'filledBefore',
                                counts,
                            )}{' '}
                            <sup aria-hidden="true">†</sup>
                            <span className={`${baseCls}__sr-only`}>
                                {` (${getMappableSeedNames()})`}
                            </span>{' '}
                            {getAutoMapText(
                                hasMappable ? 'mappableAfter' : 'filledAfter',
                                counts,
                            )}
                        </>
                    )}
                </Paragraph>
            </div>
            <ButtonSecondary
                aria-describedby={hintId}
                isDisabled={!hasMappable}
                text={getAutoMapText('button', counts)}
                onClick={onAutoMapClick}
            />
        </FormLayoutSection>
    );
};

SeedsAutoMap.onAutoMapClick = () => Promise.resolve();

export default SeedsAutoMap;
