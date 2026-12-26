import { Tile } from '@driponfleek/bankai-ui-layouts';
import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';

// Styles
import './styles/theme-builder-sidebar-tile.scss';

const baseCls = genSBBaseCls('theme-builder-sidebar-tile');

/**
 * Tile that introduces a step's sidebar.
 * @param {Object} props
 * @param {string} props.headingContent - Tile heading
 * @returns {React.ReactElement} The tile
 */
const ThemeBuilderSidebarTile = (props) => {
    const { headingContent, children } = props;

    return (
        <Tile contextCls={baseCls} headingContent={headingContent}>
            {children}
        </Tile>
    );
};

export default ThemeBuilderSidebarTile;
