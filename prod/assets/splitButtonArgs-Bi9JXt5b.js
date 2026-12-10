import{j as t}from"./iframe-H3ocWOPp.js";import{C as r}from"./CompImportAndUsage-B1vrwAfu.js";import{S as e,g as a}from"./localeUtils-BZvZwt2h.js";import{S as m}from"./SectionTitle-DUWh5Yct.js";import{i as p,a as l,c as u}from"./sharedArgs-DFReBjT8.js";import{m as c}from"./menuButtonMocks-DZZBYRtQ.js";import{a as d}from"./argTypesUtils-By8Yfhfe.js";const f=`const menuOptions = [
    {
        text: 'Edit',
        value: 'EDIT_BUTTON',
    },
    {
        text: 'Delete',
        isDestructive: true,
        value: 'DELETE_BUTTON',
    },
];`,D=s=>{const{variant:o=""}=s,n=`import { SplitButton${o} } from '@driponfleek/bankai-ui-buttons';`,i=`${f}

<SplitButton${o}
    mainButtonProps={{ text: 'Main Action' }}
    menuButtonProps={{ 'aria-label': 'More options' }}
    menuOptions={menuOptions}
/>`;return t.jsxs(e,{children:[t.jsx(m,{children:a("titles.implementation")}),t.jsx(e,{children:t.jsx(r,{importCodeStr:n,usageCodeStr:i,shouldShowUsageCopy:!1})})]})},O={...u,isDisabled:!1,menuOptions:c,mainButtonProps:{text:"Main Action",isDisabled:!1},menuButtonProps:{"aria-label":"More options",isDisabled:!1,onMenuToggle:()=>Promise.resolve()}},A={...l,...d({propName:"menuOptions"}),...p};export{D as S,A as a,O as b};
