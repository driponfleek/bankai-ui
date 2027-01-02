import { useMemo, useReducer } from 'react';
import {
    downloadJSONFile,
    reducer,
} from '@driponfleek/bankai-lib-helper-utils';
import { IFLFormFieldComposer } from '@driponfleek/bankai-ui-form-elements';
import {
    Dropdown,
    NumberPicker,
} from '@driponfleek/bankai-ui-form-elements-rw';
import { StorySection, genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import {
    genColorMetadata,
    genHarmonyColors,
} from '@driponfleek/bankai-lib-color-utils';
import {
    generateNeutralSeed,
    generateStatusPalette,
} from '@driponfleek/bankai-lib-theme-utils';
import { DynamicFormRow } from '@driponfleek/bankai-ui-layouts';
// import { v4 as uuidv4 } from 'uuid';
import SectionStatusPalette from './sections/color-palette-generator/SectionStatusPalette';
import SectionPalette from './sections/color-palette-generator/SectionPalette';
import SectionPaletteChoices from './sections/color-palette-generator/SectionPaletteChoices';
import PaletteGenActions from './components/PaletteGenActions';
import StoryLayout from '../../../sb-components/layout/StoryLayout';
import ColorPickerField from '../../../sb-components/form-elements/ColorPickerField';

// Utils
import { getColorSwatchData } from '../../color-tools/utils/colorVariantsGenStoryUtils';
import {
    genPaletteSeedsFile,
    getAutoMappedSeeds,
    getUnmappedSeedCount,
    initialPaletteState,
    getColorPaletteListData,
    getNeutralSeedOptions,
    getShouldShowNumberOfColors,
    getMaxOffset,
    getShouldShowOffset,
    harmonyDropdownOps,
    initialState,
} from './utils/colorPaletteGenStoryUtils';

// Constants
import { STORY_SUB_TITLE } from './const/storyConst';

// Styles
import './styles/story-color-palette-gen.scss';

const DropdownInput = IFLFormFieldComposer(Dropdown);
const NumberPickerInput = IFLFormFieldComposer(NumberPicker);

const StoryColorPaletteGenerator = () => {
    const baseCls = genSBBaseCls('color-palette-gen');
    const [fieldValues, dispatch] = useReducer(reducer, initialState);
    const [paletteChoices, dispatchPaletteChoices] = useReducer(
        reducer,
        initialPaletteState,
    );
    const { baseColor, harmony, numberOfColors, offset } = fieldValues;
    const shouldShowNumberOfColors = getShouldShowNumberOfColors(harmony);
    const shouldShowOffset = getShouldShowOffset(harmony);
    // Switching harmonies can leave a spread above the new harmony's limit
    const limitedOffset = Math.min(offset, getMaxOffset(harmony));
    // TODO: Need to add Brewer stuff for data vis.
    // When doing Brewer need to hide palette choices
    const harmonyColors = useMemo(
        () =>
            genHarmonyColors(harmony, {
                baseHex: baseColor,
                numberOfColors,
                offset: limitedOffset,
            }),
        [harmony, baseColor, numberOfColors, limitedOffset],
    );
    const harmonyListData = useMemo(
        () => getColorPaletteListData(harmonyColors),
        [harmonyColors],
    );
    const statusColors = useMemo(
        () => generateStatusPalette(baseColor),
        [baseColor],
    );
    const neutralSeed = useMemo(
        () => generateNeutralSeed(baseColor),
        [baseColor],
    );
    const neutralListData = useMemo(
        () => [
            getColorSwatchData({
                ...genColorMetadata(neutralSeed),
                tokenId: 'Neutral',
            }),
        ],
        [neutralSeed],
    );
    const neutralColors = useMemo(
        () => getNeutralSeedOptions([baseColor, ...harmonyColors]),
        [baseColor, harmonyColors],
    );
    const statusPalette = useMemo(
        () => ({
            Affirmative: statusColors.affirmative,
            Cautionary: statusColors.cautionary,
            Danger: statusColors.error,
            Info: statusColors.info,
        }),
        [statusColors],
    );
    // TODO: Move to utility file
    const statusListData = useMemo(() => {
        return Object.keys(statusPalette).map((colorName) =>
            getColorSwatchData({
                ...genColorMetadata(statusPalette[colorName]),
                tokenId: colorName,
            }),
        );
    }, [statusPalette]);

    const handleAutoMap = () => {
        dispatchPaletteChoices(
            getAutoMappedSeeds({
                paletteChoices,
                baseColor,
                neutralSeed,
                statusColors,
            }),
        );
    };

    const handleExport = () => {
        downloadJSONFile(
            genPaletteSeedsFile(paletteChoices),
            'bankai-palette-seeds.json',
        );
    };

    const handleBaseColorChange = (value) => {
        dispatch({ baseColor: value });
    };

    const handleHarmonyChange = (params) => {
        if (params?.id) {
            dispatch({ harmony: params?.id });
        }
    };

    const handleNumberOfColorsChange = (params) => {
        const { newValue } = params ?? {};
        dispatch({ numberOfColors: newValue });
    };
    const handleOffsetChange = (params) => {
        const { newValue } = params ?? {};
        dispatch({ offset: newValue });
    };

    return (
        <StoryLayout
            contextCls={baseCls}
            title="Color Palette Generator"
            subTitle={STORY_SUB_TITLE}
        >
            {/*
                On wide screens each column scrolls on its own so the swatches
                and Palette Choices stay side by side; when the columns stack,
                this outer area scrolls instead.
            */}
            <div className={`${baseCls}__scroll-region`}>
                <div className={`${baseCls}__form-and-results-container`}>
                    <StorySection contextCls={`${baseCls}__form-container`}>
                        <DynamicFormRow>
                            <ColorPickerField
                                color={baseColor}
                                value={baseColor}
                                labelProps={{ content: 'Base Color' }}
                                onChange={handleBaseColorChange}
                                isLeftAlignedLabel
                            />
                        </DynamicFormRow>
                        <DynamicFormRow>
                            <DropdownInput
                                dataKey="id"
                                textField="text"
                                data={harmonyDropdownOps}
                                value={harmony}
                                labelProps={{ content: 'Color Harmony' }}
                                onChange={handleHarmonyChange}
                                isLeftAlignedLabel
                            />
                        </DynamicFormRow>
                        {shouldShowNumberOfColors && (
                            <DynamicFormRow>
                                <NumberPickerInput
                                    labelProps={{ content: 'Number of Colors' }}
                                    value={numberOfColors}
                                    onChange={handleNumberOfColorsChange}
                                    min={2}
                                    max={99}
                                    isLeftAlignedLabel
                                />
                            </DynamicFormRow>
                        )}
                        {shouldShowOffset && (
                            <DynamicFormRow>
                                <NumberPickerInput
                                    labelProps={{ content: 'Spread' }}
                                    value={limitedOffset}
                                    onChange={handleOffsetChange}
                                    min={10}
                                    max={getMaxOffset(harmony)}
                                    isLeftAlignedLabel
                                />
                            </DynamicFormRow>
                        )}
                    </StorySection>
                    <SectionPalette
                        listData={harmonyListData}
                        requestedCount={
                            shouldShowNumberOfColors
                                ? numberOfColors
                                : undefined
                        }
                    />
                    <SectionStatusPalette data={statusListData} />
                    <SectionStatusPalette
                        title="Neutral"
                        data={neutralListData}
                    />
                </div>
                <div className={`${baseCls}__palette-choices-container`}>
                    <SectionPaletteChoices
                        contextCls={`${baseCls}__palette-choices`}
                        colors={[baseColor, ...harmonyColors]}
                        statusColors={statusColors}
                        neutralColors={neutralColors}
                        paletteChoices={paletteChoices}
                        onPaletteChoicesChange={dispatchPaletteChoices}
                    />
                </div>
            </div>
            <PaletteGenActions
                unmappedSeedCount={getUnmappedSeedCount(paletteChoices)}
                onAutoMap={handleAutoMap}
                onExport={handleExport}
            />
        </StoryLayout>
    );
};

export default StoryColorPaletteGenerator;
