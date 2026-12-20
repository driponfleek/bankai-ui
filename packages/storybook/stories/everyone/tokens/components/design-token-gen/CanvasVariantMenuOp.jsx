import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import './styles/canvas-variant-menu-op.scss';

/**
 * A canvas variant in the dropdown: a swatch, its hex, and a note when
 * choosing it would force underlined links (said in text, not color alone).
 * @param {Object} props
 * @param {{hex: string, note?: string}} [props.item] - The canvas variant option
 */
const CanvasVariantMenuOp = (props) => {
    const { item } = props ?? {};
    const { hex, note } = item ?? {};
    const baseCls = genSBBaseCls('canvas-variant-menu-op');

    return (
        <span className={baseCls}>
            <span
                className={`${baseCls}__swatch`}
                style={{ backgroundColor: hex }}
            />
            <span className={`${baseCls}__text`}>
                <span className={`${baseCls}__value`}>{hex}</span>
                {note && <span className={`${baseCls}__note`}>{note}</span>}
            </span>
        </span>
    );
};

export default CanvasVariantMenuOp;
