import {
    storyConfig as storyConfigUtil,
    genSBBaseCls,
    genPageBreadcrumb,
} from '@driponfleek/bankai-lib-storybook';
import Markdown from '../sb-components/docblocks/Markdown';

// Utils
import { getLocale } from './localeUtils';

export const getComponentsTitle = (title = '') =>
    genPageBreadcrumb([getLocale('titles.components'), title]);
// export const getComponentsTitle = (title = '') =>
//     `${getLocale('titles.components')} > ${title}`;

/**
 * Builds the breadcrumb for a page in the Guides section.
 * @param {...string} titles - Titles of the levels below Guides, in order
 * @returns {string} The breadcrumb, starting with Guides
 */
export const getGuidesTitle = (...titles) =>
    genPageBreadcrumb([getLocale('titles.guides'), ...titles]);

/**
 * Builds the breadcrumb for a page in the Color Tools section.
 * @param {...string} titles - Titles of the levels below Color Tools, in order
 * @returns {string} The breadcrumb, starting with Color Tools
 */
export const getColorToolsTitle = (...titles) =>
    genPageBreadcrumb([getLocale('titles.colorTools'), ...titles]);

export const getDesignersTitle = (title = '') =>
    genPageBreadcrumb([getLocale('titles.designers'), title]);

export const getEveryoneTitle = (title = '') =>
    genPageBreadcrumb([getLocale('titles.everyone'), title]);
// export const getDesignersTitle = (title = '') =>
//     `${getLocale('titles.designers')}/${title}`;

/**
 * Builds the breadcrumb for a page in the Foundation section.
 * @param {...string} titles - Titles of the levels below Foundation, in order
 * @returns {string} The breadcrumb, starting with Foundation
 */
export const getFoundationTitle = (...titles) =>
    genPageBreadcrumb([getLocale('titles.foundation'), ...titles]);
// export const getFoundationTitle = (title = '') =>
//

// export const getComponentsMobileTitle = (title = '') =>
//     `${getLocale('categories.componentsMobile')}/${title}`;

// export const getComponentsWebTitle = (title = '') =>
//     `${getLocale('categories.componentsWeb')}/${title}`;

// export const getIntroTitle = (title = '') =>
//     `${getLocale('titles.introduction')}/${title}`;

// export const getLibsUtilsMoreTitle = (title = '') =>
//     `${getLocale('titles.libsUtils')}/${title}`;    `${getLocale('titles.foundation')}/${title}`;

export const storyConfig = (renderStory, config) => {
    storyConfigUtil(renderStory, {
        ...config,
        locale: {
            readMe: getLocale('shared.readme'),
            changeLog: getLocale('shared.changelog'),
        },
        renderMarkdown: Markdown,
    });
};

export const getIsDarkMode = () => {
    const htmlDOM = document.getElementsByTagName('html')[0];

    return htmlDOM.classList.contains(`${genSBBaseCls()}-dark`);
};
