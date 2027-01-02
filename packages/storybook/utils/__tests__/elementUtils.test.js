import { getIsElHoveredOrFocused } from '../elementUtils';

describe('getIsElHoveredOrFocused', () => {
    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('should be true when the element has keyboard focus', () => {
        document.body.innerHTML = '<button type="button">Copy</button>';
        const button = document.querySelector('button');
        button.focus();

        expect(getIsElHoveredOrFocused(button)).toBe(true);
    });

    it('should be false when the element is neither hovered nor focused', () => {
        document.body.innerHTML = '<button type="button">Copy</button>';

        expect(getIsElHoveredOrFocused(document.querySelector('button'))).toBe(
            false,
        );
    });

    it('should be false without an element', () => {
        expect(getIsElHoveredOrFocused()).toBe(false);
    });
});
