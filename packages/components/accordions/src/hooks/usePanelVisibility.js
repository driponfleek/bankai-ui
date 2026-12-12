import { useLayoutEffect, useState } from 'react';

// Utils
import { getAnimationMs } from '../utils/accordionUtils';

/**
 * Keeps a collapsing panel visible while its closing animation plays, then hides it.
 * @param {boolean} isExpanded - Whether the panel is expanded
 * @param {Object} ref - Ref to the panel element
 * @returns {Object} { isHidden, isClosing, hasToggled }
 */
const usePanelVisibility = (isExpanded, ref) => {
    const [state, setState] = useState({
        wasExpanded: isExpanded,
        isClosing: false,
        hasToggled: false,
    });
    let { isClosing, hasToggled } = state;

    if (state.wasExpanded !== isExpanded) {
        isClosing = !isExpanded;
        hasToggled = true;
        setState({ wasExpanded: isExpanded, isClosing, hasToggled });
    }

    useLayoutEffect(() => {
        if (!isClosing) {
            return undefined;
        }

        const node = ref.current;
        const animationMs = getAnimationMs(node);
        const finish = () =>
            setState((prevState) => ({ ...prevState, isClosing: false }));

        if (!animationMs) {
            finish();

            return undefined;
        }

        const handleAnimationEnd = (evt) => {
            if (evt.target === node) {
                finish();
            }
        };
        const timer = setTimeout(finish, animationMs + 50);

        node.addEventListener('animationend', handleAnimationEnd);

        return () => {
            node.removeEventListener('animationend', handleAnimationEnd);
            clearTimeout(timer);
        };
    }, [isClosing, ref]);

    return { isHidden: !isExpanded && !isClosing, isClosing, hasToggled };
};

export default usePanelVisibility;
