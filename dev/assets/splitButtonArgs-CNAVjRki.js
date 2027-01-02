import{j as t}from"./iframe-Bwtjv6M8.js";import{C as M}from"./CompImportAndUsage-SUknwE2P.js";import{c as m,S as l,g as f}from"./localeUtils-DYQec-yL.js";import{S as P}from"./SectionTitle-D4my5nK3.js";import{B as T}from"./storyConst-JGLej8X0.js";import{C as b}from"./ComponentPreview-vlydQJjs.js";import{B as g}from"./ButtonSecondary-DXgz5PVQ.js";import{M as j,a as y,b as A,m as h}from"./menuButtonMocks-Cw03Uvb9.js";import{B as v,d as O,e as u}from"./Button-6egrR1r1.js";import{B as _}from"./BankaiCaretDown-p9D9K5Uo.js";import{B as N}from"./ButtonPrimary-Bryq8Jo0.js";import{i as D,a as I,c as $}from"./sharedArgs-D4Rh41Jj.js";import{c as k}from"./argTypesUtils-4NuwDgZB.js";const r=n=>{const{contextCls:o,isDisabled:e=!1,menuOptions:s=[],onMainClick:a=r.onMainClick,onMenuSelection:c=r.onMenuSelection,renderMainButton:p=v,renderMenuButton:d=j,renderMenuButtonIcon:B=_}=n,i=u,S={[`${i}--disabled`]:e},{mainButtonProps:C,menuButtonProps:x}=O(n,i);return t.jsx("div",{className:m(i,S,o),children:t.jsxs("div",{className:`${i}__inner`,children:[t.jsx("div",{className:`${i}__main-btn-container`,children:p({...C,onClick:a})}),t.jsx("div",{className:`${i}__menu-btn-container`,children:d({...x,menuOptions:s,onSelection:c,renderIcon:B})})]})})};r.onMainClick=()=>Promise.resolve();r.onMenuSelection=()=>Promise.resolve();const E=n=>{const{contextCls:o,renderMainButton:e=N,renderMenuButton:s=y,...a}=n,c=`${u}--primary`;return t.jsx(r,{...a,contextCls:m(c,o),renderMainButton:e,renderMenuButton:s})},R=n=>{const{contextCls:o,renderMainButton:e=g,renderMenuButton:s=A,...a}=n,c=`${u}--secondary`;return t.jsx(r,{...a,contextCls:m(c,o),renderMainButton:e,renderMenuButton:s})},U=`const menuOptions = [
    {
        text: 'Edit',
        value: 'EDIT_BUTTON',
    },
    {
        text: 'Delete',
        isDestructive: true,
        value: 'DELETE_BUTTON',
    },
];`,nt=n=>{const{variant:o=""}=n,e=`import { SplitButton${o} } from '@driponfleek/bankai-ui-buttons';`,s=`${U}

<SplitButton${o}
    mainButtonProps={{ text: 'Main Action' }}
    menuButtonProps={{ 'aria-label': 'More options' }}
    menuOptions={menuOptions}
/>`;return t.jsxs(l,{children:[t.jsx(P,{children:f("titles.implementation")}),t.jsx(l,{children:t.jsx(M,{importCodeStr:e,usageCodeStr:s,shouldShowUsageCopy:!1})})]})},{PRIMARY:L,SECONDARY:w}=T,Y={[L]:E,[w]:R},ot=n=>{const{variant:o,...e}=n,s=Y[o]??r;return t.jsx(l,{children:t.jsx(b,{shouldCheckA11Y:!0,children:t.jsx(s,{...e})})})},et={...$,isDisabled:!1,menuOptions:h,mainButtonProps:{text:"Main Action",isDisabled:!1},menuButtonProps:{"aria-label":"More options",isDisabled:!1,onMenuToggle:()=>Promise.resolve()}},st={...I,...k({propName:"menuOptions"}),...D};export{ot as S,nt as a,st as b,et as c,r as d,E as e,R as f};
