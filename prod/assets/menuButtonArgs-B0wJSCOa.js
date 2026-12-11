import{j as t}from"./iframe-f95Ooau3.js";import{C as m}from"./CompImportAndUsage-BaId3PxO.js";import{S as o,g as u}from"./localeUtils-Ns3cRKnh.js";import{S as l}from"./SectionTitle-24YDUT2O.js";import{v as s,i as c,a as i,c as d}from"./sharedArgs-CtOUcQTy.js";import{m as g}from"./menuButtonMocks-JOqWh_oF.js";import{f as e,c as f,s as x}from"./argTypesUtils-4NuwDgZB.js";const C=`const menuOptions = [
    {
        text: 'Edit',
        value: 'EDIT_BUTTON',
    },
    {
        text: 'Delete',
        isDestructive: true,
        value: 'DELETE_BUTTON',
    },
];`,A=r=>{const{variant:n=""}=r,a=`import { MenuButton${n} } from '@driponfleek/bankai-ui-buttons';`,p=`${C}

<MenuButton${n} menuOptions={menuOptions} />`;return t.jsxs(o,{children:[t.jsx(l,{children:u("titles.implementation")}),t.jsx(o,{children:t.jsx(m,{importCodeStr:a,usageCodeStr:p,shouldShowUsageCopy:!1})})]})},D={...d,text:"Menu Button Text",isDisabled:!1,shouldCloseOnBlur:!0,shouldCloseOnSelection:!0,menuOptions:g},N={...x({description:i.contextCls.description,propName:"btnContextCls"}),...i,...c,...f({propName:"menuOptions"}),variant:{...s.variant,description:`${s.variant.description} When not defined the Default button is rendered with minimal styling and can be used as a starting point for a new button variant if one of the predefined variants do not fit your use case.`},...e({action:"selected",propName:"onSelection"}),...e({action:"menu toggled",propName:"onMenuToggle"}),...e({propName:"renderMenuOption"})};export{A as S,N as a,D as b};
