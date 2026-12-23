import{j as s,r as l,a as c}from"./iframe-DLH6ueBt.js";import{S as m,g as o}from"./localeUtils-Ckyxr8H7.js";import{P as d}from"./Paragraph-BlJOtv8b.js";import{S as p}from"./StoryLayout-FePr35jI.js";import{b,g as u}from"./storiesConfigUtils-CBw86yjT.js";import"./preload-helper-D9Z9MdNV.js";const C=()=>s.jsx(m,{children:s.jsx(d,{children:"Coming soon."})}),g=()=>{const[r,a]=l.useState(b()),n=t=>{t!==r&&a(t)},i=c("foundation-accessible-color-palettes");return s.jsx(p,{contextCls:i,title:o("stories.foundation.accessibility.accessibleColorPalettes.title"),subTitle:u(o("titles.accessibility")),onColorSchemeChange:n,children:s.jsx(C,{})})},A={title:"Foundation/Accessibility"},e={name:"Accessible Color Palettes",render:g,tags:["no-panel"],parameters:{a11y:{disable:!0},actions:{disable:!0}}},j=["AccessibleColorPalettes"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
    name: 'Accessible Color Palettes',
    render: StoryAccessibleColorPalettes,
    tags: ['no-panel'],
    parameters: {
        a11y: {
            disable: true,
        },
        actions: {
            disable: true,
        },
    },
}`,...e.parameters?.docs?.source}}};export{e as AccessibleColorPalettes,j as __namedExportsOrder,A as default};
