import{r as c,j as e,a as Le}from"./iframe-Abm2LPWE.js";import{c as L,S as m,g as G}from"./localeUtils-DLd2wQi7.js";import{C as R}from"./ComponentPreviewWithCodeBlock-18WHzm7l.js";import{S as I}from"./SectionTitle-CoD0VgBm.js";import{P as h}from"./Paragraph-DsFrRQrC.js";import{B as q}from"./ButtonSecondary-BGtwZzHh.js";import{B as ke}from"./BankaiChevronDown-Z5ogXYDC.js";import{B as De}from"./BankaiChevronRight-CxSTSRrs.js";import{B as _e}from"./BankaiX-DUISzcaV.js";import{B as Ne}from"./BankaiPlus-BtKCeSXc.js";import{O as Re,a as me}from"./OmniListItem-CutGrndi.js";import{H as xe}from"./Hyperlink-CCofp1ga.js";import{C as $e}from"./CompImportAndUsage-By7tBgZ9.js";import{C as Me}from"./ComponentPreview-BXELULB6.js";import{P as Be}from"./PropsTable-D-MKwjri.js";import{S as He}from"./StoryLayout-DKcdxOQ6.js";import{a as Ke}from"./storiesConfigUtils-CpKD_z0B.js";import{c as We,a as Fe}from"./sharedArgs-DmIIifM_.js";import{f as ce,s as Ve,n as Ue,b as le,c as fe}from"./argTypesUtils-4NuwDgZB.js";import"./preload-helper-D9Z9MdNV.js";import"./ComponentPreviewWithCodeBlock-D4BdAxge.js";import"./CodeBlock-CIPWYj6K.js";import"./clipboardUtils-DU0Y7-h4.js";import"./extends-V8a3TPL4.js";import"./Button-B4IOc-7w.js";import"./BankaiSpinner-DKLwpMmN.js";import"./shared-DxBnnR1k.js";/* empty css                         */import"./CodeBlock-Df2WTxyJ.js";const X=c.createContext({expandedIds:[],hasHeadings:!0,headingLvl:3,lockedId:void 0,prefix:"bankai-accordion",renderTriggerIcon:void 0,onItemFocusChange:()=>Promise.resolve(),registerTrigger:()=>Promise.resolve(),toggle:()=>Promise.resolve()}),J=c.createContext({hasStandaloneIcon:!1,id:void 0,isExpanded:!1,isLocked:!1,panelDomId:void 0,registerIcon:()=>()=>Promise.resolve(),triggerDomId:void 0}),ve=n=>c.Children.toArray(n).flatMap(o=>o?.type===c.Fragment?ve(o.props.children):[o]),Ye=n=>n!==void 0&&n!=="",qe=(n,o)=>{const t=ve(n),s=t.filter(i=>i?.type===o),r=s.map(i=>i.props.id).filter(i=>Ye(i));return{itemIds:r,missingIdCount:s.length-r.length,unknownCount:t.length-s.length}},Y=n=>n.join(`
`),he=n=>n?n.split(`
`):[],z=n=>[...new Set(n)],Ae=(n,o,t)=>{const s=n.indexOf(t);return n.slice(s+1).find(i=>o.includes(i))??n.slice(0,s).reverse().find(i=>o.includes(i))},Ge=(n,o,t,s)=>{const{ids:r,removedIds:i}=n,l=r.filter(a=>!o.includes(a)),d=l.find(a=>t.includes(a)),p=l.includes(s);return{key:Y(o),ids:o,removedIds:z([...i,...l]).filter(a=>!o.includes(a)),fallbackId:d===void 0?void 0:Ae(r,o,d),focusId:p?Ae(r,o,s):void 0}},Xe=n=>{const{itemIds:o,requestedIds:t,removedIds:s,fallbackId:r,isMultiExpand:i,shouldKeepOneExpanded:l}=n;let d=z(t).filter(a=>!s.includes(a));!i&&d.length>1&&(d=[d.find(a=>o.includes(a))??d[0]]);const p=d.some(a=>o.includes(a));if(l&&o.length&&!p){const a=o.includes(r)?r:o[0];d=i?[...d,a]:[a]}return d},Je=(n,o,t)=>{const s=o.filter(r=>n.includes(r));return t&&s.length===1?s[0]:void 0},ze=(n,o,t)=>n.includes(o)?n.filter(s=>s!==o):t?[...n,o]:[o],Qe=(n,o)=>{const t=o.find(s=>!n.includes(s));return t!==void 0?{id:t,isExpanded:!0,expandedIds:o}:{id:n.find(s=>!o.includes(s)),isExpanded:!1,expandedIds:o}},Ze=(n,o)=>{const t=String(o).replace(/\s+/g,"-");return{triggerDomId:`${n}-trigger-${t}`,panelDomId:`${n}-panel-${t}`}},Ce=(n="")=>n.split(",").map(o=>o.trim()).filter(Boolean).map(o=>o.endsWith("ms")?parseFloat(o):parseFloat(o)*1e3||0),en=n=>{if(!n)return 0;const{animationName:o,animationDuration:t,animationDelay:s}=window.getComputedStyle(n);if(!o||o==="none")return 0;const r=Ce(t),i=Ce(s);return Math.max(0,...r.map((l,d)=>l+(i[d]??i[0]??0)))},Ie=n=>{},nn=(n,{missingIdCount:o=0,unknownCount:t=0}={})=>{const s=[],r=n.filter((i,l)=>n.indexOf(i)!==l);return o&&s.push(`Every AccordionItem needs an id. ${o} AccordionItem(s) without one can't be tracked.`),t&&s.push(`Accordion expects <AccordionItem> children (fragments are fine). ${t} other child element(s) aren't tracked, so removing them can't move focus or keep one item expanded.`),r.length&&s.push(`AccordionItem IDs must be unique within an Accordion. Duplicates: ${z(r).join(", ")}.`),s},on=(n,o,t)=>{const{isMultiExpand:s,itemIds:r}=t,i=[],l=z(n).filter(d=>r.includes(d));return!s&&l.length>1&&i.push(`Only one item can be expanded unless isMultiExpand is set. Expanded "${o[0]}" and collapsed the rest.`),i},g=n=>{const{contextCls:o,id:t,onBlur:s=g.onBlur,onFocus:r=g.onFocus,children:i,...l}=n,{expandedIds:d,lockedId:p,prefix:a,onItemFocusChange:x}=c.useContext(X),[u,y]=c.useState(!1),$=c.useCallback(()=>(y(!0),()=>y(!1)),[]),k="bankai-accordion-item",E=d.includes(t),D=p!==void 0&&p===t,v={[`${k}--is-expanded`]:E,[`${k}--is-locked`]:D},b={id:t,hasStandaloneIcon:u,isExpanded:E,isLocked:D,registerIcon:$,...Ze(a,t)},M=j=>{x(t),r(j)},T=j=>{j.currentTarget.contains(j.relatedTarget)||x(),s(j)};return e.jsx("div",{...l,className:L(k,v,o),onBlur:T,onFocus:M,children:e.jsx(J,{value:b,children:i})})};g.onBlur=()=>Promise.resolve();g.onFocus=()=>Promise.resolve();const O=n=>{const{contextCls:o,defaultExpandedIds:t=[],expandedIds:s,hasHeadings:r=!0,headingLvl:i=3,id:l,isMultiExpand:d=!1,shouldKeepOneExpanded:p=!1,onChange:a=O.onChange,onItemIdsChange:x=O.onItemIdsChange,renderTriggerIcon:u,children:y,...$}=n,k="bankai-accordion",E=c.useId(),D=l||E,{itemIds:v,missingIdCount:b,unknownCount:M}=qe(y,g),T=Y(v),j=s!==void 0,[ue,K]=c.useState(t),[Z,ee]=c.useState(),[w,W]=c.useState(),V=j?s:ue,[ne,Se]=c.useState({key:T,ids:v,removedIds:[],fallbackId:void 0,focusId:void 0});let oe=ne;ne.key!==T&&(oe=Ge(ne,v,V,Z),Se(oe));const{removedIds:Pe,fallbackId:Te,focusId:te}=oe,B=Xe({itemIds:v,requestedIds:V,removedIds:Pe,fallbackId:Te,isMultiExpand:d,shouldKeepOneExpanded:p}),se=Y(B),re=Y(V);se!==re&&(!j||w?.fromKey!==re||w?.toKey!==se)&&(W({fromKey:re,toKey:se,warnings:on(V,B,{isMultiExpand:d,itemIds:v})}),j||K(B));const ge=Je(v,B,p),ie=c.useRef(new Map),ae=c.useRef({}),de=nn(v,{missingIdCount:b,unknownCount:M}).join(`
`);c.useEffect(()=>{ae.current={onChange:a,onItemIdsChange:x}}),c.useEffect(()=>{de&&de.split(`
`).forEach(Ie)},[de]),c.useEffect(()=>{ae.current.onItemIdsChange(he(T))},[T]),c.useEffect(()=>{w&&(w.warnings.forEach(Ie),ae.current.onChange(Qe(he(w.fromKey),he(w.toKey))))},[w]),c.useEffect(()=>{if(te===void 0)return;const{activeElement:S}=document;(!S||S===document.body)&&ie.current.get(te)?.focus()},[te,T]);const Oe={expandedIds:B,hasHeadings:r,headingLvl:i,lockedId:ge,prefix:D,renderTriggerIcon:u,onItemFocusChange:ee,registerTrigger:(S,H)=>{H?ie.current.set(S,H):ie.current.delete(S)},toggle:S=>{if(S===ge)return;const H=ze(B,S,d);j||K(H),a({id:S,isExpanded:H.includes(S),expandedIds:H})}};return e.jsx("div",{...$,className:L(k,o),children:e.jsx(X,{value:Oe,children:y})})};O.onChange=()=>Promise.resolve();O.onItemIdsChange=()=>Promise.resolve();const _=n=>{const{contextCls:o,...t}=n;return e.jsx(O,{...t,contextCls:L("bankai-accordion-card",o)})},ye=n=>{const{contextCls:o,children:t,...s}=n;return e.jsx("div",{...s,className:L("bankai-accordion-header",o),children:t})},tn=n=>{const{contextCls:o,renderIcon:t}=n,{renderTriggerIcon:s,toggle:r}=c.useContext(X),{id:i,isExpanded:l,isLocked:d,registerIcon:p}=c.useContext(J),a="bankai-accordion-icon",x={[`${a}--is-expanded`]:l,[`${a}--is-locked`]:d},u=t??s??ke;c.useLayoutEffect(()=>p(),[p]);const y=()=>{r(i)};return e.jsx("button",{className:L(a,x,o),type:"button","aria-hidden":"true",tabIndex:-1,onClick:y,children:u({contextCls:`${a}__icon`},{isExpanded:l})})},be=n=>{const{contextCls:o,hasHeadings:t=!1,...s}=n;return e.jsx(O,{...s,contextCls:L("bankai-accordion-link",o),hasHeadings:t})},sn=(n,o)=>{const[t,s]=c.useState({wasExpanded:n,isClosing:!1,hasToggled:!1});let{isClosing:r,hasToggled:i}=t;return t.wasExpanded!==n&&(r=!n,i=!0,s({wasExpanded:n,isClosing:r,hasToggled:i})),c.useLayoutEffect(()=>{if(!r)return;const l=o.current,d=en(l),p=()=>s(u=>({...u,isClosing:!1}));if(!d){p();return}const a=u=>{u.target===l&&p()},x=setTimeout(p,d+50);return l.addEventListener("animationend",a),()=>{l.removeEventListener("animationend",a),clearTimeout(x)}},[r,o]),{isHidden:!n&&!r,isClosing:r,hasToggled:i}},C=n=>{const{contextCls:o,children:t,...s}=n,{isExpanded:r,panelDomId:i,triggerDomId:l}=c.useContext(J),d=c.useRef(),{isHidden:p,isClosing:a,hasToggled:x}=sn(r,d),u="bankai-accordion-panel",y={[`${u}--is-expanded`]:r,[`${u}--is-closing`]:a,[`${u}--has-toggled`]:x};return e.jsx("div",{id:i,role:"region","aria-labelledby":l,...s,ref:d,className:L(u,y,o),hidden:p,inert:a||void 0,children:e.jsx("div",{className:`${u}__content`,children:e.jsx("div",{className:`${u}__content-inner`,children:t})})})},we=n=>{const{contextCls:o,renderTriggerIcon:t=De,...s}=n;return e.jsx(O,{...s,contextCls:L("bankai-accordion-tree",o),renderTriggerIcon:t})},f=n=>{const{contextCls:o,expandedLabel:t,onClick:s=f.onClick,renderIcon:r,children:i,...l}=n,{hasHeadings:d,headingLvl:p,renderTriggerIcon:a,registerTrigger:x,toggle:u}=c.useContext(X),{hasStandaloneIcon:y,id:$,isExpanded:k,isLocked:E,panelDomId:D,triggerDomId:v}=c.useContext(J),b="bankai-accordion-trigger",M=t!==void 0,T=k&&M?t:i,j={[`${b}--is-expanded`]:k,[`${b}--is-locked`]:E},K=y?void 0:(r??a??ke)({contextCls:`${b}__icon`},{isExpanded:k}),Z=W=>{u($),s(W)},ee=W=>{x($,W)},w=e.jsxs("button",{...l,ref:ee,type:"button",id:v,className:L(b,j,o),"aria-controls":D,"aria-disabled":E||void 0,"aria-expanded":M?void 0:k,onClick:Z,children:[e.jsx("span",{className:`${b}__text`,children:T}),!!K&&e.jsx("span",{className:`${b}__icon-container`,"aria-hidden":!0,children:K})]});return d?e.jsx("div",{className:`${b}-heading`,role:"heading","aria-level":p,children:w}):w};f.onClick=()=>Promise.resolve();const pe=(n={})=>{const{defaultExpandedIds:o=[],isMultiExpand:t=!1,shouldKeepOneExpanded:s=!1,onChange:r=pe.onChange}=n,[i,l]=c.useState(o),[d,p]=c.useState([]),a=t,x=!s,u=(E,D)=>{l(E),r(D)};return{expandedIds:i,canExpandAll:a,canCollapseAll:x,expandAll:()=>{a&&u(d,{expandedIds:d})},collapseAll:()=>{x&&u([],{expandedIds:[]})},props:{expandedIds:i,isMultiExpand:t,shouldKeepOneExpanded:s,onChange:E=>{u(E.expandedIds,E)},onItemIdsChange:p}}};pe.onChange=()=>Promise.resolve();const A=n=>n.map(([o,t])=>({id:o.toLowerCase().replace(/\s+/g,"-"),title:o,content:t})),Q=A([["Shipping","Orders ship within two business days. You get a tracking link by email as soon as your package leaves the warehouse."],["Returns","Return anything within 30 days for a full refund. Start a return from your order history and print the prepaid label."],["Warranty","Every product is covered for one year against defects. Contact support with your order number to start a claim."]]),P={account:A([["Profile","Your name, photo and bio, shown to people you work with."],["Password","Change your password or sign out of every other device."],["Email","The address we use for sign-in and account notices."]]),billing:A([["Plan","You are on the Team plan, billed yearly."],["Invoices","Download past invoices as PDFs for your records."],["Payment method","The card or bank account charged at renewal."]]),privacy:A([["Data export","Download a copy of everything stored in your account."],["Cookies","Choose which optional cookies this site can use."],["Data sharing","Control what is shared with connected apps."]]),team:A([["Members","Everyone with access to this workspace."],["Roles","What each role can view, edit and manage."],["Invitations","Pending invites and the links that go with them."]]),notifications:A([["Email alerts","Which updates arrive in your inbox."],["Push alerts","Which updates appear on your phone."],["Digest","A weekly summary instead of individual alerts."]]),storage:A([["Usage","How much of your storage is in use, by file type."],["Retention","How long deleted files are kept before removal."],["Backups","When backups run and where they are stored."]]),support:A([["Contact us","Reach support by chat or email, weekdays 9 to 5."],["Status","Current service status and recent incidents."],["Guides","Step-by-step help for common tasks."]]),addresses:A([["Home","12 Elm Street, Springfield"],["Work","400 Market Avenue, Suite 9, Springfield"],["Gift","88 Lake Road, Shelbyville"]]),cards:A([["Visa","Default card for purchases."],["Mastercard","Backup card used if the default fails."],["Gift balance","Store credit applied before any card."]]),integrations:A([["Calendar","Sync due dates to your calendar."],["Chat","Post updates to a chat channel."],["Webhooks","Send events to your own endpoints."]]),developer:A([["API keys","Create and revoke keys for scripts and services."],["Rate limits","How many requests each key can make per minute."],["Changelog","Recent changes to the API."]]),projects:A([["Website redesign","New layout and navigation, due next quarter."],["Mobile app","First release for iOS and Android."],["Data migration","Moving records to the new database."]])},N=`{items.map(({ id, title, content }) => (
        <AccordionItem key={id} id={id}>
            <AccordionTrigger>{title}</AccordionTrigger>
            <AccordionPanel>
                <Paragraph>{content}</Paragraph>
            </AccordionPanel>
        </AccordionItem>
    ))}`,F=n=>`import {
    ${n},
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';`,rn=`import {
    AccordionCard,
    AccordionItem,
    AccordionLink,
    AccordionPanel,
    AccordionTree,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

<AccordionCard headingLvl={4}>
    ${N}
</AccordionCard>

<AccordionTree headingLvl={4}>
    ${N}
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
</AccordionLink>`,an=`import { BankaiPlus, BankaiX } from '@driponfleek/bankai-ui-icons';
${F("AccordionTree")}

// The second argument carries the item's state
const renderPlusIcon = (iconProps, { isExpanded }) =>
    isExpanded ? BankaiX(iconProps) : BankaiPlus(iconProps);

<AccordionTree headingLvl={4} renderTriggerIcon={renderPlusIcon}>
    ${N}
</AccordionTree>`,dn=`${F("AccordionCard")}

<AccordionCard
    headingLvl={4}
    isMultiExpand
    defaultExpandedIds={['members', 'roles']}
>
    ${N}
</AccordionCard>`,cn=`${F("AccordionCard")}

// One at a time, and one always open
<AccordionCard headingLvl={4} shouldKeepOneExpanded>
    ${N}
</AccordionCard>

// Any number open, but never none
<AccordionCard headingLvl={4} isMultiExpand shouldKeepOneExpanded>
    ${N}
</AccordionCard>`,ln=`import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
import {
    AccordionCard,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
    useAccordionState,
} from '@driponfleek/bankai-ui-accordions';
import { Paragraph } from '@driponfleek/bankai-ui-typography';

const accordion = useAccordionState({ isMultiExpand: true });
const handleExpandAll = () => {
    accordion.expandAll();
};
const handleCollapseAll = () => {
    accordion.collapseAll();
};

<ButtonSecondary
    text="Expand all"
    isDisabled={!accordion.canExpandAll}
    onClick={handleExpandAll}
/>
<ButtonSecondary
    text="Collapse all"
    isDisabled={!accordion.canCollapseAll}
    onClick={handleCollapseAll}
/>
<AccordionCard headingLvl={4} {...accordion.props}>
    ${N}
</AccordionCard>`,hn=`import { ButtonSecondary } from '@driponfleek/bankai-ui-buttons';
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
</AccordionCard>`,pn=`${F("AccordionLink")}

<AccordionLink>
    <AccordionItem id="specs">
        <AccordionPanel>
            <Paragraph>{specs}</Paragraph>
        </AccordionPanel>
        <AccordionTrigger expandedLabel="Hide specs">Show specs</AccordionTrigger>
    </AccordionItem>
</AccordionLink>`,un=`${F("Accordion")}

// No styles: style .bankai-accordion-item, -header, -trigger and -panel yourself
<Accordion headingLvl={4} contextCls="my-accordion">
    ${N}
</Accordion>`,gn=()=>{const n=pe({isMultiExpand:!0}),o=()=>{n.expandAll()},t=()=>{n.collapseAll()};return e.jsxs(m,{children:[e.jsx(I,{headingLvl:3,children:"Expand and Collapse All"}),e.jsx(h,{children:"useAccordionState holds the expanded items for you, so buttons anywhere on the page can expand or collapse everything. Expand all needs isMultiExpand, and collapse all is off with shouldKeepOneExpanded; canExpandAll and canCollapseAll say which apply."}),e.jsxs(R,{codeString:ln,shouldCheckA11Y:!0,shouldShowCopy:!0,children:[e.jsxs("div",{className:"bankai-sb-accordions__actions",children:[e.jsx(q,{text:"Expand all",isDisabled:!n.canExpandAll,onClick:o}),e.jsx(q,{text:"Collapse all",isDisabled:!n.canCollapseAll,onClick:t})]}),e.jsx(_,{headingLvl:4,...n.props,children:P.support.map(({id:s,title:r,content:i})=>e.jsxs(g,{id:s,children:[e.jsx(f,{children:r}),e.jsx(C,{children:e.jsx(h,{children:i})})]},s))})]})]})},Ee=()=>Promise.resolve(),mn=()=>e.jsxs(m,{children:[e.jsx(I,{headingLvl:3,children:"Actions in the Header"}),e.jsx(h,{children:"AccordionHeader puts actions beside the trigger. Only the trigger goes inside the heading, so the actions are never nested in the button. The whole row still acts as the trigger: a click anywhere outside the actions toggles the item, and the row shows the focus ring."}),e.jsx(R,{codeString:hn,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsxs("div",{className:"bankai-sb-accordions__stack",children:[e.jsx(_,{headingLvl:4,children:P.addresses.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsxs(ye,{children:[e.jsx(f,{children:o}),e.jsx(q,{text:"Edit","aria-label":`Edit ${o}`,data:{id:n},onClick:Ee})]}),e.jsx(C,{children:e.jsx(h,{children:t})})]},n))}),e.jsx(_,{headingLvl:4,children:P.cards.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsxs(ye,{children:[e.jsx(f,{children:o}),e.jsx(q,{text:"Edit","aria-label":`Edit ${o}`,data:{id:n},onClick:Ee}),e.jsx(tn,{})]}),e.jsx(C,{children:e.jsx(h,{children:t})})]},n))})]})})]}),xn=()=>e.jsxs(m,{children:[e.jsx(I,{headingLvl:3,children:"Keeping One Expanded"}),e.jsx(h,{children:"shouldKeepOneExpanded stops the last expanded item from closing. Its trigger is aria-disabled, so it stays focusable and reads as unavailable, and it gets a --is-locked class you can use to hide its icon. With nothing expanded, the first item opens."}),e.jsx(R,{codeString:cn,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsxs("div",{className:"bankai-sb-accordions__stack",children:[e.jsx(_,{headingLvl:4,shouldKeepOneExpanded:!0,children:P.notifications.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(h,{children:t})})]},n))}),e.jsx(_,{headingLvl:4,isMultiExpand:!0,shouldKeepOneExpanded:!0,children:P.storage.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(h,{children:t})})]},n))})]})})]}),fn=["members","roles"],An=()=>e.jsxs(m,{children:[e.jsx(I,{headingLvl:3,children:"Several Expanded at Once"}),e.jsx(h,{children:"With isMultiExpand, opening an item leaves the others as they are."}),e.jsx(R,{codeString:dn,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsx(_,{headingLvl:4,isMultiExpand:!0,defaultExpandedIds:fn,children:P.team.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(h,{children:t})})]},n))})})]}),Cn=(n,{isExpanded:o})=>o?_e(n):Ne(n),In=()=>e.jsxs(m,{children:[e.jsx(I,{headingLvl:3,children:"Tree with Plus Icons"}),e.jsx(h,{children:"Icons are fully replaceable. renderTriggerIcon gets the item state as its second argument, so the icon can change when the item expands."}),e.jsx(R,{codeString:an,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsx(we,{headingLvl:4,renderTriggerIcon:Cn,children:P.privacy.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(h,{children:t})})]},n))})})]}),yn=()=>e.jsxs(m,{children:[e.jsx(I,{headingLvl:3,children:"Trigger Below the Content"}),e.jsx(h,{children:"Composition decides the order: put AccordionPanel before the trigger and the content opens above it. Focus stays on the trigger."}),e.jsx(R,{codeString:pn,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsx(be,{children:e.jsxs(g,{id:"specs",children:[e.jsx(C,{children:e.jsx(h,{children:Q[2].content})}),e.jsx(f,{expandedLabel:"Hide specs",children:"Show specs"})]})})})]}),En=()=>e.jsxs(m,{children:[e.jsx(I,{headingLvl:3,children:"Unstyled"}),e.jsx(h,{children:"Accordion on its own ships no styles: the behavior, ARIA wiring and hidden/inert handling, with class names to style yourself."}),e.jsx(R,{codeString:un,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsx(O,{headingLvl:4,children:P.integrations.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(h,{children:t})})]},n))})})]}),jn=()=>e.jsxs(m,{children:[e.jsx(I,{headingLvl:3,children:"Variants"}),e.jsx(h,{children:"Each variant is its own component and brings only its own styles. Card shows each item as a card, Tree leads with a turning chevron, and Link looks like a Show more link. AccordionLink leaves out headings, since a lone Show details toggle isn't a section heading."}),e.jsx(R,{codeString:rn,shouldCheckA11Y:!0,shouldShowCopy:!0,children:e.jsxs("div",{className:"bankai-sb-accordions__stack",children:[e.jsx(_,{headingLvl:4,children:P.account.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(h,{children:t})})]},n))}),e.jsx(we,{headingLvl:4,children:P.billing.map(({id:n,title:o,content:t})=>e.jsxs(g,{id:n,children:[e.jsx(f,{children:o}),e.jsx(C,{children:e.jsx(h,{children:t})})]},n))}),e.jsx(be,{children:e.jsxs(g,{id:"details",children:[e.jsx(f,{expandedLabel:"Hide details",children:"Show details"}),e.jsx(C,{children:e.jsx(h,{children:Q[0].content})})]})})]})})]}),kn=()=>e.jsxs(m,{children:[e.jsx(I,{children:"Examples"}),e.jsx(jn,{}),e.jsx(In,{}),e.jsx(An,{}),e.jsx(xn,{}),e.jsx(gn,{}),e.jsx(mn,{}),e.jsx(yn,{}),e.jsx(En,{})]}),vn=()=>e.jsxs(m,{children:[e.jsx(I,{children:G("titles.furtherReading")}),e.jsx(m,{children:e.jsxs(Re,{children:[e.jsx(me,{children:e.jsx(xe,{href:"https://www.w3.org/WAI/ARIA/apg/patterns/accordion/",shouldOpenInNewWindow:!0,children:"WAI-ARIA Authoring Practices: Accordion Pattern"})}),e.jsx(me,{children:e.jsx(xe,{href:"https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/",shouldOpenInNewWindow:!0,children:"WAI-ARIA Authoring Practices: Disclosure Pattern"})})]})})]}),bn=`import {
    AccordionCard,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
} from '@driponfleek/bankai-ui-accordions';`,wn=`<AccordionCard>
    <AccordionItem id="shipping">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionPanel>…</AccordionPanel>
    </AccordionItem>
</AccordionCard>`,Sn=()=>e.jsxs(m,{children:[e.jsx(I,{children:G("titles.implementation")}),e.jsx(m,{children:e.jsx($e,{importCodeStr:bn,usageCodeStr:wn,shouldShowUsageCopy:!1})})]}),Pn=[Q[0].id],Tn=n=>e.jsx(m,{children:e.jsx(Me,{shouldCheckA11Y:!0,children:e.jsx(_,{...n,defaultExpandedIds:Pn,children:Q.map(({id:o,title:t,content:s})=>e.jsxs(g,{id:o,children:[e.jsx(f,{children:t}),e.jsx(C,{children:e.jsx(h,{children:s})})]},o))})})}),On=[{name:"id",type:"string",description:"Unique item ID within the Accordion. Used for expandedIds and the generated DOM IDs."},{name:"children",type:"AccordionHeader | AccordionTrigger | AccordionPanel",description:"A header (or a trigger on its own) and a panel. Put the panel first to render the trigger below the content."},{name:"contextCls",type:"string",description:"Additional class name(s) for the root element."},{name:"...rest",type:"any",description:"Passed to the root element."}],Ln=[{name:"children",type:"node",description:"The AccordionTrigger plus anything to show beside it, such as actions. Only the trigger goes inside the heading, so actions are never nested in the button."},{name:"contextCls",type:"string",description:"Additional class name(s) for the root element."},{name:"...rest",type:"any",description:"Passed to the root element."}],Dn=[{name:"children",type:"node",description:"The trigger label."},{name:"renderIcon",type:"({ contextCls }, { isExpanded }) => node",description:"Icon for this trigger. Overrides the Accordion's renderTriggerIcon. Pass a Bankai icon directly, or return nothing for no icon."},{name:"expandedLabel",type:"node",description:"Label while expanded, such as Hide specs when the label is Show specs. Always set it with AccordionLink. Leaves out aria-expanded so the state is not announced twice."},{name:"contextCls",type:"string",description:"Additional class name(s) for the button."},{name:"onClick",type:"(evt) => void",description:"Called after the trigger toggles its item."},{name:"...rest",type:"any",description:"Passed to the button."}],_n=[{name:"renderIcon",type:"({ contextCls }, { isExpanded }) => node",description:"Icon to show. Overrides the Accordion's renderTriggerIcon."},{name:"contextCls",type:"string",description:"Additional class name(s) for the root element."}],Nn=[{name:"children",type:"node",description:"Panel content. Hidden while collapsed, and inert while the closing animation plays, so it never takes focus while out of view."},{name:"contextCls",type:"string",description:"Additional class name(s) for the root element."},{name:"...rest",type:"any",description:'Passed to the root element, after the defaults, so you can replace role="region" when there are many panels.'}],Rn=[{name:"defaultExpandedIds",type:"string[]",defaultValue:"[]",description:"Initially expanded item IDs."},{name:"isMultiExpand",type:"boolean",defaultValue:"false",description:"Whether several items can be expanded at once. Needed for expandAll."},{name:"shouldKeepOneExpanded",type:"boolean",defaultValue:"false",description:"Whether one item must always stay expanded. collapseAll does nothing while this is on."},{name:"onChange",type:"({ id, isExpanded, expandedIds }) => void",description:"Called when the expanded items change."}],$n=[{name:"props",type:"Object",description:"Spread onto the Accordion. Carries expandedIds, isMultiExpand, shouldKeepOneExpanded, onChange and onItemIdsChange."},{name:"expandedIds",type:"string[]",description:"The expanded item IDs."},{name:"expandAll",type:"() => void",description:"Expands every item. Needs isMultiExpand."},{name:"collapseAll",type:"() => void",description:"Collapses every item. Off with shouldKeepOneExpanded."},{name:"canExpandAll",type:"boolean",description:"Whether expandAll can be used."},{name:"canCollapseAll",type:"boolean",description:"Whether collapseAll can be used."}],Mn=[{title:"AccordionItem",desc:"One item. Its order of header and panel decides whether the trigger sits above or below the content.",rows:On},{title:"AccordionHeader",desc:"Optional row for the trigger and anything beside it. Skip it when the trigger is on its own.",rows:Ln},{title:"AccordionTrigger",desc:"The button that expands and collapses its item, wrapped in a heading unless hasHeadings is off. Accordion wires up aria-expanded, aria-controls and the locked state.",rows:Dn},{title:"AccordionIcon",desc:"Optional. Place it in an AccordionHeader, for example after actions, to move the icon out of the trigger. It toggles the item on click but is hidden from assistive tech and the tab order, since the trigger already does the same.",rows:_n},{title:"AccordionPanel",desc:"The content region, labelled by its trigger.",rows:Nn},{title:"useAccordionState options",desc:"Holds the expanded items so you can expand or collapse them from outside. Spread its props onto the Accordion.",rows:Rn},{title:"useAccordionState returns",rows:$n}],Bn=()=>e.jsxs(m,{children:[e.jsx(I,{children:"Building Blocks"}),e.jsx(h,{children:"Accordion and its variants (AccordionCard, AccordionTree, AccordionLink) take the props in the controls above."}),Mn.map(({title:n,desc:o,rows:t})=>e.jsxs(m,{children:[e.jsx(I,{headingLvl:3,children:n}),!!o&&e.jsx(h,{children:o}),e.jsx(Be,{caption:`${n}`,rows:t})]},n))]}),Hn="0.1.0",Kn={version:Hn},Wn=Ke(G("stories.components.accordions.categoryTitle")),Fn=Kn,Vn=n=>{const{isMultiExpand:o,shouldKeepOneExpanded:t}=n,s=Le("accordions");return e.jsxs(He,{contextCls:s,pkgVer:Fn.version,title:G("stories.components.accordions.accordion.title"),subTitle:Wn,children:[e.jsx(Tn,{...n}),e.jsx(Sn,{}),e.jsx(kn,{}),e.jsx(Bn,{}),e.jsx(vn,{}),!1]})},je="Not editable here: the playground is uncontrolled and starts with the first item expanded.",Un={...We,hasHeadings:!0,headingLvl:2,isMultiExpand:!1,shouldKeepOneExpanded:!1},Yn={...fe({description:`Expanded item IDs for controlled use. Pair with onChange, or use useAccordionState. ${je}`,propName:"expandedIds",shouldDisableControl:!0}),...fe({defaultValue:"[]",description:`Initially expanded item IDs for uncontrolled use. ${je}`,propName:"defaultExpandedIds",shouldDisableControl:!0}),...le({defaultValue:"false",description:"Whether several items can be expanded at once. Off: opening one item closes the open one.",propName:"isMultiExpand"}),...le({defaultValue:"false",description:"Whether one item must always stay expanded. The trigger that can't close is aria-disabled, stays focusable and gets a --is-locked class.",propName:"shouldKeepOneExpanded"}),...le({defaultValue:"true",description:"Whether each trigger is wrapped in a heading. AccordionLink turns this off.",propName:"hasHeadings"}),...Ue({defaultValue:"3",description:"Heading level for the triggers. Only changes the semantics; triggers look the same at every level. Match it to the page's outline.",propName:"headingLvl",controlOps:{min:1,max:6}}),...Ve({defaultValue:"useId()",description:"Prefix for the generated trigger and panel DOM IDs. Only needed if you have to reference those IDs.",propName:"id",shouldDisableControl:!0}),...Fe,...ce({action:"change",description:"Called with { id, isExpanded, expandedIds } when the expanded items change, including corrections such as keeping one expanded.",propName:"onChange"}),...ce({action:"itemIdsChange",description:"Called with the item IDs whenever items are added or removed. useAccordionState uses it for expandAll.",propName:"onItemIdsChange"}),...ce({description:"Default icon for every trigger, called with ({ contextCls }, { isExpanded }). A trigger's own renderIcon takes precedence.",propName:"renderTriggerIcon"})},bo={title:"Components/Accordions",component:O,argTypes:Yn,args:Un},U={name:"Accordion",render:Vn},wo=["Accordion"];U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
    name: 'Accordion',
    render: StoryAccordion,
}`,...U.parameters?.docs?.source}}};export{U as Accordion,wo as __namedExportsOrder,bo as default};
