import{j as t}from"./iframe-Abm2LPWE.js";import{C as u}from"./CompImportAndUsage-By7tBgZ9.js";import{S as a,g as m}from"./localeUtils-DLd2wQi7.js";import{S as c}from"./SectionTitle-CoD0VgBm.js";import{B as l}from"./storyConst-J7-MM7lt.js";import{C as d}from"./ComponentPreview-BXELULB6.js";import{b as f,a as g,M as C,m as x}from"./menuButtonMocks-JmgxDqi-.js";import{v as i,i as S,a as p,c as T}from"./sharedArgs-DmIIifM_.js";import{f as r,c as h,s as A}from"./argTypesUtils-4NuwDgZB.js";const O=`const menuOptions = [
    {
        text: 'Edit',
        value: 'EDIT_BUTTON',
    },
    {
        text: 'Delete',
        isDestructive: true,
        value: 'DELETE_BUTTON',
    },
];`,U=n=>{const{variant:e=""}=n,o=`import { MenuButton${e} } from '@driponfleek/bankai-ui-buttons';`,s=`${O}

<MenuButton${e} menuOptions={menuOptions} />`;return t.jsxs(a,{children:[t.jsx(c,{children:m("titles.implementation")}),t.jsx(a,{children:t.jsx(u,{importCodeStr:o,usageCodeStr:s,shouldShowUsageCopy:!1})})]})},{PRIMARY:v,SECONDARY:y}=l,B={[v]:g,[y]:f},w=n=>{const{variant:e,...o}=n,s=B[e]??C;return t.jsx(a,{children:t.jsx(d,{shouldCheckA11Y:!0,children:t.jsx(s,{...o})})})},_={...T,text:"Menu Button Text",isDisabled:!1,shouldCloseOnBlur:!0,shouldCloseOnSelection:!0,menuOptions:x},$={...A({description:p.contextCls.description,propName:"btnContextCls"}),...p,...S,...h({propName:"menuOptions"}),variant:{...i.variant,description:`${i.variant.description} When not defined the Default button is rendered with minimal styling and can be used as a starting point for a new button variant if one of the predefined variants do not fit your use case.`},...r({action:"selected",propName:"onSelection"}),...r({action:"menu toggled",propName:"onMenuToggle"}),...r({propName:"renderMenuOption"})};export{w as S,U as a,$ as b,_ as c};
