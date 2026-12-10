import{j as r}from"./jsx-runtime-DC4N2JdO.js";import{c as k}from"./localeUtils-Bgw-03Du.js";import{M as u}from"./MainContent-CRjjPms0.js";import{g as b}from"./Button-B5L0j4W_.js";const t=n=>{const{contextCls:e,text:s,data:o,onClick:i=t.onClick,renderIcon:c,children:l}=n,a="bankai-link-button",p=b(n),m=d=>{i({e:d,...o&&{data:o}})};return r.jsx("button",{...p,className:k(a,e),type:"button",onClick:m,children:r.jsx(u,{baseCls:a,text:s,renderIcon:c,children:l})})};t.onClick=()=>Promise.resolve();t.__docgenInfo={description:`@param {Object} props
@param {string} [props.contextCls] - Additional CSS class name(s) to apply to the root element
@param {string} [props.text] - Text label for the button
@param {Object} [props.data] - Arbitrary data passed to event handler callbacks
@param {Function} [props.onClick] - Callback fired on button click
@param {Function} [props.renderIcon] - Render function for the button icon`,methods:[{name:"onClick",docblock:null,modifiers:["static"],params:[],returns:null}],displayName:"LinkButton"};export{t as L};
