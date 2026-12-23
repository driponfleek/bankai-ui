/* eslint-disable import-x/prefer-default-export */
import { getLocale } from '../../../../utils/localeUtils';
import { getFoundationTitle } from '../../../../utils/storiesConfigUtils';

/**
 * Breadcrumb shown under the title of the Color pages.
 * @type {string}
 */
export const STORY_SUB_TITLE = getFoundationTitle(
    getLocale('stories.foundation.color.categoryTitle'),
);
