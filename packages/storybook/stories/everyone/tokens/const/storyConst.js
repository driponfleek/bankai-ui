/* eslint-disable import-x/prefer-default-export */
import { getLocale } from '../../../../utils/localeUtils';
import { getEveryoneTitle } from '../../../../utils/storiesConfigUtils';

export const STORY_SUB_TITLE = getEveryoneTitle(
    getLocale('stories.everyone.designTokens.categoryTitle'),
);
