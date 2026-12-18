import { useId } from 'react';
import { ButtonPrimary, ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import { Paragraph } from '@driponfleek/bankai-ui-typography';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import { getLocale } from '../../../../utils/localeUtils';

// Styles
import './styles/palette-gen-actions.scss';

const LOCALE_PREFIX =
    'stories.designers.workingWithColor.colorPaletteGenerator.export';

/**
 * Actions for the palette generator, kept below the scrolling content so
 * they're always in reach.
 * @param {Object} props
 * @param {number} [props.unmappedSeedCount] - Seeds still without a color; export stays disabled until this is 0
 * @param {Function} [props.onAutoMap] - Called when Auto-map is pressed
 * @param {Function} [props.onExport] - Called when Export Seeds is pressed
 */
const PaletteGenActions = (props) => {
    const {
        unmappedSeedCount = 0,
        onAutoMap = () => {},
        onExport = () => {},
    } = props;
    const baseCls = genSBBaseCls('palette-gen-actions');
    const isExportDisabled = unmappedSeedCount > 0;
    const autoMapNoteId = useId();
    const unmappedNoteId = useId();

    return (
        <div className={baseCls}>
            {/* Hidden from view; the legend and markers show this visually */}
            <span id={autoMapNoteId} hidden>
                {getLocale(`${LOCALE_PREFIX}.autoMapNote`)}
            </span>
            <div className={`${baseCls}__notes`}>
                {isExportDisabled && (
                    <Paragraph
                        id={unmappedNoteId}
                        contextCls={`${baseCls}__hint`}
                    >
                        {getLocale(`${LOCALE_PREFIX}.unmapped`).replace(
                            '{count}',
                            unmappedSeedCount,
                        )}
                    </Paragraph>
                )}
                <Paragraph contextCls={`${baseCls}__legend`}>
                    {getLocale(`${LOCALE_PREFIX}.autoMapLegend`)}
                </Paragraph>
            </div>
            <div className={`${baseCls}__buttons`}>
                <ButtonSecondary
                    text={getLocale(`${LOCALE_PREFIX}.autoMap`)}
                    onClick={onAutoMap}
                    aria-describedby={autoMapNoteId}
                />
                <ButtonPrimary
                    text={getLocale(`${LOCALE_PREFIX}.button`)}
                    isDisabled={isExportDisabled}
                    onClick={onExport}
                    aria-describedby={
                        isExportDisabled ? unmappedNoteId : undefined
                    }
                />
            </div>
        </div>
    );
};

export default PaletteGenActions;
