import {
    convertColorToLCH,
    COLOR_FAMILY_CHROMA_TOLERANCE,
} from '@driponfleek/bankai-lib-color-utils';
import {
    generateStatusPalette,
    SEMANTIC_COLOR_TOKEN_NAMES,
    STATUS_COLOR_RULES,
} from '../../index';
import {
    BRAND_SEEDS,
    getMaxShowableChroma,
} from '../mock-data/colorTestMockData';

/**
 * generateStatusPalette's keys, paired with the rules they follow.
 * @type {Array<[string, Object]>}
 */
const STATUSES = [
    [
        'affirmative',
        STATUS_COLOR_RULES[
            SEMANTIC_COLOR_TOKEN_NAMES.SEMANTIC_COLOR_AFFIRMATIVE
        ],
    ],
    [
        'cautionary',
        STATUS_COLOR_RULES[
            SEMANTIC_COLOR_TOKEN_NAMES.SEMANTIC_COLOR_CAUTIONARY
        ],
    ],
    [
        'error',
        STATUS_COLOR_RULES[SEMANTIC_COLOR_TOKEN_NAMES.SEMANTIC_COLOR_ERROR],
    ],
    [
        'info',
        STATUS_COLOR_RULES[SEMANTIC_COLOR_TOKEN_NAMES.SEMANTIC_COLOR_INFO],
    ],
];

describe('generateStatusPalette', () => {
    it.each(STATUSES)(
        'should give %s a hue that reads as its meaning',
        (key, rules) => {
            BRAND_SEEDS.forEach((brand) => {
                const { h } = convertColorToLCH(
                    generateStatusPalette(brand)[key],
                );

                // 3° allows for hex rounding
                expect(h).toBeGreaterThanOrEqual(rules.hue.min - 3);
                expect(h).toBeLessThanOrEqual(rules.hue.max + 3);
            });
        },
    );

    it.each(STATUSES)(
        'should keep %s in the lightness range where its hue reads as itself',
        (key, rules) => {
            BRAND_SEEDS.forEach((brand) => {
                const { l } = convertColorToLCH(
                    generateStatusPalette(brand)[key],
                );

                expect(l).toBeGreaterThanOrEqual(rules.lightness.min - 1);
                expect(l).toBeLessThanOrEqual(rules.lightness.max + 1);
            });
        },
    );

    it.each(STATUSES)(
        "should match the brand's chroma in %s, never below the minimum, when the screen can show it",
        (key, rules) => {
            // Only statuses whose hue can reach the target chroma in range
            const matchableStatuses = BRAND_SEEDS.map((brand) => {
                const { c, h } = convertColorToLCH(
                    generateStatusPalette(brand)[key],
                );

                return {
                    c,
                    h,
                    targetChroma: Math.max(
                        convertColorToLCH(brand).c,
                        rules.minChroma,
                    ),
                };
            }).filter(
                ({ h, targetChroma }) =>
                    getMaxShowableChroma(h, rules.lightness) >= targetChroma,
            );

            expect(matchableStatuses.length).toBeGreaterThan(0);
            matchableStatuses.forEach(({ c, targetChroma }) => {
                expect(c).toBeGreaterThanOrEqual(
                    targetChroma - COLOR_FAMILY_CHROMA_TOLERANCE,
                );
            });
        },
    );
});
