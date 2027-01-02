import{j as o}from"./iframe-Bwtjv6M8.js";import{C as p}from"./CompImportAndUsage-SUknwE2P.js";import{S as n,g as r}from"./localeUtils-DYQec-yL.js";import{S as f}from"./SectionTitle-D4my5nK3.js";import{a as u}from"./storiesConfigUtils-BsX5FbYY.js";const a={Affirmative:"BankaiCircleCheck",Cautionary:"BankaiTriangleAlert",Danger:"BankaiTriangleAlert",Info:"BankaiCircleInfo",Default:"BankaiCloud"},B=s=>{const{variant:t="",isCallout:l=!1}=s,i=a[t]||a.Default,e=l?"Callout":"Banner",c=`import { ${e}${t} } from '@driponfleek/bankai-ui-callouts';
import { ${i} } from '@driponfleek/bankai-ui-icons';`,m=`<${e}${t}
    title="${e} Title"
    msg="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    renderIcon={${i}}
/>`;return o.jsxs(n,{children:[o.jsx(f,{children:r("titles.implementation")}),o.jsx(n,{children:o.jsx(p,{importCodeStr:c,usageCodeStr:m})})]})},S="0.1.0",C={version:S},I=u(r("stories.components.callouts.categoryTitle")),$=C;export{$ as P,I as S,B as a};
