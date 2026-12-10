import { useRef, useState } from 'react';
import cx from 'classnames';
import { useIntersectionObserver } from '@driponfleek/bankai-lib-react-hooks';

// Styles
import './styles/sticky-section.scss';

/**
 * @param {Object} props
 * @param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
 */
const StickySection = (props) => {
    const { children, contextCls } = props;
    const baseCls = 'bankai-sb-sticky-section';
    const containerRef = useRef();
    const sentinelRef = useRef();
    const [stuckHeight, setStuckHeight] = useState();
    const isStuck = stuckHeight !== undefined;

    useIntersectionObserver(sentinelRef, (entry) => {
        const rootTop = entry.rootBounds?.top ?? 0;
        const shouldStick =
            !entry.isIntersecting && entry.boundingClientRect.top < rootTop;

        setStuckHeight(
            shouldStick
                ? containerRef.current.getBoundingClientRect().height
                : undefined,
        );
    });

    return (
        <div
            className={cx(
                baseCls,
                { [`${baseCls}--stuck`]: isStuck },
                contextCls,
            )}
            ref={containerRef}
            style={isStuck ? { minHeight: stuckHeight } : undefined}
        >
            <div ref={sentinelRef} aria-hidden="true" />
            <div className={`${baseCls}__inner`}>{children}</div>
        </div>
    );
};

export default StickySection;
