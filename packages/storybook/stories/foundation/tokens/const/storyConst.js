import { genSBBaseCls } from '@driponfleek/bankai-lib-storybook';
import { getLocale } from '../../../../utils/localeUtils';
import { getFoundationTitle } from '../../../../utils/storiesConfigUtils';

/**
 * Breadcrumb shown under the title of the Design Tokens pages.
 * @type {string}
 */
export const STORY_SUB_TITLE = getFoundationTitle(
    getLocale('titles.designTokens'),
);

/**
 * Base class name for the Naming Convention and Strategy page.
 * @type {string}
 */
export const BASE_CLS_NAMING_CONVENTION_STRAT = genSBBaseCls(
    'design-token-naming-convention-and-strat',
);
