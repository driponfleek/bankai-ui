import { getTokenWarningSummary, renderNoIcon } from '../tokenWarningUtils';

describe('getTokenWarningSummary', () => {
    it('should use the singular wording for one token', () => {
        expect(getTokenWarningSummary(1)).toBe('1 token fails with this color');
    });

    it('should include the count for several tokens', () => {
        expect(getTokenWarningSummary(3)).toBe('3 tokens fail with this color');
    });
});

describe('renderNoIcon', () => {
    it('should render nothing', () => {
        expect(renderNoIcon()).toBeUndefined();
    });
});
