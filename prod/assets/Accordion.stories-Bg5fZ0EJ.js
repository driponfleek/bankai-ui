import{r as l,j as e,a as Pe}from"./iframe-DZzqiHAR.js";import{c as T,g as q,S as m}from"./localeUtils-CdBOXFH8.js";import{b as Te}from"./storiesConfigUtils-D8Djezz0.js";import{C as $}from"./ComponentPreviewWithCodeBlock-BPjgAAZW.js";import{S as y}from"./SectionTitle-iyDMc6rl.js";import{P as p}from"./Paragraph-DJfrcqaZ.js";import{B as Y}from"./ButtonSecondary-DyX5RypE.js";import{B as Ee}from"./BankaiChevronDown-yX1WrtwI.js";import{B as Oe}from"./BankaiChevronRight-CkPkgeJA.js";import{B as Le}from"./BankaiX-D9UPJ896.js";import{B as De}from"./BankaiPlus-DtHdXxIT.js";import{O as _e,a as ge}from"./OmniListItem-BSLc1o_4.js";import{H as me}from"./Hyperlink-BlW4LYHS.js";import{C as Ne}from"./CompImportAndUsage-kV-x9mde.js";import{C as Re}from"./ComponentPreview-Da5Zvfqy.js";import{P as $e}from"./PropsTable-Daz4MbOJ.js";import{S as Me}from"./StoryLayout-BBjP0wJI.js";import{c as Be,a as He}from"./sharedArgs-AajFtXyv.js";import{f as ae,s as We,n as Ke,b as de,c as xe}from"./argTypesUtils-4NuwDgZB.js";import"./preload-helper-D9Z9MdNV.js";import"./ComponentPreviewWithCodeBlock-BtYTxdmn.js";import"./CodeBlock-CeXvwlye.js";import"./clipboardUtils-DU0Y7-h4.js";import"./extends-V8a3TPL4.js";import"./Button-D7kmETXn.js";import"./BankaiSpinner-Bn4uzh0p.js";import"./shared-DAaMVwvV.js";import"./CodeBlock-BcsZWrj7.js";const G=l.createContext({expandedIds:[],hasHeadings:!0,headingLvl:3,lockedId:void 0,prefix:"bankai-accordion",renderTriggerIcon:void 0,onItemFocusChange:()=>Promise.resolve(),registerTrigger:()=>Promise.resolve(),toggle:()=>Promise.resolve()}),X=l.createContext({hasStandaloneIcon:!1,id:void 0,isExpanded:!1,isLocked:!1,panelDomId:void 0,registerIcon:()=>()=>Promise.resolve(),triggerDomId:void 0}),je=n=>l.Children.toArray(n).flatMap(o=>o?.type===l.Fragment?je(o.props.children):[o]),Fe=n=>n!==void 0&&n!=="",Ve=(n,o)=>{const t=je(n),s=t.filter(i=>i?.type===o),r=s.map(i=>i.props.id).filter(i=>Fe(i));return{itemIds:r,missingIdCount:s.length-r.length,unknownCount:t.length-s.length}},U=n=>n.join(`
`),ce=n=>n?n.split(`
`):[],J=n=>[...new Set(n)],fe=(n,o,t)=>{const s=n.indexOf(t);return n.slice(s+1).find(i=>o.includes(i))??n.slice(0,s).reverse().find(i=>o.includes(i))},Ue=(n,o,t,s)=>{const{ids:r,removedIds:i}=n,c=r.filter(d=>!o.includes(d)),a=c.find(d=>t.includes(d)),h=c.includes(s);return{key:U(o),ids:o,removedIds:J([...i,...c]).filter(d=>!o.includes(d)),fallbackId:a===void 0?void 0:fe(r,o,a),focusId:h?fe(r,o,s):void 0}},Ye=n=>{const{itemIds:o,requestedIds:t,removedIds:s,fallbackId:r,isMultiExpand:i,shouldKeepOneExpanded:c}=n;let a=J(t).filter(d=>!s.includes(d));!i&&a.length>1&&(a=[a.find(d=>o.includes(d))??a[0]]);const h=a.some(d=>o.includes(d));if(c&&o.length&&!h){const d=o.includes(r)?r:o[0];a=i?[...a,d]:[d]}return a},qe=(n,o,t)=>{const s=o.filter(r=>n.includes(r));return t&&s.length===1?s[0]:void 0},Ge=(n,o,t)=>n.includes(o)?n.filter(s=>s!==o):t?[...n,o]:[o],Xe=(n,o)=>{const t=o.find(s=>!n.includes(s));return t!==void 0?{id:t,isExpanded:!0,expandedIds:o}:{id:n.find(s=>!o.includes(s)),isExpanded:!1,expandedIds:o}},Je=(n,o)=>{const t=String(o).replace(/\s+/g,"-");return{triggerDomId:`${n}-trigger-${t}`,panelDomId:`${n}-panel-${t}`}},Ae=(n="")=>n.split(",").map(o=>o.trim()).filter(Boolean).map(o=>o.endsWith("ms")?parseFloat(o):parseFloat(o)*1e3||0),ze=n=>{if(!n)return 0;const{animationName:o,animationDuration:t,animationDelay:s}=window.getComputedStyle(n);if(!o||o==="none")return 0;const r=Ae(t),i=Ae(s);return Math.max(0,...r.map((c,a)=>c+(i[a]??i[0]??0)))},Qe=n=>{},Ze=(n,{missingIdCount:o=0,unknownCount:t=0}={})=>{const s=[],r=n.filter((i,c)=>n.indexOf(i)!==c);return o&&s.push(`Every AccordionItem needs an id. ${o} AccordionItem(s) without one can't be tracked.`),t&&s.push(`Accordion expects <AccordionItem> children (fragments are fine). ${t} other child element(s) aren't tracked, so removing them can't move focus or keep one item expanded.`),r.length&&s.push(`AccordionItem IDs must be unique within an Accordion. Duplicates: ${J(r).join(", ")}.`),s},en=(n,o,t)=>{const{isMultiExpand:s,shouldKeepOneExpanded:r,itemIds:i}=t,c=[],a=J(n).filter(h=>i.includes(h));return!s&&a.length>1&&c.push(`Only one item can be expanded unless isMultiExpand is set. Expanded "${o[0]}" and collapsed the rest.`),r&&i.length&&!a.length&&n.length===0&&c.push("shouldKeepOneExpanded is set but no item was expanded. The first item was expanded."),c},g=n=>{const{contextCls:o,id:t,onBlur:s=g.onBlur,onFocus:r=g.onFocus,children:i,...c}=n,{expandedIds:a,lockedId:h,prefix:d,onItemFocusChange:x}=l.useContext(G),[u,E]=l.useState(!1),M=l.useCallback(()=>(E(!0),()=>E(!1)),[]),k="bankai-accordion-item",j=a.includes(t),O=h!==void 0&&h===t,b={[`${k}--is-expanded`]:j,[`${k}--is-locked`]:O},w={id:t,hasStandaloneIcon:u,isExpanded:j,isLocked:O,registerIcon:M,...Je(d,t)},B=v=>{x(t),r(v)},L=v=>{v.currentTarget.contains(v.relatedTarget)||x(),s(v)};return e.jsx("div",{...c,className:T(k,b,o),onBlur:L,onFocus:B,children:e.jsx(X,{value:w,children:i})})};g.onBlur=()=>Promise.resolve();g.onFocus=()=>Promise.resolve();const P=n=>{const{contextCls:o,defaultExpandedIds:t=[],expandedIds:s,hasHeadings:r=!0,headingLvl:i=3,id:c,isMultiExpand:a=!1,shouldKeepOneExpanded:h=!1,onChange:d=P.onChange,onItemIdsChange:x=P.onItemIdsChange,renderTriggerIcon:u,children:E,...M}=n,k="bankai-accordion",j=l.useId(),O=c||j,{itemIds:b,missingIdCount:w,unknownCount:B}=Ve(E,g),L=U(b),v=s!==void 0,[he,H]=l.useState(t),[Q,F]=l.useState(),D=v?s:he,[Z,pe]=l.useState({key:L,ids:b,removedIds:[],fallbackId:void 0,focusId:void 0});let ee=Z;Z.key!==L&&(ee=Ue(Z,b,D,Q),pe(ee));const{removedIds:be,fallbackId:we,focusId:ne}=ee,W=Ye({itemIds:b,requestedIds:D,removedIds:be,fallbackId:we,isMultiExpand:a,shouldKeepOneExpanded:h}),oe=U(W),te=U(D),ue=qe(b,W,h),se=l.useRef(new Map),re=l.useRef({}),ie=[...Ze(b,{missingIdCount:w,unknownCount:B}),...en(D,W,{isMultiExpand:a,shouldKeepOneExpanded:h,itemIds:b})].join(`
`);l.useEffect(()=>{re.current={onChange:d,onItemIdsChange:x}}),l.useEffect(()=>{ie&&ie.split(`
`).forEach(Qe)},[ie]),l.useEffect(()=>{re.current.onItemIdsChange(ce(L))},[L]),l.useEffect(()=>{if(oe===te)return;const A=ce(oe);v||H(A),re.current.onChange(Xe(ce(te),A))},[oe,te,v]),l.useEffect(()=>{if(ne===void 0)return;const{activeElement:A}=document;(!A||A===document.body)&&se.current.get(ne)?.focus(),pe(_=>({..._,focusId:void 0}))},[ne]);const Se={expandedIds:W,hasHeadings:r,headingLvl:i,lockedId:ue,prefix:O,renderTriggerIcon:u,onItemFocusChange:F,registerTrigger:(A,_)=>{_?se.current.set(A,_):se.current.delete(A)},toggle:A=>{if(A===ue)return;const _=Ge(W,A,a);v||H(_),d({id:A,isExpanded:_.includes(A),expandedIds:_})}};return e.jsx("div",{...M,className:T(k,o),children:e.jsx(G,{value:Se,children:E})})};P.onChange=()=>Promise.resolve();P.onItemIdsChange=()=>Promise.resolve();const N=n=>{const{contextCls:o,...t}=n;return e.jsx(P,{...t,contextCls:T("bankai-accordion-card",o)})},Ie=n=>{const{contextCls:o,children:t,...s}=n;return e.jsx("div",{...s,className:T("bankai-accordion-header",o),children:t})},nn=n=>{const{contextCls:o,renderIcon:t}=n,{renderTriggerIcon:s,toggle:r}=l.useContext(G),{id:i,isExpanded:c,isLocked:a,registerIcon:h}=l.useContext(X),d="bankai-accordion-icon",x={[`${d}--is-expanded`]:c,[`${d}--is-locked`]:a},u=t??s??Ee;l.useLayoutEffect(()=>h(),[h]);const E=()=>{r(i)};return e.jsx("button",{className:T(d,x,o),type:"button","aria-hidden":"true",tabIndex:-1,onClick:E,children:u({contextCls:`${d}__icon`},{isExpanded:c})})},ve=n=>{const{contextCls:o,hasHeadings:t=!1,...s}=n;return e.jsx(P,{...s,contextCls:T("bankai-accordion-link",o),hasHeadings:t})},on=(n,o)=>{const[t,s]=l.useState({wasExpanded:n,isClosing:!1,hasToggled:!1});let{isClosing:r,hasToggled:i}=t;return t.wasExpanded!==n&&(r=!n,i=!0,s({wasExpanded:n,isClosing:r,hasToggled:i})),l.useLayoutEffect(()=>{if(!r)return;const c=o.current,a=ze(c),h=()=>s(u=>({...u,isClosing:!1}));if(!a){h();return}const d=u=>{u.target===c&&h()},x=setTimeout(h,a+50);return c.addEventListener("animationend",d),()=>{c.removeEventListener("animationend",d),clearTimeout(x)}},[r,o]),{isHidden:!n&&!r,isClosing:r,hasToggled:i}},C=n=>{const{contextCls:o,children:t,...s}=n,{isExpanded:r,panelDomId:i,triggerDomId:c}=l.useContext(X),a=l.useRef(),{isHidden:h,isClosing:d,hasToggled:x}=on(r,a),u="bankai-accordion-panel",E={[`${u}--is-expanded`]:r,[`${u}--is-closing`]:d,[`${u}--has-toggled`]:x};return e.jsx("div",{id:i,role:"region","aria-labelledby":c,...s,ref:a,className:T(u,E,o),hidden:h,inert:d||void 0,children:e.jsx("div",{className:`${u}__content`,children:e.jsx("div",{className:`${u}__content-inner`,children:t})})})},ke=n=>{const{contextCls:o,renderTriggerIcon:t=Oe,...s}=n;return e.jsx(P,{...s,contextCls:T("bankai-accordion-tree",o),renderTriggerIcon:t})},f=n=>{const{contextCls:o,expandedLabel:t,onClick:s=f.onClick,renderIcon:r,children:i,...c}=n,{hasHeadings:a,headingLvl:h,renderTriggerIcon:d,registerTrigger:x,toggle:u}=l.useContext(G),{hasStandaloneIcon:E,id:M,isExpanded:k,isLocked:j,panelDomId:O,triggerDomId:b}=l.useContext(X),w="bankai-accordion-trigger",B=t!==void 0,L=k&&B?t:i,v={[`${w}--is-expanded`]:k,[`${w}--is-locked`]:j},H=E?void 0:(r??d??Ee)({contextCls:`${w}__icon`},{isExpanded:k}),Q=D=>{u(M),s(D)},F=e.jsxs("button",{...c,ref:D=>x(M,D),type:"button",id:b,className:T(w,v,o),"aria-controls":O,"aria-disabled":j||void 0,"aria-expanded":B?void 0:k,onClick:Q,children:[e.jsx("span",{className:`${w}__text`,children:L}),H!=null&&e.jsx("span",{className:`${w}__icon-container`,"aria-hidden":!0,children:H})]});return a?e.jsx("div",{className:`${w}-heading`,role:"heading","aria-level":h,children:F}):F};f.onClick=()=>Promise.resolve();const le=(n={})=>{const{defaultExpandedIds:o=[],isMultiExpand:t=!1,shouldKeepOneExpanded:s=!1,onChange:r=le.onChange}=n,[i,c]=l.useState(o),[a,h]=l.useState([]),d=t,x=!s,u=(j,O)=>{c(j),r(O)};return{expandedIds:i,canExpandAll:d,canCollapseAll:x,expandAll:()=>{d&&u(a,{expandedIds:a})},collapseAll:()=>{x&&u([],{expandedIds:[]})},props:{expandedIds:i,isMultiExpand:t,shouldKeepOneExpanded:s,onChange:j=>{u(j.expandedIds,j)},onItemIdsChange:h}}};le.onChange=()=>Promise.resolve();const tn="0.1.0",sn={version:tn},rn=Te(q("stories.components.accordions.categoryTitle")),an=sn,I=n=>n.map(([o,t])=>({id:o.toLowerCase().replace(/\s+/g,"-"),title:o,content:t})),z=I([["Shipping","Orders ship within two business days. You get a tracking link by email as soon as your package leaves the warehouse."],["Returns","Return anything within 30 days for a full refund. Start a return from your order history and print the prepaid label."],["Warranty","Every product is covered for one year against defects. Contact support with your order number to start a claim."]]),S={account:I([["Profile","Your name, photo and bio, shown to people you work with."],["Password","Change your password or sign out of every other device."],["Email","The address we use for sign-in and account notices."]]),billing:I([["Plan","You are on the Team plan, billed yearly."],["Invoices","Download past invoices as PDFs for your records."],["Payment method","The card or bank account charged at renewal."]]),privacy:I([["Data export","Download a copy of everything stored in your account."],["Cookies","Choose which optional cookies this site can use."],["Data sharing","Control what is shared with connected apps."]]),team:I([["Members","Everyone with access to this workspace."],["Roles","What each role can view, edit and manage."],["Invitations","Pending invites and the links that go with them."]]),notifications:I([["Email alerts","Which updates arrive in your inbox."],["Push alerts","Which updates appear on your phone."],["Digest","A weekly summary instead of individual alerts."]]),storage:I([["Usage","How much of your storage is in use, by file type."],["Retention","How long deleted files are kept before removal."],["Backups","When backups run and where they are stored."]]),support:I([["Contact us","Reach support by chat or email, weekdays 9 to 5."],["Status","Current service status and recent incidents."],["Guides","Step-by-step help for common tasks."]]),addresses:I([["Home","12 Elm Street, Springfield"],["Work","400 Market Avenue, Suite 9, Springfield"],["Gift","88 Lake Road, Shelbyville"]]),cards:I([["Visa","Default card for purchases."],["Mastercard","Backup card used if the default fails."],["Gift balance","Store credit applied before any card."]]),integrations:I([["Calendar","Sync due dates to your calendar."],["Chat","Post updates to a chat channel."],["Webhooks","Send events to your own endpoints."]]),developer:I([["API keys","Create and revoke keys for scripts and services."],["Rate limits","How many requests each key can make per minute."],["Changelog","Recent changes to the API."]]),projects:I([["Website redesign","New layout and navigation, due next quarter."],["Mobile app","First release for iOS and Android."],["Data migration","Moving records to the new database."]])},R=`{items.map(({ id, title, content }) => (
        <AccordionItem key={id} id={id}>
            <AccordionTrigger>{title}</AccordionTrigger>
            <AccordionPanel>
                <Paragraph>{content}</Paragraph>
            </AccordionPanel>
        </AccordionItem>
    ))}`,K=n=>`import {
    ${n},
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';`,dn=`import {
    AccordionCard,
    AccordionItem,
    AccordionLink,
    AccordionPanel,
    AccordionTree,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

<AccordionCard headingLvl={4}>
    ${R}
</AccordionCard>

<AccordionTree headingLvl={4}>
    ${R}
</AccordionTree>

<AccordionLink>
    <AccordionItem id="details">
        <AccordionTrigger expandedLabel="Hide details">
            Show details
        </AccordionTrigger>
        <AccordionPanel>
            <Paragraph>{details}</Paragraph>
        </AccordionPanel>
    </AccordionItem>
</AccordionLink>`,cn=`import { BankaiPlus, BankaiX } from '@driponfleek/bankai-ui-icons';
${K("AccordionTree")}

// The second argument carries the item's state
const renderPlusIcon = (iconProps, { isExpanded }) =>
    isExpanded ? BankaiX(iconProps) : BankaiPlus(iconProps);

<AccordionTree headingLvl={4} renderTriggerIcon={renderPlusIcon}>
    ${R}
</AccordionTree>`,ln=`${K("AccordionCard")}

<AccordionCard
    headingLvl={4}
    isMultiExpand
    defaultExpandedIds={['members', 'roles']}
>
    ${R}
</AccordionCard>`,hn=`${K("AccordionCard")}

// One at a time, and one always open
<AccordionCard headingLvl={4} shouldKeepOneExpanded>
    ${R}
</AccordionCard>

// Any number open, but never none
<AccordionCard headingLvl={4} isMultiExpand shouldKeepOneExpanded>
    ${R}
</AccordionCard>`,pn=`import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import {
    AccordionCard,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
    useAccordionState,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

const accordion = useAccordionState({ isMultiExpand: true });

<ButtonSecondary
    text="Expand all"
    isDisabled={!accordion.canExpandAll}
    onClick={accordion.expandAll}
/>
<ButtonSecondary
    text="Collapse all"
    isDisabled={!accordion.canCollapseAll}
    onClick={accordion.collapseAll}
/>
<AccordionCard headingLvl={4} {...accordion.props}>
    ${R}
</AccordionCard>`,un=`import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import {
    AccordionCard,
    AccordionHeader,
    AccordionIcon,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

const handleEdit = ({ data }) => {
    editItem(data.id);
};

// Actions after the icon
<AccordionCard headingLvl={4}>
    {items.map(({ id, title, content }) => (
        <AccordionItem key={id} id={id}>
            <AccordionHeader>
                <AccordionTrigger>{title}</AccordionTrigger>
                <ButtonSecondary
                    text="Edit"
                    aria-label={\`Edit \${title}\`}
                    data={{ id }}
                    onClick={handleEdit}
                />
            </AccordionHeader>
            <AccordionPanel>
                <Paragraph>{content}</Paragraph>
            </AccordionPanel>
        </AccordionItem>
    ))}
</AccordionCard>

// Actions before the icon: AccordionIcon takes the icon out of the trigger
<AccordionCard headingLvl={4}>
    {items.map(({ id, title, content }) => (
        <AccordionItem key={id} id={id}>
            <AccordionHeader>
                <AccordionTrigger>{title}</AccordionTrigger>
                <ButtonSecondary
                    text="Edit"
                    aria-label={\`Edit \${title}\`}
                    data={{ id }}
                    onClick={handleEdit}
                />
                <AccordionIcon />
            </AccordionHeader>
            <AccordionPanel>
                <Paragraph>{content}</Paragraph>
            </AccordionPanel>
        </AccordionItem>
    ))}
</AccordionCard>`,gn=`${K("AccordionLink")}

<AccordionLink>
    <AccordionItem id="specs">
        <AccordionPanel>
            <Paragraph>{specs}</Paragraph>
        </AccordionPanel>
        <AccordionTrigger expandedLabel="Hide specs">Show specs</AccordionTrigger>
    </AccordionItem>
</AccordionLink>`,mn=`${K("Accordion")}

// No styles: style .bankai-accordion-item, -header, -trigger and -panel yourself
<Accordion headingLvl={4} contextCls="my-accordion">
    ${R}
</Accordion>`,xn=()=>{const n=le({isMultiExpand:!0});return e.jsxs(m,{children:[e.jsx(y,{headingLvl:3,children:"Expand and Collapse All"}),e.jsx(p,{children:"useAccordionState holds the expanded items for you, so buttons anywhere on the page can expand or collapse everything. Expand all needs isMultiExpand, and collapse all is off with shouldKeepOneExpanded; canExpandAll and canCollapseAll say which apply."}),e.jsxs($,{codeString:pn,shouldCheckA11Y:!0,shouldShowCopy:!0,children:[e.jsxs("div",{className:"bankai-sb-accordions__actions",children:[e.jsx(Y,{text:"Expand all",isDisabled:!n.canExpandAll,onClick:n.expandAll}),e.jsx(Y,{text:"Collapse all",isDisabled:!n.canCollapseAll,onClick:n.collapseAll})]}),e.jsx(N,{headingLvl:4,...n.props,children:S.support.map(({id:o,title:t,content:s})=>e.jsxs(g,{id:o,children:[e.jsx(f,{children:t}),e.jsx(C,{children:e.jsx(p,{children:s})})]},o))})]})]})},Ce=()=>Promise.resolve(),fn=()=>e.jsxs(m,{children:[e.jsx(y,{headingLvl:3,children:"Actions in the Header"}),e.jsx(p,{children:"AccordionHeader puts actions beside the trigger. Only the trigger goes inside the heading, so the actions are never nested in the button and no absolute positioning is needed."}),e.jsx($,{codeString:un,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsxs("div",{className:"bankai-sb-accordions__stack",children:[e.jsx(N,{headingLvl:4,children:S.addresses.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsxs(Ie,{children:[e.jsx(f,{children:o}),e.jsx(Y,{text:"Edit","aria-label":`Edit ${o}`,data:{id:n},onClick:Ce})]}),e.jsx(C,{children:e.jsx(p,{children:t})})]},n))}),e.jsx(N,{headingLvl:4,children:S.cards.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsxs(Ie,{children:[e.jsx(f,{children:o}),e.jsx(Y,{text:"Edit","aria-label":`Edit ${o}`,data:{id:n},onClick:Ce}),e.jsx(nn,{})]}),e.jsx(C,{children:e.jsx(p,{children:t})})]},n))})]})})]}),An=()=>e.jsxs(m,{children:[e.jsx(y,{headingLvl:3,children:"Keeping One Expanded"}),e.jsx(p,{children:"shouldKeepOneExpanded stops the last expanded item from closing. Its trigger is aria-disabled, so it stays focusable and reads as unavailable, and it gets a --is-locked class you can use to hide its icon. With nothing expanded, the first item opens."}),e.jsx($,{codeString:hn,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsxs("div",{className:"bankai-sb-accordions__stack",children:[e.jsx(N,{headingLvl:4,shouldKeepOneExpanded:!0,children:S.notifications.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(p,{children:t})})]},n))}),e.jsx(N,{headingLvl:4,isMultiExpand:!0,shouldKeepOneExpanded:!0,children:S.storage.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(p,{children:t})})]},n))})]})})]}),In=["members","roles"],Cn=()=>e.jsxs(m,{children:[e.jsx(y,{headingLvl:3,children:"Several Expanded at Once"}),e.jsx(p,{children:"With isMultiExpand, opening an item leaves the others as they are."}),e.jsx($,{codeString:ln,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsx(N,{headingLvl:4,isMultiExpand:!0,defaultExpandedIds:In,children:S.team.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(p,{children:t})})]},n))})})]}),yn=(n,{isExpanded:o})=>o?Le(n):De(n),En=()=>e.jsxs(m,{children:[e.jsx(y,{headingLvl:3,children:"Tree with Plus Icons"}),e.jsx(p,{children:"Icons are fully replaceable. renderTriggerIcon gets the item state as its second argument, so the icon can change when the item expands."}),e.jsx($,{codeString:cn,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsx(ke,{headingLvl:4,renderTriggerIcon:yn,children:S.privacy.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(p,{children:t})})]},n))})})]}),jn=()=>e.jsxs(m,{children:[e.jsx(y,{headingLvl:3,children:"Trigger Below the Content"}),e.jsx(p,{children:"Composition decides the order: put AccordionPanel before the trigger and the content opens above it. Focus stays on the trigger."}),e.jsx($,{codeString:gn,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsx(ve,{children:e.jsxs(g,{id:"specs",children:[e.jsx(C,{children:e.jsx(p,{children:z[2].content})}),e.jsx(f,{expandedLabel:"Hide specs",children:"Show specs"})]})})})]}),vn=()=>e.jsxs(m,{children:[e.jsx(y,{headingLvl:3,children:"Unstyled"}),e.jsx(p,{children:"Accordion on its own ships no styles: the behavior, ARIA wiring and hidden/inert handling, with class names to style yourself."}),e.jsx($,{codeString:mn,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsx(P,{headingLvl:4,children:S.integrations.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(p,{children:t})})]},n))})})]}),kn=()=>e.jsxs(m,{children:[e.jsx(y,{headingLvl:3,children:"Variants"}),e.jsx(p,{children:"Each variant is its own component and brings only its own styles. Card shows each item as a card, Tree leads with a turning chevron, and Link looks like a Show more link. AccordionLink leaves out headings, since a lone Show details toggle isn't a section heading."}),e.jsx($,{codeString:dn,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsxs("div",{className:"bankai-sb-accordions__stack",children:[e.jsx(N,{headingLvl:4,children:S.account.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(p,{children:t})})]},n))}),e.jsx(ke,{headingLvl:4,children:S.billing.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(p,{children:t})})]},n))}),e.jsx(ve,{children:e.jsxs(g,{id:"details",children:[e.jsx(f,{expandedLabel:"Hide details",children:"Show details"}),e.jsx(C,{children:e.jsx(p,{children:z[0].content})})]})})]})})]}),bn=()=>e.jsxs(m,{children:[e.jsx(y,{children:"Examples"}),e.jsx(kn,{}),e.jsx(En,{}),e.jsx(Cn,{}),e.jsx(An,{}),e.jsx(xn,{}),e.jsx(fn,{}),e.jsx(jn,{}),e.jsx(vn,{})]}),wn=()=>e.jsxs(m,{children:[e.jsx(y,{children:q("titles.furtherReading")}),e.jsx(m,{children:e.jsxs(_e,{children:[e.jsx(ge,{children:e.jsx(me,{href:"https://www.w3.org/WAI/ARIA/apg/patterns/accordion/",shouldOpenInNewWindow:!0,children:"WAI-ARIA Authoring Practices: Accordion Pattern"})}),e.jsx(ge,{children:e.jsx(me,{href:"https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/",shouldOpenInNewWindow:!0,children:"WAI-ARIA Authoring Practices: Disclosure Pattern"})})]})})]}),Sn=`import {
    AccordionCard,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';`,Pn=`<AccordionCard>
    <AccordionItem id="shipping">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionPanel>…</AccordionPanel>
    </AccordionItem>
</AccordionCard>`,Tn=()=>e.jsxs(m,{children:[e.jsx(y,{children:q("titles.implementation")}),e.jsx(m,{children:e.jsx(Ne,{importCodeStr:Sn,usageCodeStr:Pn,shouldShowUsageCopy:!1})})]}),On=[z[0].id],Ln=n=>e.jsx(m,{children:e.jsx(Re,{shouldCheckA11Y:!0,children:e.jsx(N,{...n,defaultExpandedIds:On,children:z.map(({id:o,title:t,content:s})=>e.jsxs(g,{id:o,children:[e.jsx(f,{children:t}),e.jsx(C,{children:e.jsx(p,{children:s})})]},o))})})}),Dn=[{name:"id",type:"string",description:"Unique item ID within the Accordion. Used for expandedIds and the generated DOM IDs."},{name:"children",type:"AccordionHeader | AccordionTrigger | AccordionPanel",description:"A header (or a trigger on its own) and a panel. Put the panel first to render the trigger below the content."},{name:"contextCls",type:"string",description:"Additional class name(s) for the root element."},{name:"...rest",type:"any",description:"Passed to the root element."}],_n=[{name:"children",type:"node",description:"The AccordionTrigger plus anything to show beside it, such as actions. Only the trigger goes inside the heading, so actions are never nested in the button."},{name:"contextCls",type:"string",description:"Additional class name(s) for the root element."},{name:"...rest",type:"any",description:"Passed to the root element."}],Nn=[{name:"children",type:"node",description:"The trigger label."},{name:"renderIcon",type:"({ contextCls }, { isExpanded }) => node",description:"Icon for this trigger. Overrides the Accordion's renderTriggerIcon. Pass a Bankai icon directly, or return nothing for no icon."},{name:"expandedLabel",type:"node",description:"Label while expanded, such as Hide specs when the label is Show specs. Always set it with AccordionLink. Leaves out aria-expanded so the state is not announced twice."},{name:"contextCls",type:"string",description:"Additional class name(s) for the button."},{name:"onClick",type:"(evt) => void",description:"Called after the trigger toggles its item."},{name:"...rest",type:"any",description:"Passed to the button."}],Rn=[{name:"renderIcon",type:"({ contextCls }, { isExpanded }) => node",description:"Icon to show. Overrides the Accordion's renderTriggerIcon."},{name:"contextCls",type:"string",description:"Additional class name(s) for the root element."}],$n=[{name:"children",type:"node",description:"Panel content. Hidden while collapsed, and inert while the closing animation plays, so it never takes focus while out of view."},{name:"contextCls",type:"string",description:"Additional class name(s) for the root element."},{name:"...rest",type:"any",description:'Passed to the root element, after the defaults, so you can replace role="region" when there are many panels.'}],Mn=[{name:"defaultExpandedIds",type:"string[]",defaultValue:"[]",description:"Initially expanded item IDs."},{name:"isMultiExpand",type:"boolean",defaultValue:"false",description:"Whether several items can be expanded at once. Needed for expandAll."},{name:"shouldKeepOneExpanded",type:"boolean",defaultValue:"false",description:"Whether one item must always stay expanded. collapseAll does nothing while this is on."},{name:"onChange",type:"({ id, isExpanded, expandedIds }) => void",description:"Called when the expanded items change."}],Bn=[{name:"props",type:"Object",description:"Spread onto the Accordion. Carries expandedIds, isMultiExpand, shouldKeepOneExpanded, onChange and onItemIdsChange."},{name:"expandedIds",type:"string[]",description:"The expanded item IDs."},{name:"expandAll",type:"() => void",description:"Expands every item. Needs isMultiExpand."},{name:"collapseAll",type:"() => void",description:"Collapses every item. Off with shouldKeepOneExpanded."},{name:"canExpandAll",type:"boolean",description:"Whether expandAll can be used."},{name:"canCollapseAll",type:"boolean",description:"Whether collapseAll can be used."}],Hn=[{title:"AccordionItem",desc:"One item. Its order of header and panel decides whether the trigger sits above or below the content.",rows:Dn},{title:"AccordionHeader",desc:"Optional row for the trigger and anything beside it. Skip it when the trigger is on its own.",rows:_n},{title:"AccordionTrigger",desc:"The button that expands and collapses its item, wrapped in a heading unless hasHeadings is off. Accordion wires up aria-expanded, aria-controls and the locked state.",rows:Nn},{title:"AccordionIcon",desc:"Optional. Place it in an AccordionHeader, for example after actions, to move the icon out of the trigger. It toggles the item on click but is hidden from assistive tech and the tab order, since the trigger already does the same.",rows:Rn},{title:"AccordionPanel",desc:"The content region, labelled by its trigger.",rows:$n},{title:"useAccordionState options",desc:"Holds the expanded items so you can expand or collapse them from outside. Spread its props onto the Accordion.",rows:Mn},{title:"useAccordionState returns",rows:Bn}],Wn=()=>e.jsxs(m,{children:[e.jsx(y,{children:"Building Blocks"}),e.jsx(p,{children:"Accordion and its variants (AccordionCard, AccordionTree, AccordionLink) take the props in the controls above."}),Hn.map(({title:n,desc:o,rows:t})=>e.jsxs(m,{children:[e.jsx(y,{headingLvl:3,children:n}),!!o&&e.jsx(p,{children:o}),e.jsx($e,{caption:`${n}`,rows:t})]},n))]}),Kn=n=>{const{isMultiExpand:o,shouldKeepOneExpanded:t}=n,s=Pe("accordions");return e.jsxs(Me,{contextCls:s,pkgVer:an.version,title:q("stories.components.accordions.accordion.title"),subTitle:rn,children:[e.jsx(Ln,{...n}),e.jsx(Tn,{}),e.jsx(bn,{}),e.jsx(Wn,{}),e.jsx(wn,{}),!1]})},ye="Not editable here: the playground is uncontrolled and starts with the first item expanded.",Fn={...Be,hasHeadings:!0,headingLvl:2,isMultiExpand:!1,shouldKeepOneExpanded:!1},Vn={...xe({description:`Expanded item IDs for controlled use. Pair with onChange, or use useAccordionState. ${ye}`,propName:"expandedIds",shouldDisableControl:!0}),...xe({defaultValue:"[]",description:`Initially expanded item IDs for uncontrolled use. ${ye}`,propName:"defaultExpandedIds",shouldDisableControl:!0}),...de({defaultValue:"false",description:"Whether several items can be expanded at once. Off: opening one item closes the open one.",propName:"isMultiExpand"}),...de({defaultValue:"false",description:"Whether one item must always stay expanded. The trigger that can't close is aria-disabled, stays focusable and gets a --is-locked class.",propName:"shouldKeepOneExpanded"}),...de({defaultValue:"true",description:"Whether each trigger is wrapped in a heading. AccordionLink turns this off.",propName:"hasHeadings"}),...Ke({defaultValue:"3",description:"Heading level for the triggers. Only changes the semantics; triggers look the same at every level. Match it to the page's outline.",propName:"headingLvl",controlOps:{min:1,max:6}}),...We({defaultValue:"useId()",description:"Prefix for the generated trigger and panel DOM IDs. Only needed if you have to reference those IDs.",propName:"id",shouldDisableControl:!0}),...He,...ae({action:"change",description:"Called with { id, isExpanded, expandedIds } when the expanded items change, including corrections such as keeping one expanded.",propName:"onChange"}),...ae({action:"itemIdsChange",description:"Called with the item IDs whenever items are added or removed. useAccordionState uses it for expandAll.",propName:"onItemIdsChange"}),...ae({description:"Default icon for every trigger, called with ({ contextCls }, { isExpanded }). A trigger's own renderIcon takes precedence.",propName:"renderTriggerIcon"})},Eo={title:"Components/Accordions",component:P,argTypes:Vn,args:Fn},V={name:"Accordion",render:Kn},jo=["Accordion"];V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
    name: 'Accordion',
    render: StoryAccordion,
}`,...V.parameters?.docs?.source}}};export{V as Accordion,jo as __namedExportsOrder,Eo as default};
