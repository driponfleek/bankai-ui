import{j as t}from"./iframe-KG91Aj6K.js";import{C as r}from"./CompImportAndUsage-C1Qul7TD.js";import{S as e,g as a}from"./localeUtils-DspunPwM.js";import{S as m}from"./SectionTitle-CwBGrpcH.js";import{i as p,a as l,c as u}from"./sharedArgs-BzpDBmDd.js";import{m as c}from"./menuButtonMocks-DgBcV9ai.js";import{c as d}from"./argTypesUtils-4NuwDgZB.js";const f=`const menuOptions = [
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
