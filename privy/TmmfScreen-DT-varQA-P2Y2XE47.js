import{a as Uo,b as Fo,c as Bo,d as Wo}from"./chunk-MJJZSMNK.js";import{a as Ti}from"./chunk-E5566N4W.js";import{a as vi}from"./chunk-JDPWOKSI.js";import{a as $o,b as No,c as Ro,d as Yo,e as Go,g as Ko,h as Zo,i as Jo,j as Qo}from"./chunk-3ZZAKQRU.js";import{a as yi}from"./chunk-OPQJYLZX.js";import{a as bi}from"./chunk-42SZCLFY.js";import{a as fi,b as hi,c as gi,d as Tt}from"./chunk-M2ARGZVD.js";import{C as si,E as li,G as ci,N as ui,S as di,T as mi,a as ti,e as Qr,f as It,h as ri,i as Rt,k as en,n as Ot,r as ni,t as oi,v as ii,z as ai}from"./chunk-GHNMH4YS.js";import{a as lr}from"./chunk-OC6Z3QLF.js";import{a as pi}from"./chunk-LQRJ23PD.js";import{J as Ho,O as Vo,P as jo,Q as Xo,R as qo,S as Jr,T as ei,b as y,k as Io,n as Nt,o as Oo,p as Lo,u as Zr,v as Po,w as Mo,z as zo}from"./chunk-CVU2VSDM.js";import"./chunk-L464OZOB.js";import{a as Kr,b as g}from"./chunk-QBUEML6I.js";import"./chunk-E42JYM4P.js";import"./chunk-2EZX5TQM.js";import{$ as wo,H as go,U as yo,V as bo,W as vo,Y as sr,Z as To,Za as ko,mb as Eo,oa as qr,qb as Do,ra as Co,sb as xo,ta as _o,ua as So}from"./chunk-QCFBSIPC.js";import"./chunk-7UYL7WT2.js";import{a as jr,b as Xr}from"./chunk-WSSGS5CQ.js";import"./chunk-DXGHC6L6.js";import"./chunk-CFXMYNGS.js";import{la as Ge,na as Ao}from"./chunk-77AJP43W.js";import"./chunk-QVY6G2G4.js";import"./chunk-O7ANOSJU.js";import"./chunk-SLU2OREQ.js";import"./chunk-3YYZTUM4.js";import"./chunk-SX5XDJ6Q.js";import"./chunk-QLKITT4D.js";import"./chunk-LDF5NJWC.js";import"./chunk-CRYEON5K.js";import"./chunk-ZZD4CG3E.js";import"./chunk-3L345DWY.js";import"./chunk-JPS6TK3E.js";import"./chunk-AYTPH6AG.js";import{e as vt}from"./chunk-KL2DZ7E2.js";var i=vt(Xr(),1),M=vt(jr(),1);var rn=vt(Xr(),1);var q=vt(jr(),1);var tn=(0,q.createContext)(null);tn.displayName="GroupContext";var sl=q.Fragment;function ll(e){var t;let[r,o]=(0,q.useState)(null),[a,s]=Zo(),[c,u]=Xo(),m=(0,q.useMemo)(()=>({switch:r,setSwitch:o}),[r,o]),v={},h=e,b=Zr();return q.default.createElement(u,{name:"Switch.Description",value:c},q.default.createElement(s,{name:"Switch.Label",value:a,props:{htmlFor:(t=m.switch)==null?void 0:t.id,onClick(N){r&&(Ho(N.currentTarget)&&N.preventDefault(),r.click(),r.focus({preventScroll:!0}))}}},q.default.createElement(tn.Provider,{value:m},b({ourProps:v,theirProps:h,slot:{},defaultTag:sl,name:"Switch.Group"}))))}var cl="button";function ul(e,t){var r;let o=(0,zo.useId)(),a=Yo(),s=Lo(),{id:c=a||`headlessui-switch-${o}`,disabled:u=s||!1,checked:m,defaultChecked:v,onChange:h,name:b,value:N,form:Z,autoFocus:E=!1,...O}=e,z=(0,q.useContext)(tn),[ie,ge]=(0,q.useState)(null),Oe=(0,q.useRef)(null),ce=Vo(Oe,t,z===null?null:z.setSwitch,ge),ye=Fo(v),[re,ue]=Uo(m,h,ye??!1),Le=Io(),[Ce,ze]=(0,q.useState)(!1),ne=Nt(()=>{ze(!0),ue?.(!re),Le.nextFrame(()=>{ze(!1)})}),oe=Nt(L=>{if(Go(L.currentTarget))return L.preventDefault();L.preventDefault(),ne()}),De=Nt(L=>{L.key===Jr.Space?(L.preventDefault(),ne()):L.key===Jr.Enter&&Bo(L.currentTarget)}),lt=Nt(L=>L.preventDefault()),ct=Ko(),ve=jo(),{isFocusVisible:At,focusProps:de}=$o({autoFocus:E}),{isHovered:xe,hoverProps:Be}=No({isDisabled:u}),{pressed:ut,pressProps:We}=Ro({disabled:u}),dt=Oo({checked:re,disabled:u,hover:xe,focus:At,active:ut,autofocus:E,changing:Ce}),mt=Po({id:c,ref:ce,role:"switch",type:Qo(e,ie),tabIndex:e.tabIndex===-1?0:(r=e.tabIndex)!=null?r:0,"aria-checked":re,"aria-labelledby":ct,"aria-describedby":ve,disabled:u||void 0,autoFocus:E,onClick:oe,onKeyUp:De,onKeyPress:lt},de,Be,We),Pe=(0,q.useCallback)(()=>{if(ye!==void 0)return ue?.(ye)},[ue,ye]),kt=Zr();return q.default.createElement(q.default.Fragment,null,b!=null&&q.default.createElement(Wo,{disabled:u,data:{[b]:N||"on"},overrides:{type:"checkbox",checked:re},form:Z,onReset:Pe}),kt({ourProps:mt,theirProps:O,slot:dt,defaultTag:cl,name:"Switch"}))}var dl=Mo(ul),ml=ll,pl=Jo,fl=qo,wi=Object.assign(dl,{Group:ml,Label:pl,Description:fl});var Ci=g.div`
  animation: ${bi} 2s linear infinite;
  border-radius: var(--privy-border-radius-sm);
  color: transparent;
`,_i=({checked:e,...t})=>(0,rn.jsx)(gl,{checked:e,$checked:e,...t,children:(0,rn.jsx)(yl,{$checked:e})}),Si="2.75rem",nn="1.125rem",on="0.1875rem",hl=`calc(${Si} - ${nn} - (2 * ${on}))`,gl=g(wi)`
  appearance: none;
  flex-shrink: 0;
  box-sizing: border-box;
  position: relative;
  width: ${Si};
  height: ${"1.5rem"};
  padding: 0;
  border: none;
  border-radius: var(--privy-border-radius-full);
  cursor: pointer;

  /* Doubled specificity to outrank cssNormalize's scoped button reset */
  && {
    background: ${({$checked:e})=>e?"var(--privy-color-accent)":"var(--privy-color-icon-default-disabled)"};
  }
  transition: background 160ms ease;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &:focus-visible {
    outline: 0.125rem solid var(--privy-color-accent);
    outline-offset: 0.125rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,yl=g.span`
  position: absolute;
  top: ${on};
  left: ${on};
  width: ${nn};
  height: ${nn};
  border-radius: var(--privy-border-radius-full);
  /* stylelint-disable-next-line declaration-property-value-disallowed-list -- the knob is white in
     both color schemes so it reads against the accent track */
  background: #fff;
  transform: ${({$checked:e})=>e?`translateX(${hl})`:"translateX(0)"};
  transition: transform 160ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;var S=vt(Xr(),1);var ur=vt(jr(),1),Ee=ko((()=>null)),D=(e,t)=>{let r=Ee.getState();r===null||r.controller.signal.aborted||t!=null&&r.flowId!==t||Ee.setState(e)},U=()=>{let e=Ee.getState();if(e===null)throw Error("No tMMF flow is open");return e};var I="\u2014",bl=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}),Ni=e=>bl.format(e),vl=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),he=e=>vl.format(Number(e)),ot=e=>{let t=Math.round(100*Number(e));return`${t<0?"-":""}${_o(t)}`},Km=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",minimumFractionDigits:0,maximumFractionDigits:2});var Ii=e=>{let t=/^(.*?)([.,]\d{2}\D*)$/.exec(e);return t?[t[1]??e,t[2]??""]:[e,""]},Tl=new Intl.DateTimeFormat("en-US",{month:"2-digit",day:"2-digit",year:"numeric",timeZone:"UTC"}),Ri=e=>{let t=Oi(e);return t?Tl.format(t):e},wl=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",timeZone:"UTC"}),cn=e=>{let t=Oi(e);return t?wl.format(t):e},Zm=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});var Oi=e=>{let t=/^(\d{4})-(\d{2})-(\d{2})(T.*)?$/.exec(e);if(!t)return null;let[,r,o,a]=t,s=new Date(Date.UTC(Number(r),Number(o)-1,Number(a)));return s.getUTCDate()===Number(a)&&s.getUTCMonth()===Number(o)-1?s:null},Cl=new Intl.NumberFormat("en-US",{style:"percent",minimumFractionDigits:2,maximumFractionDigits:2}),mn=e=>{let t=Number(e);return e.trim()!==""&&Number.isFinite(t)?Cl.format(t):e},dr=e=>e?mn(e.value):null,Li=6,pn=({side:e,fundDetails:t})=>{if(e==="sell")return null;let r=t?.minimum_order_usd;return r&&zt.test(r)?r:null},Pi=({amount:e,available:t,asset:r,minimum:o})=>vn(e)?o!==null&&J(e)<J(o)?`The minimum is ${o} ${r}.`:t.status==="ready"&&J(e)>J(t.value)?`You only have ${fn(t.value)} ${r} available.`:void 0:void 0,fn=e=>he(Ge(J(e)/10n**BigInt(16),2)),hn=({amount:e,available:t,minimum:r})=>vn(e)&&(r===null||J(e)>=J(r))&&t.status==="ready"&&J(e)<=J(t.value),gn=({side:e,orderType:t,amount:r,navUsd:o,terms:a})=>{if(!Ui(r))return"0";let s=Mi({orderType:t,navUsd:o,terms:a});if(s===null)return null;let c=J(r.replace(/\.$/,"")),u=10n**BigInt(18),m=a&&zt.test(a.fee_bps)?J(a.fee_bps):0n,v=h=>h-un(h,m);return e==="sell"?Ge(v(c*s/u),18):s===0n?null:Ge(v(c)*u/s,18)},yn=({side:e,orderType:t,amount:r,navUsd:o,terms:a})=>{if(!Ui(r))return"0";if(!a||!zt.test(a.fee_bps))return null;let s=J(a.fee_bps),c=J(r.replace(/\.$/,""));if(e==="buy")return Ge(un(c,s),18);let u=Mi({orderType:t,navUsd:o,terms:a});return u===null?null:Ge(un(c*u/10n**BigInt(18),s),18)},Mi=({orderType:e,navUsd:t,terms:r})=>{let o=r?.rate??null,a=e==="secondary"?o??t:t??o;return a!==null&&zt.test(a)?J(a):null},un=(e,t)=>e*t/(_l*10n**BigInt(18)),bn=({tradeTerms:e,side:t,orderType:r})=>e?.[r][t==="buy"?"deposit":"withdraw"]??null,_l=10000n,Sl=({type:e,amount:t,navUsd:r,fee:o})=>{if(![t,r,o].every((u=>zt.test(u))))return null;let a=J(r);if(a===0n)return null;let s=10n**BigInt(18),c=e==="tmmf_deposit"?(J(t)-J(o))*s/a:J(t)*a/s-J(o);return Ge(c>0n?c:0n,18)},Ui=e=>vn(e.replace(/\.$/,"")),Fi=(e,t)=>{let r=J(e)-J(t);return Ge(r>0n?r:0n,18)},zt=/^\d+(\.\d+)?$/,vn=e=>/^\d+(\.\d+)?$/.test(e)&&J(e)>0n,J=e=>Ao(e,18),Bt=(e,{navUsd:t=null}={})=>{let r=e.nav_usd??t,o=Co(e);return{sent:e.steps?.find((s=>s.type!=="wisdomtree_settlement"))?.status==="confirmed"||o?.status==="pending"||o?.status==="confirmed",settled:o?.status==="confirmed",delivered:e.status==="succeeded",received:e.received?.amount??null,expectedDelivery:r?Sl({type:e.type,amount:e.requested.amount,navUsd:r,fee:e.fee?.amount??"0"}):null}},Mt=class extends Error{constructor(t){super("TMMF_ORDER_FAILED"),this.name="TmmfOrderFailedError",this.order=t}},Al=e=>({step:"trade-amount",side:e,orderType:"primary",amount:""}),Wt=e=>{D({state:Al(e)}),Tn(e)},zi=e=>{let{state:t}=U();t.step==="trade-amount"&&D({state:{...t,orderType:e}})},Tn=async e=>{let{api:t,controller:r,flowId:o}=U();D({trade:{available:{status:"loading"}}},o);let a=()=>{let s=Ee.getState();return s?.flowId===o&&mr(s.state)&&s.state.side===e};try{let s=await t.getAvailable(e,r.signal);a()&&D({trade:{available:{status:"ready",value:s}}},o)}catch(s){a()&&D({trade:{available:{status:"error",error:it(s)}}},o)}},Bi=()=>{let{state:e}=U();e.step==="trade-amount"&&Tn(e.side)},Wi=e=>{let{state:t}=U();t.step==="trade-amount"&&D({state:{...t,amount:e}})},Yi=()=>{let{state:e,trade:t,fundDetails:r}=U();if(e.step!=="trade-amount")return;let o=pn({side:e.side,fundDetails:r});hn({amount:e.amount,available:t.available,minimum:o})&&D({state:{...e,step:"trade-confirm"}})},Hi=async()=>{let e,{state:t,api:r,flowId:o}=U();if(t.step!=="trade-confirm")return;let a={side:t.side,orderType:t.orderType,amount:t.amount};D({state:{...a,step:"trade-submitting"}},o);try{e=await r.placeOrder(a)}catch(s){return void(Ai(o)&&D({state:{...a,step:"trade-error",error:it(s)}},o))}Ai(o)&&(D({placedOrders:{...U().placedOrders,[a.side]:e},state:{...a,step:"trade-pending",order:e}},o),await kl(e,a.orderType))},kl=async(e,t)=>{let{api:r,controller:o,flowId:a}=U();await qr({operation:()=>r.getOrder(e.id,o.signal),until:s=>(Dl(s,a),s.status!=="pending"||t==="primary"&&Bt(s).sent),interval:5e3,attempts:720,signal:o.signal})},Gi=()=>{let{state:e}=U();e.step==="trade-error"&&(D({state:{step:"trade-amount",side:e.side,orderType:e.orderType,amount:e.amount}}),Tn(e.side))},Vi=()=>{let{state:e}=U();if(!mr(e))return;let t=El(e);t&&D({state:t})},El=e=>e.step==="trade-confirm"?{...e,step:"trade-amount"}:null,mr=e=>e.step.startsWith("trade-"),Dl=(e,t)=>{let r=Ee.getState();if(!r||r.flowId!==t)return;let o=xl(e);r.placedOrders[o]?.id===e.id&&D({placedOrders:{...r.placedOrders,[o]:e}},t);let{state:a}=r;if(a.step!=="trade-pending"||a.order.id!==e.id)return;let s={side:a.side,orderType:a.orderType,amount:a.amount};switch(e.status){case"pending":return void D({state:{...s,step:"trade-pending",order:e}},t);case"succeeded":return void D({state:{...s,step:"trade-success",order:e}},t);case"rejected":case"failed":return void D({state:{...s,step:"trade-error",error:new Mt(e)}},t);default:return void e.status}},Ai=e=>{let t=Ee.getState();return t?.flowId===e&&!t.controller.signal.aborted&&t.state.step==="trade-submitting"},xl=e=>e.type==="tmmf_deposit"?"buy":"sell",it=e=>e instanceof Error?e:Error("tMMF request failed"),ji=()=>{D({state:{step:"balance"}}),wn()},wn=async()=>{let{api:e,controller:t,flowId:r}=U();D({balance:{status:"loading"}},r);try{let o=await e.getPosition(t.signal);D({balance:{status:"ready",value:o}},r)}catch(o){D({balance:{status:"error",error:it(o)}},r)}},Xi=()=>{D({state:{step:"balance-dividends"}})},Yt=()=>{D({state:{step:"balance"}})},qi=async e=>{D({state:{step:"order-status",order:e}},U().flowId),await $l(e)},$l=async(e,{fresh:t=!1}={})=>{let{api:r,controller:o,flowId:a}=U();await qr({operation:()=>r.getOrder(e.id,o.signal),until:s=>{let c=Ee.getState();return c?.flowId!==a||c.state.step!=="order-status"||c.state.order.id!==e.id||(D({state:{step:"order-status",order:s}},a),s.status!=="pending")},delay:t?5e3:void 0,interval:5e3,attempts:720,signal:o.signal})},Nl={"data.first_name":{label:"first name",field:"firstName"},"data.last_name":{label:"last name",field:"lastName"},"data.email":{label:"email",field:"email"},"data.phone":{label:"phone number",field:"phoneNumber"},"data.date_of_birth":{label:"date of birth",field:"dateOfBirth"},"data.identifying_information":{label:"SSN",field:"idNumber"},"data.residential_address.street_line_1":{label:"street address",field:"streetLine1"},"data.residential_address.street_line_2":{label:"street address line 2",field:"streetLine2"},"data.residential_address.city":{label:"city",field:"city"},"data.residential_address.subdivision":{label:"state",field:"subdivision"},"data.residential_address.postal_code":{label:"postal code",field:"postalCode"},"data.residential_address.country":{label:"country",field:null},"data.source_of_funds":{label:"source of funds",field:"sourceOfFunds"}},Ki=e=>{let t=Rl(e);if(!t)return null;let r=t.map((o=>Nl[o]));return r.every((o=>o!==void 0))?r:null},Zi=e=>Ki(e)?.map((({label:t})=>t))??null,Ji=e=>{let t=e.length===1?"it":"them";return`WisdomTree could not verify your ${Ol(e)}. Check ${t} and try again.`},Il=({label:e})=>`WisdomTree could not verify your ${e}.`,Rl=e=>{let t=e.data,r=typeof t=="object"&&t!==null?t.rejected_fields:void 0;return Array.isArray(r)&&r.length>0&&r.every((o=>typeof o=="string"))?r:null},Ol=e=>e.length<=2?e.join(" and "):`${e.slice(0,-1).join(", ")}, and ${e.at(-1)}`,Qi=[{value:"Savings",label:"Savings"},{value:"Employment or business income",label:"Employment or business income"},{value:"Inheritance",label:"Inheritance"},{value:"Investment",label:"Investment"}],Ll=({email:e,phone:t}={})=>({firstName:"",lastName:"",dateOfBirth:"",email:e??"",...t?Ml(t):{phoneCountry:"US",phoneNumber:""},streetLine1:"",streetLine2:"",city:"",subdivision:"",postalCode:"",idNumber:"",sourceOfFunds:null}),Ut=e=>{switch(e){case"about-you":return["firstName","lastName","dateOfBirth"];case"contact":return["email","phoneNumber"];case"address":return["streetLine1","streetLine2","city","subdivision","postalCode"];case"identification":return["idNumber"];default:return[]}},Pl=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9-]*\.)+[A-Z]{2,}$/i,Ml=e=>{let{countryCode:t,phone:r}=wo(e);return{phoneCountry:t,phoneNumber:sr(t).input(r.replace(/\D/g,""))}},Ul=(e,t)=>{let r=e.trim();return bo(r.startsWith("+")?r:vo(r,t))},ea=e=>{let t=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(e);if(!t)return null;let[r,o,a]=[Number(t[1]),Number(t[2]),Number(t[3])],s=new Date(a,r-1,o);return s.getFullYear()===a&&s.getMonth()===r-1&&s.getDate()===o&&a>=1900?s:null},ta=e=>{let t=e.replace(/\D/g,"").slice(0,8);return[t.slice(0,2),t.slice(2,4),t.slice(4,8)].filter(Boolean).join("/")},Fl=(e,t,r)=>new Date(e.getFullYear()+t,e.getMonth(),e.getDate())<=r,zl=e=>[String(e.getFullYear()),String(e.getMonth()+1).padStart(2,"0"),String(e.getDate()).padStart(2,"0")].join("-"),Ve=["about-you","contact","address","identification"],ra=()=>{let{state:e}=U();e.step==="sign-up-intro"&&na({step:"sign-up-requirements"})},pr=()=>{let{state:e,kycDraft:t}=U();if(!hr(e))return;let r=Bl(fr(e,t));r&&na(r)},fr=(e,t)=>e.step!=="sign-up-form"||t?e:{step:"sign-up-requirements"},Bl=e=>{switch(e.step){case"sign-up-requirements":return{step:"sign-up-intro"};case"sign-up-form":{let t=Ve[Ve.indexOf(e.page)-1];return t?{...e,page:t,errors:{}}:{step:"sign-up-requirements"}}case"sign-up-source-of-funds":return{step:"sign-up-form",page:Ve[Ve.length-1],errors:{}};default:return null}},hr=e=>e.step.startsWith("sign-up-"),na=e=>D({state:e}),oa=(e={})=>{let{state:t,kycDraft:r}=U();hr(t)&&fr(t,r).step==="sign-up-requirements"&&D({kycDraft:r??Ll(e),state:{step:"sign-up-form",page:"about-you",errors:{}}})},Cn=e=>{let{state:t,kycDraft:r}=U();if(!r)return;let o=t.step==="sign-up-form"?Object.fromEntries(Object.entries(t.errors).filter((([a])=>!(a in e)))):null;D({kycDraft:{...r,...e},...t.step==="sign-up-form"&&o?{state:{...t,errors:o}}:{}})},ia=(e=new Date)=>{let{state:t,kycDraft:r}=U();if(t.step!=="sign-up-form"||!r)return;let o=(({page:s,draft:c,now:u})=>{let m={},v=(h,b)=>{String(c[h]).trim()===""&&(m[h]=b)};for(let h of Ut(s))switch(h){case"firstName":v(h,"Enter your first name.");break;case"lastName":v(h,"Enter your last name.");break;case"dateOfBirth":{let b=ea(c.dateOfBirth);b?Fl(b,18,u)||(m[h]="You must be 18 or older."):m[h]="Enter your date of birth as MM/DD/YYYY.";break}case"email":Pl.test(c.email.trim())||(m[h]="Enter a valid email address.");break;case"phoneNumber":yo(c.phoneNumber,c.phoneCountry)||(m[h]="Enter a valid phone number.");break;case"streetLine1":c.streetLine1.trim().length<4&&(m[h]="Enter your street address.");break;case"city":v(h,"Enter your city.");break;case"subdivision":v(h,"Choose your state or territory.");break;case"postalCode":v(h,"Enter your postal code.");break;case"idNumber":c.idNumber.length!==9&&(m[h]="Enter all 9 digits.")}return m})({page:t.page,draft:r,now:e});if(Object.keys(o).length>0)return void D({state:{...t,errors:o}});let a=Ve[Ve.indexOf(t.page)+1];D({state:a?{...t,page:a,errors:{}}:{step:"sign-up-source-of-funds",error:null}})},aa=e=>{let{state:t}=U();t.step==="sign-up-source-of-funds"&&(Cn({sourceOfFunds:e}),D({state:{...t,error:null}}))},Wl=()=>{let{state:e,kycDraft:t}=U();return e.step==="sign-up-source-of-funds"&&t?t.sourceOfFunds?(r=>{let o=ea(r.dateOfBirth);if(!o||!r.sourceOfFunds)throw Error("The KYC draft is incomplete");let a=r.streetLine2.trim();return{first_name:r.firstName.trim(),last_name:r.lastName.trim(),email:r.email.trim(),phone:Ul(r.phoneNumber,r.phoneCountry),date_of_birth:zl(o),residential_address:{street_line_1:r.streetLine1.trim(),...a?{street_line_2:a}:{},city:r.city.trim(),subdivision:r.subdivision,postal_code:r.postalCode.trim(),country:"USA"},identifying_information:[{type:"ssn",issuing_country:"USA",number:r.idNumber}],source_of_funds:r.sourceOfFunds}})(t):(D({state:{...e,error:"Choose where your money comes from."}}),null):null},Yl=async()=>{let e,{kyc:t,flowId:r,target:o}=U();D({state:{step:"sign-up-loading"}},r);try{e=_n(await t.getStatus({environment:o.environment}))}catch(s){return void ma(r,"sign-up-loading",cr(s))}if(!Ft(r,"sign-up-loading"))return;let a=Sn(e);D(a?{state:a,signUpStatus:An(e)}:{state:cr(Error(`Unknown KYC status: ${String(e.status)}`))},r)},sa=(e=new Date)=>{let t=Wl();t&&ua(t,e)},la=()=>{let{state:e}=U();e.step==="sign-up-error"&&e.retry==="submit"&&D({state:Hl(e.error)})},Hl=e=>{let t=new Map;for(let a of Ki(e)??[])a.field&&t.set(a.field,Il(a));let r=Ve.find((a=>Ut(a).some((s=>t.has(s)))));if(r){let a=Ut(r);return{step:"sign-up-form",page:r,errors:Object.fromEntries([...t].filter((([s])=>a.includes(s))))}}let o=t.get("sourceOfFunds");return o?{step:"sign-up-source-of-funds",error:o}:{step:"sign-up-form",page:Ve[0],errors:{}}},ca=()=>{let{state:e}=U();if(e.step==="sign-up-error"){if(e.retry==="status")return void Yl();ua(e.data)}},ua=async(e,t=new Date)=>{let r,o,{kyc:a,flowId:s,target:c,controller:u}=U();D({state:{step:"sign-up-submitting"}},s);try{r=await ei(a.submit({data:e,environment:c.environment}),9e4,u.signal)}catch(b){return void ma(s,"sign-up-submitting",{step:"sign-up-error",error:it(b),retry:"submit",data:e})}if(!Ft(s,"sign-up-submitting"))return;let m={...U().signUpProgress,documentsSubmittedAt:t};try{o=_n(r)}catch(b){return void D({signUpProgress:m,signUpStatus:"in_review",state:cr(b)},s)}let v=o.status==="not_started"?{...o,status:"pending"}:o,h=Sn(v);D({signUpProgress:m,signUpStatus:An(v)??"in_review",state:h??cr(Error(`Unknown KYC status: ${String(v.status)}`))},s)},da=async e=>{let{kyc:t,flowId:r,target:o}=U();for(let a=0;a<180;a++){let s;if(await Gl(e),e.aborted||!Ft(r,"sign-up-in-review"))return;try{s=_n(await t.getStatus({environment:o.environment}))}catch(u){console.error("[tMMF] Unable to read the KYC status",u);continue}if(e.aborted||!Ft(r,"sign-up-in-review"))return;if(s.status==="pending"||s.status==="not_started")continue;let c=Sn(s);if(c)return void D({state:c,signUpStatus:An(s)},r)}},_n=e=>{if("kyc_statuses"in e){let t=e.kyc_statuses.find((r=>r.provider==="wisdomtree"));if(!t)throw Error("The KYC status response lists no WisdomTree status");return t}if(e.provider!==void 0&&e.provider!=="wisdomtree")throw Error(`The KYC status is ${e.provider}'s, not WisdomTree's`);return e},Sn=({status:e,kyc:t})=>{switch(e){case"not_started":return{step:"sign-up-intro"};case"pending":return{step:"sign-up-in-review"};case"action_required":return{step:"sign-up-action-required"};case"approved":return{step:"sign-up-approved"};case"rejected":case"suspended":return{step:"sign-up-not-approved",reasons:t?.rejection_reasons??[]};default:return null}},An=({status:e})=>{switch(e){case"not_started":default:return null;case"pending":return"in_review";case"action_required":return"action_required";case"approved":return"approved";case"rejected":case"suspended":return"rejected"}},cr=e=>({step:"sign-up-error",error:it(e),retry:"status"}),Ft=(e,t)=>{let r=Ee.getState();return r?.flowId===e&&!r.controller.signal.aborted&&r.state.step===t},ma=(e,t,r)=>{Ft(e,t)&&D({state:r},e)},Gl=e=>new Promise((t=>{if(e.aborted)return t();let r=()=>{clearTimeout(o),t()},o=setTimeout((()=>{e.removeEventListener("abort",r),t()}),1e4);e.addEventListener("abort",r,{once:!0})})),pa="USDC",Ne="3:30 p.m.",fa=`${Ne} ET`,ha=`Orders placed after ${Ne} ET fill the next business day.`,ga=`Waiting for ${Ne} ET`,Vl=e=>{if(e?.order_type==="secondary"){if(e.status==="pending")return"in about a minute";let r=ba(new Date(e.created_at));return r?cn(r):I}let t=e?.expected_settlement_date??(e?.status==="pending"&&e.order_type==="primary"?ya(new Date(e.created_at)):null);return t?`${cn(t)} at ${Ne} ET`:I},jl=e=>{if(!e)return null;let t=e.order_type==="secondary"?ba(new Date(e.created_at)):e.expected_settlement_date??(e.status==="pending"?ya(new Date(e.created_at)):null);return t?cn(t):null},ya=e=>{let t=va(e);if(!t)return null;let r=Date.UTC(Number(t.year),Number(t.month)-1,Number(t.day)),o=()=>[0,6].includes(new Date(r).getUTCDay()),a=60*Number(t.hour)+Number(t.minute);if(o()||a>=Xl)do r+=ql;while(o());return new Date(r).toISOString().slice(0,10)},ba=e=>{let t=va(e);return t?`${t.year}-${t.month}-${t.day}`:null},va=e=>Number.isNaN(e.getTime())?null:Object.fromEntries(Kl.formatToParts(e).map((({type:t,value:r})=>[t,r]))),Xl=930,ql=864e5,Kl=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),Zl=1e4,Jl=e=>{let t=r=>r?.trim()&&Number.isFinite(Number(r))&&Number(r)>=0?mn(r):I;return`${t(e?.gross_expense_ratio)} gross / ${t(e?.expense_ratio)} net`},Ta={title:"7-day yield",body:"The current yield reflects the current earnings of the Fund, while the total return reflects a specific past holding period. The 7-Day Yield is the average income return over the previous seven days, assuming the rate stays the same for one year. It is the Fund\u2019s total income net of expenses, divided by the total number of outstanding shares."},wa=(e,t)=>({title:"NAV per share",body:`${e} seeks to maintain a stable $1.00 net asset value per share, as of ${t?Ri(t):I}. You could lose money by investing in the fund.`}),kn=({side:e,orderType:t,fund:r,fundDetails:o=null,order:a=null})=>{let s=(({fundDetails:u,side:m})=>{let v=u?.trade_terms?.secondary[m==="buy"?"deposit":"withdraw"],h=Number(v?.fee_bps);return v?.fee_bps.trim()&&Number.isFinite(h)&&h>=0?{rate:mn(String(h/Zl)),isFree:h===0}:{rate:`${I}%`,isFree:!1}})({fundDetails:o,side:e}),c={fund:r,isPrimary:t==="primary",fillTime:Vl(a),fillDay:jl(a),expenseRatios:Jl(o),feeRate:s.rate,isInstantFree:s.isFree};switch(e){case"buy":return Ql(c);case"sell":return ac(c);default:throw Error(`Unknown tMMF trade side: ${String(e)}`)}},Ca=e=>e?` on ${e}`:"",_a=({feeRate:e,isInstantFree:t})=>t?"No fee":`${e} fee`,Ql=e=>({icon:ni,sendAsset:pa,receiveAsset:e.fund,collapsibleDisclosures:!1,paidTo:{label:"Paid to WisdomTree",info:{title:"Paid to WisdomTree",body:"WisdomTree, the issuer of the fund, receives the payment for your trade."}},fee:null,amount:ec(e),confirm:tc(e),submitting:{title:"Submitting your purchase",subtitle:"Approve the transaction in your wallet if asked. Keep this window open."},pending:rc(e),success:nc(e),error:{notPlaced:{title:"Your purchase did not go through",subtitle:"Your USDC is still in your wallet. Try again, or contact support if this keeps happening."},failed:{title:"Your purchase did not complete",subtitle:"WisdomTree could not complete it after your USDC left your wallet. Check your wallet balance, and contact support if the USDC does not come back."}},info:oc(e),status:ic(e)}),ec=e=>({title:`Buy ${e.fund}`,subtitle:e.isPrimary?`Pay with USDC from your wallet. Orders fill at ${Ne} ET each business day.`:"Pay with USDC from your wallet. Instant purchases arrive in about a minute.",cta:"Review purchase",instantLabel:"Buy instantly",instantDescription:`${_a(e)} \xB7 Arrives in about a minute`}),tc=({isPrimary:e,feeRate:t,isInstantFree:r})=>({title:"Confirm your purchase",subtitle:"Check the details before you buy.",sendLabel:"You pay",settles:e?fa:"In about 1 minute",disclosure:e?ha:r?"Secondary market purchases have no fee.":`Secondary market purchases include a ${t} fee, taken from the amount you pay.`,cta:"Confirm purchase",showPaidTo:!e}),rc=({fund:e,isPrimary:t,fillTime:r})=>({title:t?"Your purchase is scheduled":"Your purchase is in progress",subtitle:t?`${e} arrives ${r}. You can close this window.`:`${e} usually arrives in about a minute. You can close this window.`,sentTitle:"USDC sent",sentDescription:o=>`${o} USDC left your wallet.`,settleTitle:t?ga:"Trade confirming",settleDescription:t?`WisdomTree fills your order ${r}.`:`Buying ${e} on the secondary market.`,deliveredTitle:`${e} delivered`,deliveredDescription:o=>`${o??I} ${e} to your wallet.`}),nc=({fund:e,fillDay:t})=>({title:"Purchase complete",subtitle:({received:r})=>`You bought ${r??I} ${e}${Ca(t)}. It is now in your wallet.`,sentLabel:"You paid",receivedLabel:"You received",lastRow:"apy"}),oc=({fund:e,isPrimary:t,expenseRatios:r,feeRate:o,isInstantFree:a})=>({send:s=>({title:"What you pay",body:`You pay ${s} USDC. ${t?"There is no transaction fee.":a?"Instant purchases have no fee.":`Instant purchases include a ${o} fee.`} The expense ratio is ${r} and is charged inside the fund, not at purchase.`}),nav:s=>wa(e,s),settles:t?{title:"When your order settles",body:`Orders received by WisdomTree Securities, Inc. before ${Ne} ET fill and settle the same day. Later orders fill the next business day.`}:{title:"When your trade settles",body:"Instant purchases settle on the secondary market in about a minute."},receive:{title:"Estimated amount",body:t?`This is an estimate. Your ${e} amount is set at ${Ne} ET, and delivered to your wallet when the order settles.`:"This is an estimate based on the current secondary market price. The final amount is confirmed when the trade settles, usually in about a minute."},apy:Ta}),ic=({fund:e,isPrimary:t,fillTime:r})=>({title:t?"Purchase scheduled":"Purchase in progress",subtitle:o=>t?`You placed this order ${o}. ${e} arrives ${r}.`:`You placed this order ${o}. ${e} usually arrives in about a minute.`,banner:o=>t?`${o} ${e} arrives ${r}. Tap to check status.`:`${o} ${e} usually arrives in about a minute. Tap to check status.`}),ac=e=>({icon:ti,sendAsset:e.fund,receiveAsset:pa,collapsibleDisclosures:!0,paidTo:{label:"Paid by WisdomTree",info:{title:"Paid by WisdomTree",body:"WisdomTree, the issuer of the fund, buys back your shares and pays you for them."}},amount:sc(e),fee:lc(e),confirm:cc(e),submitting:{title:"Submitting your sale",subtitle:"Approve the transaction in your wallet if asked. Keep this window open."},pending:uc(e),success:dc(e),error:mc(e),info:pc(e),status:fc(e)}),sc=e=>({title:`Sell ${e.fund}`,subtitle:e.isPrimary?`Get USDC back in your wallet. WisdomTree redeems shares at ${Ne} ET each business day.`:"Get USDC back in your wallet. Instant sales arrive in about a minute.",cta:"Review sale",instantLabel:"Sell instantly",instantDescription:`${_a(e)} \xB7 Arrives in about a minute`}),lc=({isPrimary:e,expenseRatios:t,feeRate:r,isInstantFree:o})=>e?{label:"Redemption fee",value:"No fee",positive:!0,info:{title:"Redemption fee",body:`There is no fee to sell. The expense ratio is ${t}.`}}:o?{label:"Sell fee",value:"No fee",positive:!0,info:{title:"Sell fee",body:"Instant sales have no fee."}}:{label:`Sell fee (${r})`,value:null,positive:!1,info:{title:"Sell fee",body:`Instant sales include a ${r} fee.`}},cc=({isPrimary:e,feeRate:t,isInstantFree:r})=>({title:"Confirm your sale",subtitle:"Check the details before you sell.",sendLabel:"You sell",settles:e?fa:"In about 1 minute",disclosure:e?ha:r?"Secondary market sales have no fee.":`Secondary market sales include a ${t} fee, taken from the USDC you receive.`,cta:"Confirm sale",showPaidTo:!e}),uc=({fund:e,isPrimary:t,fillTime:r})=>({title:t?"Your sale is scheduled":"Your sale is in progress",subtitle:t?`USDC arrives ${r}. You can close this window.`:"USDC usually arrives in about a minute. You can close this window.",sentTitle:`${e} sent`,sentDescription:o=>`${o} ${e} left your wallet.`,settleTitle:t?ga:"Trade confirming",settleDescription:t?`WisdomTree redeems your ${e} ${r}.`:`Selling ${e} on the secondary market.`,deliveredTitle:"USDC delivered",deliveredDescription:o=>`${o??I} USDC to your wallet.`}),dc=({fund:e,fillDay:t})=>({title:"Sale complete",subtitle:({sent:r})=>`You sold ${r} ${e}${Ca(t)}. Your USDC is now in your wallet.`,sentLabel:"You sold",receivedLabel:"You received",lastRow:"remaining-balance"}),mc=({fund:e})=>({notPlaced:{title:"Your sale did not go through",subtitle:`Your ${e} is still in your wallet. Try again, or contact support if this keeps happening.`},failed:{title:"Your sale did not complete",subtitle:`WisdomTree could not complete it after your ${e} left your wallet. Check your wallet balance, and contact support if the ${e} does not come back.`}}),pc=({fund:e,isPrimary:t})=>({send:null,nav:r=>wa(e,r),settles:t?{title:"When your sale settles",body:`Sell orders received by WisdomTree Securities, Inc. before ${Ne} ET are redeemed and settle the same day. Later orders are redeemed the next business day.`}:{title:"When your trade settles",body:"Instant sales settle on the secondary market in about a minute."},receive:{title:"Estimated amount",body:t?`This is an estimate. You receive USDC at ${Ne} ET. ${e} redemptions settle the same day.`:"This is an estimate based on the current secondary market price. Your USDC arrives when the trade settles, usually in about a minute."},apy:Ta}),fc=({isPrimary:e,fillTime:t})=>({title:e?"Sale scheduled":"Sale in progress",subtitle:r=>e?`You placed this order ${r}. USDC arrives ${t}.`:`You placed this order ${r}. USDC usually arrives in about a minute.`,banner:r=>e?`${r} USDC arrives ${t}. Tap to check status.`:`${r} USDC usually arrives in about a minute. Tap to check status.`}),Sa=e=>e?Ri(e):I,En=(e,t)=>`${e?ot(e):I} NAV per share as of ${Sa(t)}`,gr=e=>`${dr(e)??I} as of ${Sa(e?.date??null)}`,yr=e=>{if(!e)return I;let t=e.replaceAll("_"," ");return t.charAt(0).toUpperCase()+t.slice(1)},Dn=(e,t)=>kn({side:e.type==="tmmf_deposit"?"buy":"sell",orderType:e.order_type,fund:t,order:e}),Aa=(e,t,r=null)=>{let o=e.reduce(((m,v)=>m&&Date.parse(m.created_at)>=Date.parse(v.created_at)?m:v),null);if(!o)return null;let a=Dn(o,t),{received:s,expectedDelivery:c}=Bt(o,{navUsd:r}),u=s??c;return{title:a.status.title,description:a.status.banner(u?he(u):I),order:o}},br=()=>(0,S.jsx)(lr,{size:"9.75rem"}),ka=({title:e,description:t,tone:r="info",onClick:o})=>{let a=(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(gc,{children:e}),(0,S.jsx)(yc,{children:t})]});return(0,S.jsx)(hc,o?{as:"button",type:"button",$tone:r,onClick:o,children:a}:{$tone:r,children:a})},an={info:{background:"--privy-color-info-bg",hover:"--privy-color-info-bg-hover",border:"--privy-color-border-focus"},success:{background:"--privy-color-success-bg",hover:"--privy-color-success-bg",border:"--privy-color-border-success"},warning:{background:"--privy-color-warn-bg",hover:"--privy-color-warn-bg",border:"--privy-color-border-warning"},error:{background:"--privy-color-error-bg",hover:"--privy-color-error-bg-hover",border:"--privy-color-border-error"}},hc=g.div`
  && {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 1rem;
    border: 1px solid ${({$tone:e})=>y(an[e].border)};
    border-radius: 0.25rem;
    background: ${({$tone:e})=>y(an[e].background)};
    color: ${y("--privy-color-foreground")};
    font: inherit;
    text-align: left;
  }

  &&:is(button) {
    cursor: pointer;
  }

  &&:is(button):hover {
    background: ${({$tone:e})=>y(an[e].hover)};
  }

  &&:is(button):focus-visible {
    box-shadow: ${y("--privy-shadow-focus-ring")};
  }
`,gc=g.span`
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
`,yc=g.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
`,at=g.dl`
  && {
    display: flex;
    flex-direction: column;
    width: 100%;
    margin: 0;
    border: 1px solid ${y("--privy-color-border-default")};
    border-radius: ${y("--privy-border-radius-md")};
    background: ${y("--privy-color-background")};
    overflow: hidden;
  }
`,ee=({label:e,value:t,tone:r="default",onInfo:o,infoLabel:a})=>(0,S.jsxs)(bc,{children:[(0,S.jsxs)(vc,{children:[e,o?(0,S.jsx)(wc,{type:"button","aria-label":a??(typeof e=="string"?`About ${e}`:"More information"),onClick:o,children:(0,S.jsx)(Rt,{size:16,strokeWidth:1.5,absoluteStrokeWidth:!0,"aria-hidden":"true"})}):null]}),(0,S.jsx)(Tc,{$tone:r,children:t})]}),bc=g.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: 3.5rem;
  padding: 0 1rem;

  /* The divider is inset by the row padding, so it is drawn instead of using a border. */
  &::after {
    content: '';
    position: absolute;
    right: 1rem;
    bottom: 0;
    left: 1rem;
    border-bottom: 1px solid ${y("--privy-color-border-default")};
  }

  &:last-child::after {
    display: none;
  }
`,vc=g.dt`
  && {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    margin: 0;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${y("--privy-color-foreground-2")};
    text-align: left;
  }
`,Tc=g.dd`
  && {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.375rem;
    color: ${({$tone:e})=>y(e==="positive"?"--privy-color-icon-success":"--privy-color-foreground")};
    text-align: right;
  }
`,wc=g.button`
  && {
    display: flex;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${y("--privy-border-radius-full")};
    background: none;
    color: ${y("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:hover {
    color: ${y("--privy-color-icon-muted-hover")};
  }

  &&:focus-visible {
    box-shadow: ${y("--privy-shadow-focus-ring")};
  }
`,sn="https://www.wisdomtreeconnect.com/digital-funds/money-market/wtgxx",ki="https://www.wisdomtreeconnect.com/prospectus-regulatory-reports",Lt={prospectus:{label:"Prospectus (WTGXX)",url:ki},lossNoticeProspectus:{label:"WisdomTree prospectus",url:ki},fundDetails:{label:"Fund details and performance (WTGXX)",url:sn},definitions:{label:"Definitions",url:sn},riskInformation:{label:"Risk information",url:sn},brokerCheck:{label:"BrokerCheck: WisdomTree Securities, Inc.",url:"https://brokercheck.finra.org/firm/summary/317624"},generalDisclosures:{label:"WisdomTree general disclosures",url:null}},dn="Yield, NAV and price information is provided by our integration partners, and may be lower or higher than quoted and may also be out of date.",Ea="Performance data shown represents past performance and is no guarantee of future results. Please see the individual performance disclaimers for each product.",Da="You could lose money by investing in WTGXX, including possible loss of principal. A money market fund seeks to preserve the value of your investment at $1.00 per share but cannot guarantee it will do so; other funds have a net asset value (NAV) that floats and will rise and fall with market conditions. An investment in a Fund is not a bank account and is not insured or guaranteed by the Federal Deposit Insurance Corporation or any other government agency. A Fund\u2019s adviser is not required to reimburse the Fund for losses, and you should not expect that the adviser will provide financial support to a Fund at any time, including during periods of market stress.",xa="WisdomTree Digital Funds are distributed by WisdomTree Securities, Inc., Member FINRA. WisdomTree is not affiliated with any other named entities.",Cc=["fundDetails","definitions","riskInformation","brokerCheck"],vr=({confirmButtonLabel:e,collapsible:t=!1})=>(0,S.jsxs)(_c,{children:[(0,S.jsx)(Ei,{title:"Important information",collapsible:t,preview:dn,footer:(0,S.jsx)(Pt,{link:Lt.prospectus,$size:"md"}),children:(0,S.jsxs)(Ec,{children:[(0,S.jsx)(ke,{children:dn}),(0,S.jsx)(ke,{children:Ea}),(0,S.jsx)(ke,{$weight:600,children:(0,S.jsx)(Pt,{link:Lt.lossNoticeProspectus,$size:"inherit"})}),(0,S.jsx)(ke,{$weight:700,children:Da}),(0,S.jsx)(ke,{children:xa})]})}),(0,S.jsx)(Ei,{title:"Additional disclosures",collapsible:t,children:(0,S.jsx)(Nc,{children:Cc.map((r=>(0,S.jsx)("li",{children:(0,S.jsx)(Pt,{link:Lt[r],$size:"sm"})},r)))})}),(0,S.jsx)(ke,{$weight:600,$tone:"default",children:"NOT FDIC INSURED | NO BANK GUARANTEE | MAY LOSE VALUE"}),e?(0,S.jsxs)(ke,{children:["By tapping the \u201C",e,"\u201D button below, I acknowledge that I have carefully reviewed the terms and agree to each of the agreements listed above in connection with my Fund transactions."]}):null]}),Tr=({variant:e="card"})=>(0,S.jsxs)(Ic,{$variant:e,children:[(0,S.jsx)(ke,{children:dn}),(0,S.jsx)(ke,{children:Ea}),(0,S.jsx)($i,{$size:"md",children:"Important information"}),(0,S.jsx)($i,{$size:"sm",children:(0,S.jsx)(Pt,{link:Lt.lossNoticeProspectus,$size:"inherit"})}),(0,S.jsx)(ke,{$weight:700,children:Da}),(0,S.jsx)(ke,{children:xa}),(0,S.jsx)(Pt,{link:Lt.generalDisclosures,$size:"md"})]}),Ei=({title:e,collapsible:t,preview:r,footer:o,children:a})=>{let[s,c]=(0,ur.useState)(!0),u=(0,ur.useId)(),m=!t||s,v=()=>c((h=>!h));return(0,S.jsxs)(Sc,{children:[t?(0,S.jsxs)(kc,{type:"button","aria-expanded":s,"aria-controls":u,onClick:v,children:[(0,S.jsx)(Di,{children:e}),(0,S.jsx)(s?ri:It,{size:16,strokeWidth:2,absoluteStrokeWidth:!0,"aria-hidden":"true"})]}):(0,S.jsx)(Di,{children:e}),(0,S.jsx)(Ac,{id:u,children:m?a:r?(0,S.jsxs)(Dc,{children:[(0,S.jsx)(xc,{children:r}),(0,S.jsx)($c,{type:"button",tabIndex:-1,"aria-hidden":"true",onClick:v,children:"read more"})]}):null}),o]})},ln={sm:{fontSize:"0.75rem",fontWeight:400,lineHeight:"1.125rem"},md:{fontSize:"0.875rem",fontWeight:500,lineHeight:"1.375rem"},inherit:{fontSize:"inherit",fontWeight:"inherit",lineHeight:"inherit"}},Pt=({link:e,$size:t})=>e.url?(0,S.jsx)(xi,{$size:t,href:e.url,target:"_blank",rel:"noopener noreferrer",children:e.label}):(0,S.jsx)(xi,{as:"span",$size:t,children:e.label}),_c=g.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  text-align: left;
`,Sc=g.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  width: 100%;
`,Ac=g.div`
  width: 100%;
  min-width: 0;
`,Di=g.span`
  flex: 1;
  min-width: 0;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.375rem;
  color: ${y("--privy-color-foreground")};
  text-align: left;
`,kc=g.button`
  && {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${y("--privy-border-radius-xs")};
    background: none;
    color: ${y("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:focus-visible {
    box-shadow: ${y("--privy-shadow-focus-ring")};
  }
`,Ec=g.div`
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
`,ke=g.p`
  && {
    margin: 0;
    font-size: 0.75rem;
    font-weight: ${({$weight:e=400})=>e};
    line-height: 1.125rem;
    color: ${({$tone:e="muted"})=>y(e==="default"?"--privy-color-foreground":"--privy-color-foreground-2")};
    text-align: left;
  }
`,Dc=g.div`
  display: flex;
  align-items: center;
  gap: 0.125rem;
  width: 100%;
`,xc=g.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 0.75rem;
  line-height: 1.125rem;
  color: ${y("--privy-color-foreground-2")};
  white-space: nowrap;
  text-overflow: ellipsis;
`,$c=g.button`
  && {
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.125rem;
    color: ${y("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,Nc=g.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
`,xi=g.a`
  && {
    font-size: ${({$size:e})=>ln[e].fontSize};
    font-weight: ${({$size:e})=>ln[e].fontWeight};
    line-height: ${({$size:e})=>ln[e].lineHeight};
    color: ${y("--privy-color-foreground-interactive")};
    text-align: left;
    text-decoration: none;
  }

  &&[href]:hover {
    text-decoration: underline;
  }
`,Ic=g.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  box-sizing: border-box;
  width: 100%;
  padding: ${({$variant:e})=>e==="card"?"1rem":"0"};
  border-radius: ${y("--privy-border-radius-md")};
  background: ${({$variant:e})=>e==="card"?y("--privy-color-background-hover"):"none"};
  text-align: left;
`,$i=g.p`
  && {
    margin: 0;
    font-size: ${({$size:e})=>e==="md"?"0.8125rem":"0.75rem"};
    font-weight: 600;
    line-height: 1.25rem;
    color: ${y("--privy-color-foreground")};
  }
`,wr=()=>{window.location.assign("mailto:connectsupport@wisdomtree.com")};function Rc(e,t){this.v=e,this.k=t}function $a(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,o=Array(t);r<t;r++)o[r]=e[r];return o}function Oc(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(Array.isArray(e)&&(r==null||r===(typeof Symbol<"u"&&[][Symbol.iterator])||r===[]["@@iterator"]))return e;if(r!=null){var o,a,s,c,u=[],m=!0,v=!1;try{if(s=(r=r.call(e)).next,t===0){if(Object(r)!==r)return;m=!1}else for(;!(m=(o=s.call(r)).done)&&(u.push(o.value),u.length!==t);m=!0);}catch(h){v=!0,a=h}finally{try{if(!m&&(c=r.return)!=null&&(c=c.call(r),Object(c)!==c))return}finally{if(v)throw a}}return u}}function Lc(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Pc(e,t){return Oc(e,t)||Mc(e,t)||Lc()}function Mc(e,t){if(e){if(typeof e=="string")return $a(e,t);var r={}.toString.call(e).slice(8,-1);return r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set"?Array.from(e):r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?$a(e,t):void 0}}function Cr(e){var t,r;function o(s,c){try{var u=e[s](c),m=u.value,v=m instanceof Rc;Promise.resolve(v?m.v:m).then(function(h){if(v){var b=s==="return"&&m.k?s:"next";if(!m.k||h.done)return o(b,h);h=e[b](h).value}a(!!u.done,h)},function(h){o("throw",h)})}catch(h){a(2,h)}}function a(s,c){s===2?t.reject(c):t.resolve({value:c,done:s}),(t=t.next)?o(t.key,t.arg):r=null}this._invoke=function(s,c){return new Promise(function(u,m){var v={key:s,arg:c,resolve:u,reject:m,next:null};r?r=r.next=v:(t=r=v,o(s,c))})},typeof e.return!="function"&&(this.return=void 0)}Cr.prototype[typeof Symbol=="function"&&Symbol.asyncIterator||"@@asyncIterator"]=function(){return this},Cr.prototype.next=function(e){return this._invoke("next",e)},Cr.prototype.throw=function(e){return this._invoke("throw",e)},Cr.prototype.return=function(e){return this._invoke("return",e)};var Uc=Object.entries,Fc=Object.keys,zc=Object.setPrototypeOf,Va=Object.getPrototypeOf,ja=Object.getOwnPropertyDescriptor,ae=Object.freeze,K=Object.seal,st=Object.create,Xa=Reflect.apply,Bc=Reflect.construct,R={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},te=W(Array.prototype.forEach),Wc=W(Array.prototype.lastIndexOf),Na=W(Array.prototype.pop),Xe=W(Array.prototype.push),Gt=W(Array.prototype.slice),Yc=W(Array.prototype.splice),_t=Array.isArray,Ar=Ln(Set),kr=W(Set.prototype.add),Ct=W(Set.prototype.has),Hc=W(Set.prototype.delete),Gc=Ln(Map),Ia=W(Map.prototype.get),Ra=W(Map.prototype.set),we=W(String.prototype.toLowerCase),xn=W(String.prototype.toString),Vc=W(String.prototype.match),wt=W(String.prototype.replace),me=W(String.prototype.indexOf),jc=W(String.prototype.trim),Xc=W(Number.prototype.toString),qc=W(Boolean.prototype.toString),Oa=typeof BigInt>"u"?null:W(BigInt.prototype.toString),La=typeof Symbol>"u"?null:W(Symbol.prototype.toString),le=W(Object.prototype.hasOwnProperty),Ht=W(Object.prototype.toString),Kc=RegExp.prototype.test,V=function(t,r){return t instanceof RegExp&&(t.lastIndex=0),Xa(Kc,t,[r])},Ie=Ln(TypeError);function W(e){return function(t){for(var r=arguments.length,o=new Array(r>1?r-1:0),a=1;a<r;a++)o[a-1]=arguments[a];return Xa(e,t,o)}}function Ln(e){return function(){for(var t=arguments.length,r=new Array(t),o=0;o<t;o++)r[o]=arguments[o];return Bc(e,r)}}function $(e,t){let r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:we;if(zc(e,null),!_t(t))return e;let o=t.length;for(;o--;){let a=t[o];e[typeof a=="string"?r(a):a]=!0}return e}function Zc(e){let t=[];for(let r=0;r<e.length;r++)t[r]=le(e,r)?e[r]:null;return t}function Er(e){let t=st(null);for(let o of Uc(e)){var r=Pc(o,2);let a=r[0],s=r[1];_t(s)?t[a]=Zc(s):s&&typeof s=="object"&&s.constructor===Object?t[a]=Er(s):t[a]=s}return t}function Vt(e){let t=st(null),r=Fc(e),o=r.length;for(;o--;)t[r[o]]=e[r[o]];return t}function Jc(e){switch(typeof e){case"string":return e;case"number":return Xc(e);case"boolean":return qc(e);case"bigint":return Oa?Oa(e):"0";case"symbol":return La?La(e):"Symbol()";case"undefined":return Ht(e);case"function":case"object":{if(e===null)return Ht(e);let t=e,r=pe(t,"toString");if(typeof r=="function"){let o=r(t);return typeof o=="string"?o:Ht(o)}return Ht(e)}default:return Ht(e)}}function pe(e,t){for(;e!==null;){let o=ja(e,t);if(o){if(o.get)return W(o.get);if(typeof o.value=="function")return W(o.value)}e=Va(e)}function r(){return null}return r}function Qc(e,t){for(;e!==null;){let r=ja(e,t);if(r)return r.get?W(r.get):null;e=Va(e)}return null}function eu(e){if(!e)return!1;try{return V(e,""),!0}catch{return!1}}var Pa=ae(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),$n=ae(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Nn=ae(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),tu=ae(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),In=ae(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),ru=ae(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","none"]),Ma=ae(["#text"]),Ua=ae(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Rn=ae(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Fa=ae(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),_r=ae(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),nu=K(/{{[\w\W]*|^[\w\W]*}}/g),ou=K(/<%[\w\W]*|^[\w\W]*%>/g),iu=K(/\${[\w\W]*/g),za=K(/{{|}}|\${|<%|%>/),au=K(/[{}%$<]+$/g),su=K(/[^\t\n\f\r ]/),Ba=K(/\u0000/g),lu=K(/^data-[\-\w.\u00B7-\uFFFF]+$/),cu=K(/^aria-[\-\w]+$/),Wa=K(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),uu=K(/^(?:\w+script|data):/i),du=K(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),mu=K(/^html$/i),pu=K(/^[a-z][.\w]*(-[.\w]+)+$/i),Sr=K(/<[/\w!]/g),fu=K(/<[/\w]/g),hu=K(/<[/\w]|^-?>|--!?>|<!-$/g),gu=K(/<\/no(script|embed|frames)/i),Ya=K(/\/>/i),yu=K(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),bu=K(/^[\r\n\t ]+/),Ha=K(/[{}$%<]/);function vu(e){let t=e.getAttributes,r=e.getAttributeNode,o=e.getChildNodes,a=e.getLastChild,s=e.getPreviousSibling,c=e.getParentNode,u=e.getShadowRoot,m=e.removeChild,v=e.MutationObserver,h=e.readNodeType,b=e.readNodeName,N=e.isDocumentFragment,Z=e.stripAttributeNode,E=e.isPatchLinkageAttribute,O=e.transformCase,z=e.isAllowedAttribute,ie=e.isSafeForXml,ge=e.getRemoved,Oe=e.createNodeIterator,ce=e.sanitizeNode,ye=e.runShadowNodeHooks,re=null,ue=null,Le=function(){return{visitedNodes:re,returnCounts:ue}},Ce=function(){re=Ar(),ue=Gc()},ze=function(C){re=C.visitedNodes,ue=C.returnCounts},ne=function(C,w){let P=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,x=[C];for(;x.length>0;){let Q=x.pop();if(w(Q)===!1)continue;if(P&&h(Q)===R.element){let pt=u(Q);N(pt)&&x.push(pt)}let H=a(Q);for(;H;)x.push(H),H=s(H)}},oe=function(C,w){let P=t(C);if(P)for(let x=P.length-1;x>=0;--x){let Q=P[x],H=Q&&Q.name;typeof H=="string"&&!(w&&z(H))&&Z(C,Q,H)}},De=function(C){ne(C,w=>{h(w)===R.element&&oe(w,!0)})},lt=function(C){let w=o(C);w&&te(Gt(w),P=>{try{m(C,P)}catch{}})},ct=function(C){if(ne(C,w=>{h(w)===R.element&&oe(w,!0)},!0),lt(C),h(C)===R.element){oe(C,!1);let w=u(C);N(w)&&lt(w)}},ve=function(C){let w=[];return ne(C,P=>{w.push(P)},!0),w},At=function(C){let w=null;return v&&te(C,P=>{h(P)===R.element&&O(b(P))==="selectedcontent"&&(w=w||new v(()=>{}),w.observe(P,{childList:!0}))}),w},de=function(C){te(C.takeRecords(),w=>{te(w.addedNodes,De),te(w.removedNodes,De)}),C.disconnect()},xe=function(C,w){let P=Ar();te(ve(C),x=>{h(x)===R.element&&kr(P,x)}),te(w,x=>{h(x)===R.element&&!Ct(P,x)&&oe(x,!0)})},Be=function(C,w){let P=!1;return te(ge(),x=>{if(le(x,"element")){let Q=x.element;P=P||Q===C,De(Q)}}),xe(C,w),P},ut=function(C,w){ct(C),Be(C,w)},We=8,dt="the tree kept changing during in-place sanitization; refusing to return it",mt=function(C){if(!re)return;kr(re,C);let w=Ia(ue,C);if(w!==void 0){if(w>=We)throw Ie(dt);Ra(ue,C,w+1)}},Pe=function(C){re&&(Hc(re,C),Ia(ue,C)===void 0&&Ra(ue,C,0))},kt=function(C,w,P,x){let Q=Oe(C),H;for(;H=Q.nextNode();)!Ct(x,H)||Ct(re,H)||(w&&ye(H),ce(H,P))};return{saveTracking:Le,startTracking:Ce,restoreTracking:ze,markVisited:mt,unmarkVisited:Pe,neutralizeSubtree:De,neutralizePatchLinkage:function(C){ie()&&ne(C,w=>{let P=h(w);if(P===R.processingInstruction||P===R.comment&&V(fu,w.data)){let x=w===C?null:c(w);return x&&(Xe(ge(),{element:w}),m(x,w)),!1}if(P===R.element){let x=w,Q=r(x,"patchsrc");Q&&Z(x,Q,"patchsrc");let H=r(x,"for");H&&E("for",O(b(w)))&&Z(x,H,"for")}return!0})},collectLiveNodes:ve,observeMirrorTargets:At,neutralizeMirrorCopies:de,sanitizeUnvisitedNodes:function(C,w){let P=re,x=null,Q=()=>(x||(x=Ar(),te(w,H=>{kr(x,H)})),x);for(let H=0;;H++){let pt=ve(C),Xt=[C],Y=!1;if(te(pt,Ye=>{h(Ye)===R.documentFragment?Xe(Xt,Ye):!Y&&!Ct(P,Ye)&&(Y=Ct(Q(),Ye))}),!Y)return;if(H>=We)throw Ie(dt);te(Xt,(Ye,$r)=>{kt(Ye,$r>0,C,Q())})}},neutralizeDiscarded:Be,failClosed:ut}}var Tu=ae($({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),wu=ae($({},["textarea","title"])),Cu=ae($({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),_u=function(){return typeof window>"u"?null:window},Su=function(t,r){if(typeof t!="object"||typeof t.createPolicy!="function")return null;let o=null,a="data-tt-policy-suffix";r&&r.hasAttribute(a)&&(o=r.getAttribute(a));let s="dompurify"+(o?"#"+o:"");try{return t.createPolicy(s,{createHTML(c){return c},createScriptURL(c){return c}})}catch{return console.warn("TrustedTypes policy "+s+" could not be created."),null}},Ga=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},je=function(t,r,o,a){let s=le(a,"base")?a.base:null;return le(t,r)&&_t(t[r])?$(s?Vt(s):{},t[r],a.transform):o},On=function(t,r,o){let a=le(t,r)?t[r]:void 0;return a&&typeof a=="object"?Er(a):o};function qa(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:_u(),t=f=>qa(f);if(t.version="3.5.3",t.removed=[],!e||!e.document||e.document.nodeType!==R.document||!e.Element)return t.isSupported=!1,t;let r=e.document,o=r,a=e.HTMLTemplateElement,s=e.Node,c=e.Element,u=e.NodeFilter,m=e.DOMParser,v=e.MutationObserver,h=e.trustedTypes,b=c.prototype,N=pe(b,"removeChild"),Z=pe(b,"removeAttributeNode"),E=pe(b,"getAttributeNode"),O=pe(b,"nextSibling"),z=pe(b,"closest"),ie=pe(b,"childNodes"),ge=pe(b,"lastChild"),Oe=pe(b,"previousSibling"),ce=pe(b,"parentNode"),ye=pe(b,"shadowRoot"),re=pe(b,"attributes"),ue=pe(b,"localName"),Le=s&&s.prototype?pe(s.prototype,"nodeType"):null,Ce=s&&s.prototype?pe(s.prototype,"nodeName"):null,ze=s&&s.prototype?pe(s.prototype,"ownerDocument"):null,ne=function(n){return Le?Le(n):n.nodeType},oe=function(n){return Ce?Ce(n):n.nodeName},De=o.currentScript,lt=De&&Ce&&we(Ce(De))==="script"?De:null,ct=Qc(b,"namespaceURI"),ve=function(n){return ct?ct(n):n.namespaceURI},At=function(n){return ne(n)===R.element?re(n):null};if(typeof a=="function"){let f=r.createElement("template");f.content&&f.content.ownerDocument&&(r=f.content.ownerDocument)}let de,xe="",Be,ut=!1,We=0,dt=function(){if(We>0)throw Ie('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},mt=function(n,l){dt(),We++;try{return de[n](l)}finally{We--}},Pe=function(n){return mt("createHTML",n)},kt=function(n){return mt("createScriptURL",n)},L=function(n){return de&&Pr?Pe(n):n},C=function(){return ut||(Be=Su(h,lt),ut=!0),Be},w=r,P=w.implementation,x=w.createNodeIterator,Q=w.createDocumentFragment,H=w.getElementsByTagName,pt=o.importNode,Xt=o.createElementNS,Y=Ga();t.isSupported=!!P&&typeof P.createDocument=="function";let Ye=nu,$r=ou,ws=iu,Cs=lu,_s=cu,Ss=uu,As=du,ks=pu,Yn=Wa,B=null,Nr=$({},[...Pa,...$n,...Nn,...In,...Ma]),G=null,Ir=$({},[...Ua,...Rn,...Fa,..._r]),Se=null,Ke=null,Hn=null,Me=null,qt=null,Gn=!0,Rr=!0,Vn=!1,Or=!0,Ae=!1,Ze=!0,Je=!1,Kt=!1,Zt=null,Jt=null,Lr=!1,ft=!1,Qt=!1,Pr=!1,jn=!0,Xn=!1,qn="user-content-",Mr=!0,Ur=!1,Qe=null,ht=!1,et=null,Kn=$({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]),Zn=null,Jn=$({},["audio","video","img","source","image","track"]),Qn=null,eo=$({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),er="http://www.w3.org/1998/Math/MathML",tr="http://www.w3.org/2000/svg",_e="http://www.w3.org/1999/xhtml",gt=_e,to=null,ro=$({},[er,tr,_e],xn),Es=ae($({},["mi","mo","mn","ms","mtext"])),Fr=null,Ds=ae($({},["annotation-xml"])),zr=null,xs=ae(st(null)),$s=$({},["title","style","font","a","script"]),tt=null,Ns=["application/xhtml+xml","text/html"],Is="text/html",X=null,Et=null,rr=null,Rs=r.createElement("form"),no=function(n){return n instanceof RegExp||n instanceof Function},nr=function(){let n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!n||typeof n!="object")&&(n={}),n=Er(n),tt=Ns.indexOf(n.PARSER_MEDIA_TYPE)===-1?Is:n.PARSER_MEDIA_TYPE,X=tt==="application/xhtml+xml"?xn:we,B=je(n,"ALLOWED_TAGS",Nr,{transform:X}),G=je(n,"ALLOWED_ATTR",Ir,{transform:X}),to=je(n,"ALLOWED_NAMESPACES",ro,{transform:xn}),Qn=je(n,"ADD_URI_SAFE_ATTR",eo,{transform:X,base:eo}),Zn=je(n,"ADD_DATA_URI_TAGS",Jn,{transform:X,base:Jn}),et=je(n,"FORBID_CONTENTS",Kn,{transform:X}),Ke=je(n,"FORBID_TAGS",st(null),{transform:X}),Hn=je(n,"FORBID_ATTR",st(null),{transform:X}),ht=le(n,"USE_PROFILES")?n.USE_PROFILES&&typeof n.USE_PROFILES=="object"?Er(n.USE_PROFILES):n.USE_PROFILES:!1,Gn=n.ALLOW_ARIA_ATTR!==!1,Rr=n.ALLOW_DATA_ATTR!==!1,Vn=n.ALLOW_UNKNOWN_PROTOCOLS||!1,Or=n.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Ae=n.SAFE_FOR_TEMPLATES||!1,Ze=n.SAFE_FOR_XML!==!1,Je=n.WHOLE_DOCUMENT||!1,ft=n.RETURN_DOM||!1,Qt=n.RETURN_DOM_FRAGMENT||!1,Pr=n.RETURN_TRUSTED_TYPE||!1,Lr=n.FORCE_BODY||!1,jn=n.SANITIZE_DOM!==!1,Xn=n.SANITIZE_NAMED_PROPS||!1,Mr=n.KEEP_CONTENT!==!1,Ur=n.IN_PLACE||!1,Yn=eu(n.ALLOWED_URI_REGEXP)?n.ALLOWED_URI_REGEXP:Wa,gt=typeof n.NAMESPACE=="string"?n.NAMESPACE:_e,Fr=On(n,"MATHML_TEXT_INTEGRATION_POINTS",Es),zr=On(n,"HTML_INTEGRATION_POINTS",Ds);let l=On(n,"CUSTOM_ELEMENT_HANDLING",xs);if(Se=st(null),le(l,"tagNameCheck")&&no(l.tagNameCheck)&&(Se.tagNameCheck=l.tagNameCheck),le(l,"attributeNameCheck")&&no(l.attributeNameCheck)&&(Se.attributeNameCheck=l.attributeNameCheck),le(l,"allowCustomizedBuiltInElements")&&typeof l.allowCustomizedBuiltInElements=="boolean"&&(Se.allowCustomizedBuiltInElements=l.allowCustomizedBuiltInElements),K(Se),Ae&&(Rr=!1),Qt&&(ft=!0),ht&&((le(n,"ALLOWED_TAGS")||le(n,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),B=$({},Ma),G=st(null),ht.html===!0&&($(B,Pa),$(G,Ua)),ht.svg===!0&&($(B,$n),$(G,Rn),$(G,_r)),ht.svgFilters===!0&&($(B,Nn),$(G,Rn),$(G,_r)),ht.mathMl===!0&&($(B,In),$(G,Fa),$(G,_r))),Me=null,qt=null,le(n,"ADD_TAGS")&&(typeof n.ADD_TAGS=="function"?Me=n.ADD_TAGS:_t(n.ADD_TAGS)&&(B===Nr&&(B=Vt(B)),$(B,n.ADD_TAGS,X))),le(n,"ADD_ATTR")&&(typeof n.ADD_ATTR=="function"?qt=n.ADD_ATTR:_t(n.ADD_ATTR)&&(G===Ir&&(G=Vt(G)),$(G,n.ADD_ATTR,X))),le(n,"ADD_FORBID_CONTENTS")&&_t(n.ADD_FORBID_CONTENTS)&&(et===Kn&&(et=Vt(et)),$(et,n.ADD_FORBID_CONTENTS,X)),Mr&&(B["#text"]=!0),Je&&$(B,["html","head","body"]),B.table&&(B.tbody=!0,delete Ke.tbody),n.TRUSTED_TYPES_POLICY){if(typeof n.TRUSTED_TYPES_POLICY.createHTML!="function")throw Ie('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof n.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw Ie('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');let d=de;de=n.TRUSTED_TYPES_POLICY;try{xe=Pe("")}catch(p){throw de=d,p}}else n.TRUSTED_TYPES_POLICY===null?(de=void 0,xe=""):(de===void 0&&(de=C()),de&&typeof xe=="string"&&(xe=Pe("")));Et=ae(n)},oo=$({},[...$n,...Nn,...tu]),io=$({},[...In,...ru]),Os=function(n,l,d){return l===_e?n==="svg":l===er?n==="svg"&&(d==="annotation-xml"||Fr[d]):!!oo[n]},Ls=function(n,l,d){return l===_e?n==="math":l===tr?n==="math"&&zr[d]:!!io[n]},Ps=function(n,l,d){return l===tr&&!zr[d]||l===er&&!Fr[d]?!1:!io[n]&&($s[n]||!oo[n])},Ms=function(n){let l=ue(n);if(typeof l!="string")return!1;let d=X(l);return d===X(oe(n))||!ro[ve(n)]?!1:!!(Ke[d]||!B[d]&&!(Me&&Me(d)))},Us=function(n){if(Ms(n))return!1;let l=ve(n),d=we(oe(n)),p=ce(n),T=gt,_="template";return p&&ne(p)===R.element&&(T=ve(p),_=we(oe(p))),to[l]?l===tr?Os(d,T,_):l===er?Ls(d,T,_):l===_e?Ps(d,T,_):tt==="application/xhtml+xml":!1},He=function(n){Xe(t.removed,{element:n}),se.unmarkVisited(n);let l=n?ce(n):null;if(!l)throw Ie("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");N(l,n)},ao=function(n,l,d){try{Z(n,l)}catch{try{n.removeAttribute(d)}catch{}}},rt=function(n,l,d){if(!d)try{d=E(l,n)}catch{d=null}if(Xe(t.removed,{attribute:d||null,from:l}),d)ao(l,d,n);else try{l.removeAttribute(n)}catch{}if(n==="is")if(ft||Qt)try{He(l)}catch{}else try{l.setAttribute(n,"")}catch{}},so=function(n,l){return Ze?n==="patchsrc"?!0:n==="for"&&l!=="label"&&l!=="output":!1},se=vu({getAttributes:re,getAttributeNode:E,getChildNodes:ie,getLastChild:ge,getPreviousSibling:Oe,getParentNode:ce,getShadowRoot:ye,removeChild:N,MutationObserver:v,readNodeType:ne,readNodeName:oe,isDocumentFragment:f=>yt(f),stripAttributeNode:ao,isPatchLinkageAttribute:so,transformCase:f=>X(f),isAllowedAttribute:f=>!!G[X(f)],isSafeForXml:()=>Ze,getRemoved:()=>t.removed,createNodeIterator:f=>Dt(f),sanitizeNode(f,n){ar(f,n)},runShadowNodeHooks(f){$e(Y.uponSanitizeShadowNode,f,null)}}),Fs=function(n){let l=ie(n)[0];l&&we(oe(l))==="remove"&&He(l)},lo=function(n){let l=null,d=null;if(Lr)n="<remove></remove>"+n;else{let _=Vc(n,bu);d=_&&_[0]}tt==="application/xhtml+xml"&&gt===_e&&(n='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+n+"</body></html>");let p=de?Pe(n):n;if(gt===_e)try{l=new m().parseFromString(p,tt)}catch{}if(!l||!l.documentElement){l=P.createDocument(gt,"template",null);try{l.documentElement.innerHTML=p}catch{}}let T=l.body||l.documentElement;return Lr&&Fs(T),n&&d&&T.insertBefore(r.createTextNode(d),T.childNodes[0]||null),gt===_e?H.call(l,Je?"html":"body")[0]:Je?l.documentElement:T},Dt=function(n){let l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,d=ze?ze(n):n.ownerDocument;return x.call(d||n,n,(l?0:u.SHOW_ELEMENT)|u.SHOW_COMMENT|u.SHOW_TEXT|u.SHOW_PROCESSING_INSTRUCTION|u.SHOW_CDATA_SECTION,null)},or=function(n){return n=wt(n,Ye," "),n=wt(n,$r," "),n=wt(n,ws," "),n},Br=function(n){var l;Wr(n);let d=(l=n.querySelectorAll)===null||l===void 0?void 0:l.call(n,"template");d&&te(d,p=>{yt(p.content)&&Br(p.content)})},zs="table,tbody,thead,tfoot,tr,colgroup",Bs="caption,col,colgroup,tbody,td,tfoot,th,thead,tr",Ws="caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr",Ys=$({},["table","tbody","thead","tfoot","tr","colgroup"]),Hs=$({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),Gs=function(n){var l;if(tt==="application/xhtml+xml")return;let d=(l=n.querySelectorAll)===null||l===void 0?void 0:l.call(n,zs);!d||d.length===0||te(d,p=>{te(Gt(ie(p)),T=>{let _=ne(T);if(!(_===R.text?V(su,T.data):_===R.element&&!Hs[we(oe(T))]))return;let A=p;for(;A&&we(oe(A))!=="table";)A=A===n?null:ce(A);let k=A&&A!==n?ce(A):null;if(k)try{k.insertBefore(T,A)}catch{}})})},Vs=function(n){var l,d;if(tt==="application/xhtml+xml")return!1;if(ne(n)===R.element&&Ys[we(oe(n))])return!0;let p=(l=n.querySelectorAll)===null||l===void 0?void 0:l.call(n,Bs),T=!1;if(p&&te(p,A=>{T=T||!z(A,"table")}),T)return!0;let _=(d=n.querySelectorAll)===null||d===void 0?void 0:d.call(n,Ws);return!_||_.length===0?!1:(te(_,A=>{if(T)return;let k=ce(A),fe=k&&ne(k)===R.element?z(k,"table,caption,td,th"):null;fe&&we(oe(fe))!=="table"&&(T=!0)}),T)},js="{}%$<",Xs="{}%>",qs=function(n,l){return me(n,"{")!==-1&&me(l,"{")!==-1||me(n,"}")!==-1&&me(l,"}")!==-1||me(n,"$")!==-1&&me(l,"{")!==-1||me(n,"<")!==-1&&me(l,"%")!==-1||me(n,"%")!==-1&&me(l,">")!==-1},Wr=function(n){Gs(n),n.normalize();let l=Dt(n,!0),d=null,p=[],T="",_="",A=l.nextNode();for(;A;){let k=A.data;if(V(Ba,k)&&(k=wt(k,Ba,""),A.data=k),V(za,k)&&(k=or(k),A.data=k),k&&ne(A)===R.text){let fe=k[0],nt=k.slice(-1);if(me(js,nt)!==-1&&(T+=nt,Xe(p,A)),me(Xs,fe)!==-1&&(_+=fe),d){let Te=d.data,Ue=Te[Te.length-1]+k[0];V(za,Ue)&&(d.data=or(Te+k[0]))}d=A}A=l.nextNode()}qs(T,_)&&Vs(n)&&te(p,k=>{k.data=wt(k.data,au,"")})},ir=function(n){let l=Ce?Ce(n):null;return typeof l!="string"||X(l)!=="form"?!1:typeof n.nodeName!="string"||typeof n.textContent!="string"||typeof n.removeChild!="function"||n.attributes!==re(n)||typeof n.removeAttribute!="function"||typeof n.removeAttributeNode!="function"||typeof n.getAttributeNode!="function"||typeof n.setAttribute!="function"||typeof n.namespaceURI!="string"||typeof n.insertBefore!="function"||typeof n.hasChildNodes!="function"||n.nodeType!==Le(n)||n.childNodes!==ie(n)},co=function(n){if(!Le||typeof n!="object"||n===null)return null;try{let l=Le(n);return typeof l=="number"?l:null}catch{return null}},yt=function(n){return co(n)===R.documentFragment},bt=function(n){return co(n)!==null};function $e(f,n,l){f.length!==0&&te(f,d=>{d.call(t,n,l,Et)})}let Ks=function(n,l){let d=!!Cu[l],p=!!Tu[l];return!d&&!p&&!wu[l]||ve(n)!==_e?!1:d?n.hasChildNodes():bt(n.firstElementChild)?!0:p&&typeof n.textContent=="string"&&V(Sr,n.textContent)},Zs=function(n){let l=[],d=!1,p=!1;if(te(Gt(ie(n)),T=>{let _=ne(T);_===R.comment?d=!0:_===R.element?p=!0:Xe(l,T)}),!d||p)return!0;try{let T=Xt.call(ze(n),ve(n),ue(n));return te(l,_=>{T.appendChild(_.cloneNode())}),V(Sr,T.innerHTML)}catch{return!0}},Js=function(n,l,d,p){return!!(Ze&&d===R.element&&!(l==="body"&&ce(n)===p)&&n.hasChildNodes()&&!bt(n.firstElementChild)&&V(Sr,n.textContent)&&V(Sr,n.innerHTML)&&Zs(n)||Ze&&d===R.element&&Ks(n,l)||d===R.processingInstruction||Ae&&d===R.element&&V(Ha,l)||Ze&&d===R.comment&&V(hu,n.data))},xt=function(n,l){if(n instanceof RegExp)return V(n,l);if(n instanceof Function){for(var d=arguments.length,p=new Array(d>2?d-2:0),T=2;T<d;T++)p[T-2]=arguments[T];return!!n(l,...p)}return!1},Qs=function(n,l,d){if(!Ke[l]&&Yr(l)&&xt(Se.tagNameCheck,l))return!1;if(Mr&&!et[l]&&!et[we(l)]){let p=ce(n),T=ie(n);if(T&&p&&n!==d){let _=Gt(T);for(let A=_.length-1;A>=0;--A)p.insertBefore(_[A],O(n))}}return He(n),!0},uo=function(n,l,d,p){return n.length===0?l:l===d||l===p?Vt(l):l},$t=function(n,l){return n===l||ce(n)!==null?!1:(Ur&&se.neutralizeSubtree(n),se.unmarkVisited(n),!0)},el=function(n,l){if(se.markVisited(n),$e(Y.beforeSanitizeElements,n,null),$t(n,l))return!0;if(ir(n))return He(n),!0;let d=X(oe(n)),p=ne(n);if(B=uo(Y.uponSanitizeElement,B,Nr,Zt),$e(Y.uponSanitizeElement,n,{tagName:d,allowedTags:B}),$t(n,l))return!0;if(Js(n,d,p,l))return He(n),!0;if((Ke[d]||!B[d]&&!(Me&&Me(d)))&&Qs(n,d,l))return!0;if(p===R.element&&!Us(n)||(d==="noscript"||d==="noembed"||d==="noframes")&&V(gu,n.innerHTML))return He(n),!0;if(Ae&&p===R.text){let T=n.textContent,_=or(T);T!==_&&(Xe(t.removed,{element:n.cloneNode()}),n.textContent=_)}return $e(Y.afterSanitizeElements,n,null),$t(n,l)},mo=function(n,l,d){if(Hn[l]||so(l,n)||jn&&(l==="id"||l==="name")&&(d in r||d in Rs))return!1;if(Rr&&V(Cs,l)||Gn&&V(_s,l))return!0;if(!(G[l]||qt&&qt(l,n)))return Yr(n)&&xt(Se.tagNameCheck,n)&&xt(Se.attributeNameCheck,l,n)||l==="is"&&Se.allowCustomizedBuiltInElements&&xt(Se.tagNameCheck,d);if(Qn[l])return!0;let p=wt(d,As,"");return V(Yn,p)||(l==="src"||l==="xlink:href"||l==="href")&&n!=="script"&&me(d,"data:")===0&&Zn[n]||Vn&&!V(Ss,p)?!0:!d},tl=$({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),Yr=function(n){return!tl[we(n)]&&V(ks,n)},rl=function(n,l,d,p){if(de&&typeof h=="object"&&typeof h.getAttributeType=="function"&&!d)switch(h.getAttributeType(n,l)){case"TrustedHTML":return Pe(p);case"TrustedScriptURL":return kt(p)}return p},nl=function(n,l,d,p){try{return d?n.setAttributeNS(d,l,p):n.setAttribute(l,p),ir(n)?(He(n),!1):!0}catch{return rt(l,n),!1}},po=function(n,l){return Ze&&V(yu,l)||Ae&&V(Ha,n)?!0:we(n)==="attributename"&&me(l,"href")!==-1},ol=function(n,l){if($e(Y.beforeSanitizeAttributes,n,null),$t(n,l))return;let d=At(n);if(!d||ir(n))return;G=uo(Y.uponSanitizeAttribute,G,Ir,Jt);let p={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:G,forceKeepAttr:void 0},T=d.length,_=X(oe(n));for(;T--;){let A=d[T];if(!A)continue;let k=A.name,fe=A.namespaceURI,nt=A.value,Te=X(k),Ue=nt,F=k==="value"?Ue:jc(Ue),be=!1;if(p.attrName=Te,p.attrValue=F,p.keepAttr=!0,p.forceKeepAttr=void 0,$e(Y.uponSanitizeAttribute,n,p),F=p.attrValue,!(A.ownerElement===null&&!E(n,k))){if(Xn&&(Te==="id"||Te==="name")&&me(F,qn)!==0&&(rt(k,n,A),F=qn+F,be=!0),po(k,F)){rt(k,n,A);continue}if(!p.forceKeepAttr){if(!p.keepAttr){rt(k,n,A);continue}if(!Or&&V(Ya,F)){rt(k,n,A);continue}if(Ae&&(F=or(F)),!mo(_,Te,F)){rt(k,n,A);continue}F=rl(_,Te,fe,F),F!==Ue&&(!be&&!fe&&E(n,k)!==A&&(rt(k,n,A),be=!0),nl(n,k,fe,F)&&be&&Na(t.removed))}}}$e(Y.afterSanitizeAttributes,n,null),$t(n,l)},ar=function(n,l){el(n,l),ol(n,l),yt(n.content)&&Hr(n.content)},fo=function(n){var l;if(!B.selectedcontent&&!Me)return;let d=(l=n.querySelectorAll)===null||l===void 0?void 0:l.call(n,"selectedcontent");!d||d.length===0||te(Gt(d),p=>{let T=Dt(p),_=T.nextNode();for(;_=T.nextNode();)ar(_,p)})},ho=function(n){return Qe!==null&&Ct(Qe,n)},Hr=function(n){Qe&&kr(Qe,n);let l=null,d=Dt(n);for($e(Y.beforeSanitizeShadowDOM,n,null);l=d.nextNode();)if($e(Y.uponSanitizeShadowNode,l,null),ar(l,n),ne(l)===R.element){let p=ye(l);yt(p)&&!ho(p)&&(Gr(p),Hr(p))}fo(n),Ae&&Wr(n),$e(Y.afterSanitizeShadowDOM,n,null)},Gr=function(n){let l=[{node:n,shadow:null}];for(;l.length>0;){let d=l.pop();if(d.shadow){ho(d.shadow)||Hr(d.shadow);continue}let p=d.node,T=ne(p)===R.element,_=ge(p);for(;_;)l.push({node:_,shadow:null}),_=Oe(_);if(T){let A=Ce?Ce(p):null;if(typeof A=="string"&&X(A)==="template"){let fe=p.content;yt(fe)&&l.push({node:fe,shadow:null})}let k=ye(p);yt(k)&&l.push({node:null,shadow:k},{node:k,shadow:null})}}},il=function(n){let l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},d=null,p=null,T=null,_=null;if(n||(n=""),typeof n!="string"&&!bt(n)&&(n=Jc(n),typeof n!="string"))throw Ie("dirty is not a string, aborting");if(!t.isSupported)return n;Kt?(B=Zt,G=Jt):nr(l),rr=Et,t.removed=[];let A=Ur&&typeof n!="string"&&bt(n),k=[],fe=se.saveTracking();if(Qe=bt(n)?Ar():null,A){se.neutralizePatchLinkage(n),k=se.collectLiveNodes(n);let F=oe(n);if(typeof F=="string"){let be=X(F),Vr=!!B[be]&&!Ke[be];if(!Vr&&!Ke[be])try{Vr=!!(Me&&Me(be))||ne(n)===R.element&&ve(n)===_e&&Yr(be)&&xt(Se.tagNameCheck,be)}catch(al){throw se.failClosed(n,k),al}if(!Vr)throw se.failClosed(n,k),Ie("root node is forbidden and cannot be sanitized in-place")}if(ir(n))throw se.failClosed(n,k),Ie("root node is clobbered and cannot be sanitized in-place");se.startTracking()}else if(bt(n)){d=lo("<!---->");let F=d.ownerDocument;p=F.importNode(n,!0);let be=p.nodeType===R.element&&ve(p)===_e;be&&F.body&&p.nodeName==="BODY"?(F.documentElement.replaceChild(p,F.body),d=p):be&&p.nodeName==="HTML"?(F.replaceChild(p,F.documentElement),d=p):d.appendChild(p),Gr(d)}else{if(!ft&&!Ae&&!Je&&me(n,"<")===-1)return L(n);if(d=lo(n),!d)return ft?null:Pr?xe:""}let nt=A?n:d,Te=null;try{A&&(Te=se.observeMirrorTargets(k),Gr(n));let F=Dt(nt);for(;T=F.nextNode();)ar(T,nt);A?se.sanitizeUnvisitedNodes(n,k):fo(d)}catch(F){throw A&&se.failClosed(n,k),F}finally{Te&&se.neutralizeMirrorCopies(Te),se.restoreTracking(fe)}if(A){if(se.neutralizeDiscarded(n,k))throw Ie("a node selected for removal could not be safely returned; refusing to sanitize in place");return Ae&&Br(n),n}if(ft){if(Ae&&Br(d),Qt)for(_=Q.call(d.ownerDocument);d.firstChild;)_.appendChild(d.firstChild);else _=d;return(G.shadowroot||G.shadowrootmode)&&(_=pt.call(o,_,!0)),_}Ae&&Wr(d);let Ue=Je?d.outerHTML:d.innerHTML;return Je&&B["!doctype"]&&d.ownerDocument&&d.ownerDocument.doctype&&d.ownerDocument.doctype.name&&V(mu,d.ownerDocument.doctype.name)&&(Ue="<!DOCTYPE "+d.ownerDocument.doctype.name+`>
`+Ue),L(Ue)};return t.sanitize=function(f){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},l=rr,d=B,p=G,T=t.removed,_=Qe;rr=null;try{return il(f,n)}finally{rr=l,Qe=_,l&&(Kt||nr(l),B=d,G=p,t.removed=T)}},t.setConfig=function(){let f=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};nr(f),Kt=!0,Zt=B,Jt=G},t.clearConfig=function(){Et=null,Kt=!1,Zt=null,Jt=null,de=Be,xe=""},t.isValidAttribute=function(f,n,l){Et||nr({});let d=X(f),p=X(n);return typeof l=="string"&&(po(n,l)||!Or&&V(Ya,l))?!1:mo(d,p,l)},t.addHook=function(f,n){typeof n=="function"&&le(Y,f)&&Xe(Y[f],n)},t.removeHook=function(f,n){if(le(Y,f)){if(n!==void 0){let l=Wc(Y[f],n);return l===-1?void 0:Yc(Y[f],l,1)[0]}return Na(Y[f])}},t.removeHooks=function(f){le(Y,f)&&(Y[f]=[])},t.removeAllHooks=function(){Y=Ga()},t}var Ka=qa();var Za=e=>{let t=Eu();return t?.isSupported?t.sanitize(e,{ALLOWED_TAGS:Au,ALLOWED_ATTR:["href"],ALLOW_DATA_ATTR:!1,ALLOW_ARIA_ATTR:!1,ALLOWED_URI_REGEXP:ku}):""},Au=["a","b","br","div","em","h1","h2","h3","h4","h5","h6","i","li","ol","p","section","span","strong","sub","sup","table","tbody","td","th","thead","tr","u","ul"],ku=/^(?:https?|mailto):/i,Pn=null,Eu=()=>typeof window>"u"?null:(Pn||(Pn=Ka(window)).addHook("afterSanitizeAttributes",(e=>{if(e.tagName==="A"){if(!e.getAttribute("href"))return void e.removeAttribute("href");e.setAttribute("target","_blank"),e.setAttribute("rel","noopener noreferrer")}})),Pn);var j=({id:e,className:t,children:r,title:o,subtitle:a,icon:s,iconVariant:c,primaryCta:u,secondaryCta:m,...v})=>{let h=!(!u&&!m);return(0,i.jsx)(Du,{children:(0,i.jsxs)(xu,{id:e,className:t,$hasActions:h,children:[(0,i.jsx)($u,{children:(0,i.jsx)(Tt.Header,{...v})}),(0,i.jsx)(Tt.Title,{title:o,subtitle:a,icon:s,iconVariant:c}),r?(0,i.jsx)(Tt.Body,{children:r}):null,h?(0,i.jsx)(Nu,{children:(0,i.jsxs)(Tt.Actions,{children:[u?(0,i.jsx)(Ja,{cta:u,variant:"primary"}):null,m?(0,i.jsx)(Ja,{cta:m,variant:"secondary"}):null]})}):null]})})},Ja=({cta:{label:e,...t},variant:r})=>(0,i.jsx)(pi,{...t,variant:t.variant??r,style:{width:"100%",...t.style},children:e}),Du=g(fi)`
  overflow: clip;
`,xu=g(hi)`
  padding-bottom: ${({$hasActions:e})=>e?"0":"var(--screen-space)"};

  > ${gi} {
    gap: 1.5rem;
    /* The title sits right under the chrome, as in the shared header. */
    margin-top: calc(-1 * var(--screen-space-lg));
  }
`,$u=g.div`
  position: sticky;
  top: 0;
  z-index: 1;
  background: ${y("--privy-color-background")};
`,Nu=g(Tt.Footer)`
  && {
    position: sticky;
    bottom: 0;
    z-index: 1;
    margin-top: 0;
    padding: 0.5rem 0 var(--screen-space);
    background: ${y("--privy-color-background")};
  }
`,qe=g.p`
  && {
    margin: 0;
    font-size: 0.75rem;
    font-weight: 400;
    line-height: 1.125rem;
    color: ${y("--privy-color-foreground-2")};
    text-align: ${({$align:e="left"})=>e};
  }
`,Re=g.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
`,Qa=ot("0"),Iu=({balance:e,fund:t,sevenDayYield:r,distributionSchedule:o,onBuy:a,onSell:s,onShowDividends:c,onCheckStatus:u,onRetry:m,onClose:v})=>{let h={primaryCta:{label:"Buy",onClick:a},secondaryCta:{label:"Sell",onClick:s}};switch(e.status){case"loading":return(0,i.jsx)(j,{showClose:!0,onClose:v,...h,children:(0,i.jsxs)(Re,{"aria-busy":"true","aria-label":"Loading your balance",children:[(0,i.jsxs)(Pu,{children:[(0,i.jsx)(St,{style:{width:"6rem",height:"1rem",borderRadius:Mn}}),(0,i.jsx)(St,{style:{width:"11.5rem",height:"2.5rem",borderRadius:Ru}}),(0,i.jsx)(St,{style:{width:"9.5rem",height:"1rem",borderRadius:Mn}}),(0,i.jsx)(Mu,{children:(0,i.jsx)(St,{style:{width:"5.5rem",height:"1.5rem",borderRadius:Lu}})})]}),(0,i.jsx)(St,{style:{width:"100%",height:"10.5rem",borderRadius:Ou}}),(0,i.jsx)(St,{style:{width:"8.75rem",height:"1rem",borderRadius:Mn,alignSelf:"center"}})]})});case"error":return(0,i.jsx)(j,{showClose:!0,onClose:v,icon:Ot,iconVariant:"error",title:"Your balance did not load",subtitle:"Check your connection and try again. Your funds are safe in your wallet.",primaryCta:{label:"Try again",onClick:m}});case"ready":{let b=e.value,N=b?Aa(b.pending_orders,t,b.nav_usd):null;if(!b||Number(b.shares)===0){let Z=b?I:Qa;return(0,i.jsx)(j,{showClose:!0,onClose:v,primaryCta:{label:`Buy ${t}`,onClick:a},children:(0,i.jsxs)(Re,{children:[(0,i.jsx)(es,{fund:t,valueUsd:"0",subline:`${he("0")} ${t}`}),N?(0,i.jsx)(ns,{status:N,onCheckStatus:u}):null,(0,i.jsx)(rs,{paidToDate:Z,toBePaid:b?ts(b):Qa,distributionSchedule:yr(o),sevenDayYield:gr(r)}),(0,i.jsx)(Tr,{}),N?null:(0,i.jsxs)(qe,{$align:"center",children:["Buy ",t," with USDC to start earning dividends."]})]})})}return(0,i.jsx)(j,{showClose:!0,onClose:v,...h,children:(0,i.jsxs)(Re,{children:[(0,i.jsx)(es,{fund:t,valueUsd:b.share_value_usd,subline:`${he(b.shares)} ${t} at ${En(b.nav_usd,b.nav_date)}`}),N?(0,i.jsx)(ns,{status:N,onCheckStatus:u}):null,(0,i.jsx)(rs,{paidToDate:I,toBePaid:ts(b),distributionSchedule:yr(o),sevenDayYield:gr(r)}),(0,i.jsx)(Tr,{}),N?null:(0,i.jsx)(Bu,{type:"button",onClick:c,children:"View dividends"})]})})}default:return null}},es=({fund:e,valueUsd:t,subline:r})=>{let[o,a]=Ii(t?ot(t):I);return(0,i.jsxs)(Uu,{children:[(0,i.jsxs)(os,{children:[e," balance"]}),(0,i.jsxs)(Fu,{children:[o,a?(0,i.jsx)(zu,{children:a}):null]}),(0,i.jsx)(os,{children:r})]})},ts=e=>e.pending_dividends_usd?ot(e.pending_dividends_usd):I,rs=({paidToDate:e,toBePaid:t,distributionSchedule:r,sevenDayYield:o})=>(0,i.jsxs)(at,{children:[(0,i.jsx)(ee,{label:"Dividends paid to date",value:e}),(0,i.jsx)(ee,{label:"Dividends to be paid",value:t}),(0,i.jsx)(ee,{label:"Distribution schedule",value:r}),(0,i.jsx)(ee,{label:"7-Day Yield",value:o,tone:"positive"})]}),ns=({status:e,onCheckStatus:t})=>{let{order:r}=e;return(0,i.jsx)(ka,{title:e.title,description:e.description,onClick:()=>t(r)})},Mn=y("--privy-border-radius-xs"),Ru=y("--privy-border-radius-sm"),Ou=y("--privy-border-radius-mdlg"),Lu=y("--privy-border-radius-full"),St=g(Ci)`
  flex-shrink: 0;
`,Pu=g.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding-top: 0.5rem;
`,Mu=g.div`
  display: flex;
  padding-top: 0.5rem;
`,Uu=g.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding-top: 0.5rem;
`,os=g.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${y("--privy-color-foreground-2")};
`,Fu=g.span`
  font-size: 2.25rem;
  font-weight: 600;
  line-height: 3rem;
  color: ${y("--privy-color-foreground")};
`,zu=g.span`
  color: ${y("--privy-color-foreground-2")};
`,Bu=g.button`
  && {
    align-self: center;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${y("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,Wu=({position:e,fund:t,sevenDayYield:r,distributionSchedule:o,onDone:a,onBack:s,onClose:c})=>{let u=e?.nav_date??null,m=gr(r);return(0,i.jsx)(j,{showBack:!0,onBack:s,showClose:!0,onClose:c,title:"Dividends",subtitle:`${t} pays dividends monthly. Amounts are in USD at ${En(e?.nav_usd??null,u)}.`,primaryCta:{label:"Done",onClick:a},children:(0,i.jsxs)(Re,{children:[(0,i.jsxs)(at,{children:[(0,i.jsx)(ee,{label:"Dividends paid to date",value:I}),(0,i.jsx)(ee,{label:"Dividends to be paid",value:e?.pending_dividends_usd?ot(e.pending_dividends_usd):I}),(0,i.jsx)(ee,{label:"Distribution schedule",value:yr(o)}),(0,i.jsx)(ee,{label:"7-Day Yield",value:m,tone:"positive"})]}),(0,i.jsxs)(qe,{$align:"center",children:["Past performance is no guarantee of future results. 7-Day Yield ",m,"."]}),(0,i.jsx)(Tr,{})]})})},Yu=({title:e,body:t,onClose:r})=>(0,i.jsx)(j,{showClose:!0,onClose:r,title:e,subtitle:t,primaryCta:{label:"Close",onClick:r}}),us=(0,M.createContext)(null),ds=()=>{let[e,t]=(0,M.useState)(null),r=(0,M.useCallback)((c=>t(c)),[]),o=(0,M.useCallback)((()=>t(null)),[]),a=(0,M.useContext)(us),s=e!==null;return(0,M.useEffect)((()=>{if(a&&s)return a(o),()=>a(null)}),[a,s,o]),{content:e,show:r,close:o}},Fn=()=>{let{content:e,show:t,close:r}=ds();return{infoSheet:e?(0,i.jsx)(Yu,{title:e.title,body:e.body,onClose:r}):null,showInfo:t}},ms=({onClose:e})=>(0,i.jsx)(j,{showClose:!0,onClose:e,icon:(0,i.jsx)(Hu,{children:(0,i.jsx)(br,{})}),iconVariant:"logo"}),Hu=g.div`
  padding-bottom: 3.5rem;
`,Gu=({onClose:e})=>(0,i.jsx)(j,{showClose:!0,onClose:e,icon:Rt,iconVariant:"warning",title:"WisdomTree needs more information",subtitle:"Contact support to finish your review. Your other details are saved.",primaryCta:{label:"Contact support",onClick:wr},secondaryCta:{label:"Close",onClick:e}}),Vu=({apy:e,onBuy:t,onClose:r})=>(0,i.jsx)(j,{showClose:!0,onClose:r,icon:en,iconVariant:"success",title:"You are approved",subtitle:"Your WisdomTree account is ready. You can now buy WTGXX with USDC.",primaryCta:t?{label:"Buy WTGXX",onClick:t}:{label:"Done",onClick:r},secondaryCta:t?{label:"Not now",onClick:r}:void 0,children:(0,i.jsxs)(at,{children:[(0,i.jsx)(ee,{label:"Fund",value:"WTGXX"}),(0,i.jsx)(ee,{label:"Current APY",value:e??I,tone:"positive"})]})}),ju=({failed:e,error:t,onRetry:r,onEditDetails:o,onClose:a})=>{let s=e==="submit"?Zi(t):null,c={label:"Try again",onClick:r},u=o?{label:"Edit details",onClick:o}:null;return(0,i.jsx)(j,{showClose:!0,onClose:a,icon:Ot,iconVariant:"error",title:e==="submit"?"We could not submit your details":"We could not reach WisdomTree",subtitle:s?ps(Ji(s)):Xu(e),primaryCta:s&&u?u:c,secondaryCta:s&&u?c:u??{label:"Close",onClick:a},children:(0,i.jsx)(Re,{children:(0,i.jsx)(qu,{type:"button",onClick:wr,children:"Contact support"})})})},ps=e=>`${e} Contact support if this keeps happening.`,Xu=e=>{switch(e){case"submit":return ps("Check your details and try again.");case"status":return"Try again, or contact support if this keeps happening.";default:return""}},qu=g.button`
  && {
    align-self: center;
    padding: 0;
    border: none;
    background: none;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${y("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,zn=({items:e})=>(0,i.jsx)(Ku,{children:e.map((t=>(0,i.jsxs)(Zu,{"data-status":t.status,"aria-current":t.status==="in-progress"?"step":void 0,children:[(0,i.jsx)(Ju,{"aria-hidden":"true",children:(0,i.jsx)(Qu,{$status:t.status,children:t.status==="in-progress"?(0,i.jsx)(ed,{size:12,strokeWidth:3}):(0,i.jsx)(Qr,{size:12,strokeWidth:3})})}),(0,i.jsxs)(td,{children:[(0,i.jsx)(rd,{children:t.title}),t.description?(0,i.jsx)(nd,{children:t.description}):null]})]},t.title)))}),Ku=g.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
    margin: 0;
    padding: 0.25rem 0 0.5rem;
    list-style: none;
    text-align: left;
  }
`,Zu=g.li`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
`,Ju=g.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
`,Qu=g.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: ${y("--privy-border-radius-full")};
  background: ${({$status:e})=>y(e==="complete"?"--privy-color-success-bg":"--privy-color-background-2")};
  color: ${({$status:e})=>y(e==="complete"?"--privy-color-icon-success":"--privy-color-icon-muted")};
`,ed=g(si)`
  animation: tmmf-step-spin 1s linear infinite;

  @keyframes tmmf-step-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,td=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`,rd=g.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${y("--privy-color-foreground")};
`,nd=g.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${y("--privy-color-foreground-2")};
`,od=({appName:e,progress:t,onDone:r})=>(0,i.jsx)(j,{showClose:!0,onClose:r,icon:oi,title:"WisdomTree is reviewing your details",subtitle:`Most reviews finish within 1 business day. ${e} will notify you when it is done.`,secondaryCta:{label:"Close",onClick:r},children:(0,i.jsx)(zn,{items:[{title:"Details submitted",description:t.documentsSubmittedAt?Ni(t.documentsSubmittedAt):I,status:"complete"},{title:"WisdomTree review",description:"Usually within 1 business day.",status:"in-progress"},{title:"Account ready",description:"Buy WTGXX once you are approved.",status:"incomplete"}]})}),id=({apy:e,sevenDayApy:t,onContinue:r,onClose:o})=>{let a=e??I;return(0,i.jsx)(j,{showClose:!0,onClose:o,icon:ci,title:"Earn on your available cash",subtitle:(0,i.jsxs)(i.Fragment,{children:[`Put your USDC in WTGXX, a WisdomTree fund that holds US government securities to earn ${a} APY.`,(0,i.jsxs)(ad,{as:"span",$align:"center",children:["Fund shares are not bank deposits, are not FDIC insured, and can lose value."," ",a," current APY | ",t??I," prior 7-day APY."]})]}),primaryCta:{label:"Get started",onClick:r}})},ad=g(qe)`
  && {
    display: block;
    margin-top: 0.75rem;
  }
`,sd=({reasons:e=[],onClose:t})=>(0,i.jsx)(j,{showClose:!0,onClose:t,icon:Ot,iconVariant:"error",title:"WisdomTree could not approve your account",subtitle:"This can happen when your details do not match your documents. Contact support to learn more or ask for another review.",primaryCta:{label:"Contact support",onClick:wr},secondaryCta:{label:"Close",onClick:t},children:e.length>0?(0,i.jsx)(ld,{"aria-label":"Reasons",children:e.map((r=>(0,i.jsx)("li",{children:r},r)))}):null}),ld=g.ul`
  margin: 0;
  padding-left: 1.25rem;
  color: ${y("--privy-color-foreground-2")};
  font-size: 0.875rem;
  line-height: 1.375rem;
  text-align: left;
`,cd=({agreement:e,readText:t,onClose:r})=>{let[o,a]=(0,M.useState)({status:"loading"}),[s,c]=(0,M.useState)(0);return(0,M.useEffect)((()=>{let u=new AbortController;return a({status:"loading"}),t(e.agreement_id,u.signal).then((({content_html:m})=>{u.signal.aborted||a({status:"ready",sanitizedHtml:Za(m)})}),(m=>{u.signal.aborted||(console.error("[tMMF] Unable to read an agreement",m),a({status:"error"}))})),()=>u.abort()}),[e.agreement_id,t,s]),(0,i.jsx)(j,{showClose:!0,onClose:r,title:e.name,primaryCta:o.status==="error"?{label:"Try again",onClick:()=>c((u=>u+1))}:{label:"Close",onClick:r},secondaryCta:o.status==="error"?{label:"Close",onClick:r}:void 0,children:o.status==="loading"?(0,i.jsx)(ud,{role:"status","aria-label":"Loading the agreement",children:(0,i.jsx)(lr,{size:"2rem"})}):o.status==="error"?(0,i.jsx)(qe,{$align:"center",role:"alert",children:"This agreement could not load. Try again."}):(0,i.jsx)(dd,{dangerouslySetInnerHTML:{__html:o.sanitizedHtml}})})},ud=g.div`
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 1rem 0;
`,dd=g.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  text-align: left;
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${y("--privy-color-foreground-2")};
  overflow-wrap: anywhere;

  && :is(p, ul, ol, table, div, section) {
    margin: 0;
  }

  && :is(h1, h2, h3, h4, h5, h6) {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.375rem;
    color: ${y("--privy-color-foreground")};
  }

  && :is(ul, ol) {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding-left: 1.25rem;
  }

  /* The modal's reset removes list markers, which the agreements' lists need. */
  && ul {
    list-style: disc;
  }

  && ol {
    list-style: decimal;
  }

  /* A link the sanitizer left without a target reads as text, not as a link that does nothing. */
  && a[href] {
    color: ${y("--privy-color-foreground-interactive")};
    text-decoration: underline;
  }

  && table {
    border-collapse: collapse;
    width: 100%;
  }

  && :is(td, th) {
    padding: 0.25rem 0.5rem;
    border: 1px solid ${y("--privy-color-border-default")};
    text-align: left;
    vertical-align: top;
  }
`,is=["requirements","about-you","contact","address","identification","sourceOfFunds"],Bn=e=>({current:is.indexOf(e)+1,total:is.length+1}),md=[{title:"Name, birth date, and contact details",description:"Your legal name as it appears on your ID, plus your email and phone."},{title:"US residential address",description:"PO boxes are not accepted."},{title:"Social Security number",description:"Used for tax reporting on your dividends."}],pd=({agreements:e,onRetryAgreements:t,readAgreementText:r,onContinue:o,onBack:a,onClose:s})=>{let c=ds();return c.content?(0,i.jsx)(cd,{agreement:c.content,readText:r,onClose:c.close}):(0,i.jsx)(j,{showBack:!0,onBack:a,showClose:!0,onClose:s,step:Bn("requirements"),icon:ii,title:"What you will need",subtitle:"As a US resident, have these ready. You will enter them in the next few steps.",primaryCta:{label:"Continue",onClick:o},children:(0,i.jsxs)(Re,{children:[(0,i.jsx)(zn,{items:md.map((u=>({...u,status:"incomplete"})))}),(0,i.jsxs)(fd,{children:[(0,i.jsx)(qe,{children:"Your details are encrypted and shared only with WisdomTree and Stripe."}),e.status==="ready"&&e.value.length>0?(0,i.jsx)(hd,{"aria-label":"WisdomTree agreements",children:e.value.map((u=>(0,i.jsx)("li",{children:(0,i.jsx)(as,{type:"button",onClick:()=>c.show(u),children:u.name})},u.agreement_id)))}):null,e.status==="loading"?(0,i.jsx)(qe,{role:"status",children:"Loading WisdomTree's agreements\u2026"}):null,e.status==="error"?(0,i.jsxs)(qe,{role:"alert",children:["WisdomTree's agreements could not load."," ",(0,i.jsx)(as,{type:"button",$inline:!0,onClick:t,children:"Try again"})]}):null]})]})})},fd=g.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
`,hd=g.ul`
  && {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0;
    padding: 0 0 0.25rem;
    list-style: none;
    /* The step centers its body. The design aligns the agreements with the notice, on the left. */
    text-align: left;
  }
`,as=g.button`
  && {
    padding: 0;
    border: none;
    background: none;
    font-size: ${({$inline:e})=>e?"inherit":"0.875rem"};
    font-weight: 500;
    line-height: ${({$inline:e})=>e?"inherit":"1.375rem"};
    text-align: left;
    color: ${y("--privy-color-foreground-interactive")};
    cursor: pointer;
  }
`,ss=({reason:e,onClose:t})=>e==="loading"?(0,i.jsx)(ms,{onClose:t}):(0,i.jsx)(j,{showClose:!1,icon:(0,i.jsx)(br,{}),iconVariant:"logo",title:"Submitting your details",subtitle:"WisdomTree reviews them next. Keep this window open."}),fs=async()=>{let{kyc:e,flowId:t,target:r,kycAgreements:o}=U();if(!o||o.status==="error"){D({kycAgreements:{status:"loading"}},t);try{let{agreements:a}=await e.getAgreements({environment:r.environment});D({kycAgreements:{status:"ready",value:a}},t)}catch(a){console.error("[tMMF] Unable to read the KYC agreements",a),D({kycAgreements:{status:"error",error:it(a)}},t)}}},gd=(e,t)=>{let{kyc:r,target:o}=U();return r.getAgreementText({agreementId:e,environment:o.environment,signal:t})},jt=({id:e,label:t,optional:r,hint:o,error:a,children:s})=>{let c=`${e}-hint`,u=`${e}-error`,m=[o?c:null,a?u:null].filter(Boolean).join(" ");return(0,i.jsxs)(yd,{children:[(0,i.jsxs)(bd,{htmlFor:e,children:[t,r?(0,i.jsx)(vd,{children:"(optional)"}):null]}),o?(0,i.jsx)(Td,{id:c,children:o}):null,s(m||void 0),a?(0,i.jsx)(hs,{id:u,role:"alert",children:a}):null]})},ls=({id:e,value:t,options:r,onChange:o,placeholder:a,hasError:s,describedBy:c})=>(0,i.jsxs)(wd,{$hasError:s,children:[(0,i.jsxs)(Cd,{id:e,value:t,onChange:u=>o(u.target.value),"aria-invalid":s,"aria-describedby":c,children:[a?(0,i.jsx)("option",{value:"",disabled:!0,children:a}):null,r.map((u=>(0,i.jsx)("option",{value:u.value,children:u.label},u.value)))]}),(0,i.jsx)(It,{size:20,strokeWidth:2,"aria-hidden":"true"})]}),yd=g.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
  text-align: left;
`,bd=g.label`
  && {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${y("--privy-color-foreground")};
  }
`,vd=g.span`
  margin-left: 0.125rem;
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${y("--privy-color-foreground-2")};
`,Td=g.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${y("--privy-color-foreground-2")};
`,xr=g.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-sizing: border-box;
  height: 2.5rem;
  /* The Figma label block has 2px of bottom padding on top of the 4px field gap. */
  margin-top: 0.125rem;
  padding: 0 0.75rem;
  border: 1px solid
    ${({$hasError:e})=>y(e?"--privy-color-border-error":"--privy-color-border-default")};
  /* Figma draws tMMF inputs with a 4px radius. No theme token has this value. */
  border-radius: 4px;
  background: ${y("--privy-color-background")};

  &:focus-within {
    border-color: ${({$hasError:e})=>y(e?"--privy-color-border-error":"--privy-color-border-focus")};
  }

  > svg {
    flex-shrink: 0;
    color: ${y("--privy-color-icon-muted")};
    pointer-events: none;
  }
`,wd=g(xr)`
  border-radius: ${y("--privy-border-radius-sm")};
  box-shadow: 0 1px 3px ${y("--privy-color-shadow-elevation")};
`,Wn=g.input`
  && {
    flex: 1;
    min-width: 0;
    padding: 0;
    border: none;
    outline: none;
    box-shadow: none;
    background: transparent;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5rem;
    color: ${y("--privy-color-foreground")};
  }

  &&::placeholder {
    color: ${y("--privy-color-foreground-3")};
  }

  /* The box shows focus with its border, so the input drops the global focus ring. */
  &&:focus,
  &&:focus-visible {
    outline: none;
    box-shadow: none;
  }
`,Cd=g.select`
  && {
    flex: 1;
    min-width: 0;
    height: 100%;
    padding: 0;
    border: none;
    outline: none;
    box-shadow: none;
    background: transparent;
    font-size: 0.875rem;
    line-height: 1.375rem;
    color: ${y("--privy-color-foreground")};
    appearance: none;
    cursor: pointer;
  }

  &&:focus,
  &&:focus-visible {
    outline: none;
    box-shadow: none;
  }
`,hs=g.span`
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.375rem;
  color: ${y("--privy-color-error")};
`,_d=[{code:"AL",name:"Alabama"},{code:"AK",name:"Alaska"},{code:"AS",name:"American Samoa"},{code:"AZ",name:"Arizona"},{code:"AR",name:"Arkansas"},{code:"CA",name:"California"},{code:"CO",name:"Colorado"},{code:"CT",name:"Connecticut"},{code:"DE",name:"Delaware"},{code:"DC",name:"District of Columbia"},{code:"FL",name:"Florida"},{code:"GA",name:"Georgia"},{code:"GU",name:"Guam"},{code:"HI",name:"Hawaii"},{code:"ID",name:"Idaho"},{code:"IL",name:"Illinois"},{code:"IN",name:"Indiana"},{code:"IA",name:"Iowa"},{code:"KS",name:"Kansas"},{code:"KY",name:"Kentucky"},{code:"LA",name:"Louisiana"},{code:"ME",name:"Maine"},{code:"MD",name:"Maryland"},{code:"MA",name:"Massachusetts"},{code:"MI",name:"Michigan"},{code:"MN",name:"Minnesota"},{code:"MS",name:"Mississippi"},{code:"MO",name:"Missouri"},{code:"MT",name:"Montana"},{code:"NE",name:"Nebraska"},{code:"NV",name:"Nevada"},{code:"NH",name:"New Hampshire"},{code:"NJ",name:"New Jersey"},{code:"NM",name:"New Mexico"},{code:"NY",name:"New York"},{code:"NC",name:"North Carolina"},{code:"ND",name:"North Dakota"},{code:"MP",name:"Northern Mariana Islands"},{code:"OH",name:"Ohio"},{code:"OK",name:"Oklahoma"},{code:"OR",name:"Oregon"},{code:"PA",name:"Pennsylvania"},{code:"PR",name:"Puerto Rico"},{code:"RI",name:"Rhode Island"},{code:"SC",name:"South Carolina"},{code:"SD",name:"South Dakota"},{code:"TN",name:"Tennessee"},{code:"TX",name:"Texas"},{code:"UM",name:"United States Minor Outlying Islands"},{code:"UT",name:"Utah"},{code:"VT",name:"Vermont"},{code:"VI",name:"Virgin Islands, U.S."},{code:"VA",name:"Virginia"},{code:"WA",name:"Washington"},{code:"WV",name:"West Virginia"},{code:"WI",name:"Wisconsin"},{code:"WY",name:"Wyoming"}],Sd=({page:e,draft:t,errors:r,onChange:o,onContinue:a,onBack:s,onClose:c})=>{let u=Dd[e],m=E=>r[E],v=(0,M.useRef)(!1);(0,M.useEffect)((()=>{if(!v.current)return;v.current=!1;let E=Ut(e).find((O=>r[O]));E&&document.getElementById(Fe(E))?.focus()}),[r,e]);let h=()=>{v.current=!0,a()},b=(E,O,z={})=>(0,i.jsx)(Ad,{field:E,label:O,value:String(t[E]),error:m(E),onChange:ie=>o({[E]:ie}),...z},E),N=(E,O,z)=>(0,i.jsx)(jt,{id:Fe(E),label:O,hint:z.hint,error:m(E),children:ie=>(0,i.jsx)(ls,{id:Fe(E),value:String(t[E]),options:z.options,onChange:ge=>o({[E]:ge}),placeholder:z.placeholder??"Select",hasError:!!m(E),describedBy:ie})},E),Z=(()=>{switch(e){case"about-you":return[b("firstName","First name",{autoComplete:"given-name"}),b("lastName","Last name",{autoComplete:"family-name"}),b("dateOfBirth","Date of birth",{hint:"MM/DD/YYYY. You must be 18 or older.",placeholder:"MM/DD/YYYY",inputMode:"numeric",format:ta})];case"contact":return[b("email","Email",{type:"email",autoComplete:"email",inputMode:"email"}),(0,i.jsx)(kd,{country:t.phoneCountry,number:t.phoneNumber,error:m("phoneNumber"),onChange:o},"phoneNumber")];case"address":return[(0,i.jsx)(jt,{id:Fe("country"),label:"Country",children:()=>(0,i.jsx)(ls,{id:Fe("country"),value:"US",options:[{value:"US",label:"United States"}],onChange:()=>{},hasError:!1})},"country"),b("streetLine1","Street address",{autoComplete:"address-line1"}),b("streetLine2","Street address line 2",{optional:!0,autoComplete:"address-line2"}),b("city","City",{autoComplete:"address-level2"}),N("subdivision","State or territory",{options:_d.map((E=>({value:E.code,label:E.name})))}),b("postalCode","Postal code",{autoComplete:"postal-code"})];case"identification":return[b("idNumber","Social Security number",{hint:"Encrypted and shared only with WisdomTree.",inputMode:"numeric",secret:!0,format:E=>E.replace(/\D/g,"").slice(0,9),display:$d})];default:return[]}})();return(0,i.jsx)(j,{showBack:!0,onBack:s,showClose:!0,onClose:c,step:Bn(e),icon:u.icon,title:u.title,subtitle:u.subtitle,primaryCta:{label:"Continue",onClick:h},children:(0,i.jsxs)(Nd,{noValidate:!0,onSubmit:E=>{E.preventDefault(),h()},children:[Z,(0,i.jsx)(Id,{type:"submit",tabIndex:-1,"aria-hidden":"true"})]})})},Ad=({field:e,label:t,value:r,error:o,onChange:a,hint:s,optional:c,placeholder:u,type:m="text",inputMode:v="text",autoComplete:h="off",secret:b,format:N,display:Z})=>{let[E,O]=(0,M.useState)(!1),z=Z?Z(r):r;return(0,i.jsx)(jt,{id:Fe(e),label:t,optional:c,hint:s,error:o,children:ie=>(0,i.jsx)(xr,{$hasError:!!o,children:(0,i.jsx)(Wn,{id:Fe(e),type:m,inputMode:v,autoComplete:b?"off":h,placeholder:u,value:b&&!E?xd(z):z,onChange:ge=>a(N?N(ge.target.value):ge.target.value),onFocus:()=>O(!0),onBlur:()=>O(!1),"aria-invalid":!!o,"aria-describedby":ie})})})},kd=({country:e,number:t,error:r,onChange:o})=>(0,i.jsx)(jt,{id:Fe("phoneNumber"),label:"Phone number",error:r,children:a=>(0,i.jsxs)(xr,{$hasError:!!r,children:[(0,i.jsxs)(Rd,{children:[(0,i.jsx)(Od,{"aria-hidden":"true",children:e}),(0,i.jsx)(It,{size:20,strokeWidth:2,"aria-hidden":"true"}),(0,i.jsx)(vi,{"aria-label":"Phone country code",value:e,onChange:s=>{let c=To.find((({code:u})=>u===s.target.value));c&&o({phoneCountry:c.code})}})]}),(0,i.jsxs)(Ld,{children:[(0,i.jsx)(Pd,{"aria-hidden":"true",children:`+${go(e)} `}),(0,i.jsx)(Wn,{id:Fe("phoneNumber"),type:"tel",inputMode:"tel",autoComplete:"tel-national",value:t,onChange:s=>o({phoneNumber:Ed({value:s.target.value,number:t,country:e})}),"aria-invalid":!!r,"aria-describedby":a})]})]})}),Ed=({value:e,number:t,country:r})=>e.replace(/\D/g,"")===t.replace(/\D/g,"")?e:sr(r).input(e),Dd={"about-you":{icon:di,title:"Tell us about yourself",subtitle:"Enter your name exactly as it appears on your government ID."},contact:{icon:li,title:"How can WisdomTree reach you?",subtitle:"WisdomTree requires these to open your account and may use them to contact you about it."},address:{icon:ai,title:"What is your home address?",subtitle:"Use the address where you live. PO boxes are not accepted."},identification:{icon:ui,title:"What is your Social Security number?",subtitle:"WisdomTree uses this to verify your identity and report your dividends to the IRS."}},Fe=e=>`tmmf-kyc-${e}`,xd=e=>e.replace(/\w(?=(?:\W*\w){4})/g,"\u2022"),$d=e=>[e.slice(0,3),e.slice(3,5),e.slice(5,9)].filter(Boolean).join("-"),Nd=g.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
`,Id=g.button`
  display: none;
`,Rd=g.div`
  position: relative;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.25rem;

  > svg {
    flex-shrink: 0;
    color: ${y("--privy-color-icon-muted")};
    pointer-events: none;
  }

  && > select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    appearance: none;
    cursor: pointer;
  }
`,Od=g.span`
  font-size: 1rem;
  line-height: 1.5rem;
  color: ${y("--privy-color-foreground")};
`,Ld=g.div`
  display: flex;
  flex: 1;
  align-items: center;
  min-width: 0;
`,Pd=g.span`
  flex-shrink: 0;
  /* Keeps the trailing space, which separates the calling code from the number. */
  white-space: pre;
  font-size: 1rem;
  line-height: 1.5rem;
  color: ${y("--privy-color-foreground")};
`,Md=({name:e,value:t,checked:r,onSelect:o,title:a})=>(0,i.jsxs)(Bd,{$state:r?"checked":"unchecked",children:[(0,i.jsx)(Wd,{type:"radio",name:e,value:t,checked:r,onChange:o}),(0,i.jsx)(Yd,{children:a})]}),Ud=g.div.attrs({role:"radiogroup"})`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
`,Fd={checked:Kr`
    border-color: ${y("--privy-color-border-interactive")};
    background-color: ${y("--privy-color-info-bg")};
    color: ${y("--privy-color-foreground-interactive")};
  `,unchecked:Kr`
    border-color: ${y("--privy-color-border-default")};
    background-color: ${y("--privy-color-background")};
    color: ${y("--privy-color-foreground")};
  `},zd={checked:y("--privy-color-info-bg-hover"),unchecked:y("--privy-color-background-hover")},Bd=g.label`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 100%;
    min-height: 3.5rem;
    padding: 0 1rem;
    border: 1px solid;
    border-radius: ${y("--privy-border-radius-xs")};
    cursor: pointer;
    transition:
      background-color 200ms ease,
      border-color 200ms ease;
    ${({$state:e})=>Fd[e]}
  }

  &:hover {
    background-color: ${({$state:e})=>zd[e]};
  }

  &:has(input:focus-visible) {
    box-shadow: ${y("--privy-shadow-focus-ring")};
  }
`,Wd=g.input`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`,Yd=g.span`
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5rem;
  text-align: center;
`,cs="Where does your money come from?",Hd=({sourceOfFunds:e,error:t,onSelect:r,onContinue:o,onBack:a,onClose:s})=>(0,i.jsx)(j,{showBack:!0,onBack:a,showClose:!0,onClose:s,step:Bn("sourceOfFunds"),icon:mi,title:cs,subtitle:"Choose the main source. WisdomTree uses this to meet anti-money laundering rules.",primaryCta:{label:"Continue",onClick:o},children:(0,i.jsxs)(Re,{children:[(0,i.jsx)(Ud,{"aria-label":cs,children:Qi.map((c=>(0,i.jsx)(Md,{name:"tmmf-source-of-funds",value:c.value,checked:e===c.value,onSelect:()=>r(c.value),title:c.label},c.value)))}),t?(0,i.jsx)(hs,{role:"alert",children:t}):null]})}),Gd=({id:e,label:t,hint:r,value:o,onChange:a,suffix:s,decimals:c,error:u,autoFocus:m})=>{let{inputRef:v,displayValue:h,handleChange:b}=Vd({value:o,onChange:a,decimals:c});return(0,i.jsx)(jt,{id:e,label:t,hint:r,error:u,children:N=>(0,i.jsxs)(Kd,{$hasError:!!u,children:[(0,i.jsx)(Wn,{ref:v,id:e,type:"text",inputMode:"decimal",autoComplete:"off",placeholder:"0.00",value:h,onChange:b,autoFocus:m,"aria-invalid":!!u,"aria-describedby":N}),(0,i.jsx)(Zd,{"aria-hidden":"true",children:s})]})})},Vd=({value:e,onChange:t,decimals:r})=>{let o=(0,M.useRef)(null),a=(0,M.useRef)(null),s=jd(e);return(0,M.useLayoutEffect)((()=>{let c=o.current,u=a.current;if(a.current=null,!c||u===null||c.ownerDocument.activeElement!==c)return;let m=qd(s,u);c.setSelectionRange(m,m)})),{inputRef:o,displayValue:s,handleChange:c=>{let{value:u,selectionStart:m}=c.target;a.current=Xd(u.slice(0,m??u.length)),t(Ti(u,r))}}},jd=e=>{let[t="",...r]=e.split("."),o=t.replace(/\B(?=(\d{3})+(?!\d))/g,",");return r.length>0?`${o}.${r.join("")}`:o},Xd=e=>e.replace(/[^\d.]/g,"").length,qd=(e,t)=>{let r=0;for(let o=0;o<e.length;o++){if(r===t)return o;/[\d.]/.test(e.charAt(o))&&r++}return e.length},Kd=g(xr)`
  gap: 1.5rem;
  padding-right: 0.5rem;
`,Zd=g.span`
  flex-shrink: 0;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
  color: ${y("--privy-color-foreground")};
`,gs=({fee:e,asset:t,estimate:r,onInfo:o})=>{let a=e.value??(r===null?I:`${he(r)} ${t}`);return(0,i.jsx)(ee,{label:e.label,value:e.positive?(0,i.jsx)(Jd,{children:a}):a,onInfo:o,infoLabel:`About ${e.info.title}`})},Jd=g.span`
  color: ${y("--privy-color-success-dark")};
`,ys=({paidTo:e,onInfo:t})=>(0,i.jsxs)(Qd,{children:[(0,i.jsx)(em,{children:e.label}),(0,i.jsx)(tm,{type:"button","aria-label":`About ${e.label}`,onClick:()=>t(e.info),children:(0,i.jsx)(Rt,{size:16,strokeWidth:1.5,absoluteStrokeWidth:!0,"aria-hidden":"true"})})]}),Qd=g.div`
  display: flex;
  align-items: center;
  gap: 0.375rem;
`,em=g.span`
  && {
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.375rem;
    color: ${y("--privy-color-foreground-2")};
    text-align: left;
  }
`,tm=g.button`
  && {
    display: flex;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: ${y("--privy-border-radius-full")};
    background: none;
    color: ${y("--privy-color-icon-muted")};
    cursor: pointer;
  }

  &&:hover {
    color: ${y("--privy-color-icon-muted-hover")};
  }

  &&:focus-visible {
    box-shadow: ${y("--privy-shadow-focus-ring")};
  }
`,rm=({copy:e,side:t,orderType:r,amount:o,available:a,navUsd:s,tradeTerms:c,minimumAmount:u,onAmountChange:m,onOrderTypeChange:v,onReview:h,onRetryBalance:b,onBack:N,onClose:Z})=>{let{infoSheet:E,showInfo:O}=Fn();if(E)return E;let{fee:z}=e,ie=Pi({amount:o,available:a,asset:e.sendAsset,minimum:u}),ge=a.status==="ready"?fn(a.value):I,Oe=a.status==="error",ce=bn({tradeTerms:c,side:t,orderType:r}),ye=gn({side:t,orderType:r,amount:o,navUsd:s,terms:ce});return(0,i.jsx)(j,{showBack:!0,onBack:N,showClose:!0,onClose:Z,icon:e.icon,title:e.amount.title,subtitle:e.amount.subtitle,primaryCta:Oe?{label:"Try again",onClick:b}:{label:e.amount.cta,onClick:h,disabled:!hn({amount:o,available:a,minimum:u})},children:(0,i.jsxs)(Re,{children:[(0,i.jsx)(Gd,{id:"tmmf-trade-amount",label:"Amount",hint:`Balance: ${ge} ${e.sendAsset}`,value:o,onChange:m,suffix:e.sendAsset,decimals:Li,error:ie,autoFocus:!0}),Oe?(0,i.jsx)(yi,{role:"alert",children:"We could not read your balance. Try again."}):null,(0,i.jsxs)(at,{children:[z?(0,i.jsx)(gs,{fee:z,asset:e.receiveAsset,estimate:yn({side:t,orderType:r,amount:o,navUsd:s,terms:ce}),onInfo:()=>O(z.info)}):null,(0,i.jsx)(ee,{label:"You receive",value:ye===null?I:`${he(ye)} ${e.receiveAsset}`,onInfo:()=>O(e.info.receive)})]}),(0,i.jsxs)(nm,{children:[(0,i.jsxs)(om,{children:[(0,i.jsx)(im,{children:e.amount.instantLabel}),(0,i.jsx)(am,{children:e.amount.instantDescription})]}),(0,i.jsx)(_i,{checked:r==="secondary",onChange:re=>v(re?"secondary":"primary"),"aria-label":e.amount.instantLabel})]}),(0,i.jsx)(ys,{paidTo:e.paidTo,onInfo:O}),(0,i.jsx)(vr,{collapsible:e.collapsibleDisclosures})]})})},nm=g.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.25rem 0;
  text-align: left;
`,om=g.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`,im=g.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  color: ${y("--privy-color-foreground")};
`,am=g.span`
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.125rem;
  color: ${y("--privy-color-foreground-2")};
`,sm=({copy:e,side:t,orderType:r,amount:o,navUsd:a,tradeTerms:s,navDate:c,onConfirm:u,onBack:m,onClose:v})=>{let{infoSheet:h,showInfo:b}=Fn();if(h)return h;let{fee:N}=e,Z=he(o),E=e.info.send,O=bn({tradeTerms:s,side:t,orderType:r}),z=gn({side:t,orderType:r,amount:o,navUsd:a,terms:O});return(0,i.jsx)(j,{showBack:!0,onBack:m,showClose:!0,onClose:v,icon:Qr,title:e.confirm.title,subtitle:e.confirm.subtitle,primaryCta:{label:e.confirm.cta,onClick:u},children:(0,i.jsxs)(Re,{children:[(0,i.jsxs)(at,{children:[(0,i.jsx)(ee,{label:e.confirm.sendLabel,value:`${Z} ${e.sendAsset}`,onInfo:E?()=>b(E(Z)):void 0}),(0,i.jsx)(ee,{label:"NAV per share",value:a?ot(a):I,onInfo:()=>b(e.info.nav(c))}),N?(0,i.jsx)(gs,{fee:N,asset:e.receiveAsset,estimate:yn({side:t,orderType:r,amount:o,navUsd:a,terms:O}),onInfo:()=>b(N.info)}):null,(0,i.jsx)(ee,{label:"Settles",value:e.confirm.settles,onInfo:()=>b(e.info.settles)}),(0,i.jsx)(ee,{label:"You receive",value:z===null?I:`${he(z)} ${e.receiveAsset}`,onInfo:()=>b(e.info.receive)})]}),(0,i.jsx)(qe,{$align:t==="buy"&&r==="primary"?"center":"left",children:e.confirm.disclosure}),e.confirm.showPaidTo?(0,i.jsx)(ys,{paidTo:e.paidTo,onInfo:b}):null,(0,i.jsx)(vr,{confirmButtonLabel:e.confirm.cta,collapsible:e.collapsibleDisclosures})]})})},bs=({copy:e,orderFailed:t,onRetry:r,onClose:o})=>{let a=t?e.error.failed:e.error.notPlaced;return(0,i.jsx)(j,{showClose:!0,onClose:o,icon:Ot,iconVariant:"error",title:a.title,subtitle:a.subtitle,primaryCta:{label:"Try again",onClick:r},secondaryCta:{label:"Close",onClick:o}})},vs=({copy:e,navUsd:t,amount:r,order:o,heading:a,onBack:s,onDone:c,onClose:u})=>{let m=Bt(o,{navUsd:t}),v=m.received??m.expectedDelivery,h=v?he(v):null;return(0,i.jsx)(j,{showBack:!!s,onBack:s,showClose:!0,onClose:u,icon:e.icon,title:a?.title??e.pending.title,subtitle:a?.subtitle??e.pending.subtitle,primaryCta:{label:"Done",onClick:c},children:(0,i.jsx)(zn,{items:[{title:e.pending.sentTitle,description:e.pending.sentDescription(r?he(r):I),status:m.sent?"complete":"incomplete"},{title:e.pending.settleTitle,description:e.pending.settleDescription,status:m.settled?"complete":"incomplete"},{title:e.pending.deliveredTitle,description:e.pending.deliveredDescription(h),status:m.delivered?"complete":"incomplete"}]})})},lm=({copy:e})=>(0,i.jsx)(j,{showClose:!1,icon:(0,i.jsx)(br,{}),iconVariant:"logo",title:e.submitting.title,subtitle:e.submitting.subtitle}),Ts=({copy:e,amount:t,order:r,apy:o,available:a,onViewBalance:s,onDone:c})=>{let{infoSheet:u,showInfo:m}=Fn();if(u)return u;let{received:v}=Bt(r),h=v?he(v):null;return(0,i.jsx)(j,{showClose:!0,onClose:c,icon:en,iconVariant:"success",title:e.success.title,subtitle:e.success.subtitle({sent:he(t),received:h}),primaryCta:s?{label:"View balance",onClick:s}:{label:"Done",onClick:c},secondaryCta:s?{label:"Done",onClick:c}:void 0,children:(0,i.jsxs)(Re,{children:[(0,i.jsxs)(at,{children:[(0,i.jsx)(ee,{label:e.success.sentLabel,value:`${he(t)} ${e.sendAsset}`}),(0,i.jsx)(ee,{label:e.success.receivedLabel,value:h?`${h} ${e.receiveAsset}`:I}),e.success.lastRow==="apy"?(0,i.jsx)(ee,{label:"Current APY",value:o??I,onInfo:()=>m(e.info.apy)}):(0,i.jsx)(ee,{label:"Remaining balance",value:a.status==="ready"?`${he(Fi(a.value,t))} ${e.sendAsset}`:I})]}),(0,i.jsx)(vr,{collapsible:e.collapsibleDisclosures})]})})},cm=()=>{},Un=0,um=e=>({email:e?.email?.address??e?.google?.email??e?.apple?.email,phone:e?.phone?.number}),Dr=e=>dr(e?.seven_day_effective_yield),dm=({state:e,target:t,signUpProgress:r,trade:o,balance:a,fundDetails:s,kycDraft:c,kycAgreements:u,kycContact:m,appName:v,onClose:h})=>mr(e)?(0,i.jsx)(pm,{state:e,fund:t.fund,trade:o,fundDetails:s,onBackToBalance:a?Yt:void 0,onClose:h}):hm(e)?(0,i.jsx)(fm,{state:e,fund:t.fund,balance:a??{status:"loading"},fundDetails:s,onBackToBalance:a?Yt:void 0,onClose:h}):(0,i.jsx)(mm,{state:e,signUpProgress:r,fundDetails:s,kycDraft:c,kycAgreements:u,kycContact:m,appName:v,onClose:h}),mm=({state:e,signUpProgress:t,fundDetails:r,kycDraft:o,kycAgreements:a,kycContact:s,appName:c,onClose:u})=>{let m=(0,i.jsx)(pd,{agreements:a,onRetryAgreements:()=>{fs()},readAgreementText:gd,onContinue:()=>oa(s),onBack:pr,onClose:u});switch(e.step){case"sign-up-intro":return(0,i.jsx)(id,{apy:Dr(r),sevenDayApy:dr(r?.seven_day_yield),onContinue:ra,onClose:u});case"sign-up-requirements":return m;case"sign-up-form":return o?(0,i.jsx)(Sd,{page:e.page,draft:o,errors:e.errors,onChange:Cn,onContinue:()=>ia(),onBack:pr,onClose:u}):m;case"sign-up-source-of-funds":return(0,i.jsx)(Hd,{sourceOfFunds:o?.sourceOfFunds??null,error:e.error,onSelect:aa,onContinue:()=>sa(),onBack:pr,onClose:u});case"sign-up-in-review":return(0,i.jsx)(od,{appName:c,progress:t,onDone:u});case"sign-up-approved":return(0,i.jsx)(Vu,{apy:Dr(r),onBuy:()=>Wt("buy"),onClose:u});case"sign-up-not-approved":return(0,i.jsx)(sd,{reasons:e.reasons,onClose:u});case"sign-up-action-required":return(0,i.jsx)(Gu,{onClose:u});case"sign-up-loading":return(0,i.jsx)(ss,{reason:"loading",onClose:u});case"sign-up-submitting":return(0,i.jsx)(ss,{reason:"submitting",onClose:u});case"sign-up-error":return(0,i.jsx)(ju,{failed:e.retry,error:e.error,onRetry:ca,onEditDetails:e.retry==="submit"?la:void 0,onClose:u});default:return null}},pm=({state:e,fund:t,trade:r,fundDetails:o,onBackToBalance:a,onClose:s})=>{let c=kn({side:e.side,orderType:e.orderType,fund:t,fundDetails:o,order:"order"in e?e.order:null});switch(e.step){case"trade-amount":return(0,i.jsx)(rm,{copy:c,side:e.side,orderType:e.orderType,amount:e.amount,available:r.available,navUsd:o?.nav_usd??null,tradeTerms:o?.trade_terms??null,minimumAmount:pn({side:e.side,fundDetails:o}),onAmountChange:Wi,onOrderTypeChange:zi,onReview:Yi,onRetryBalance:Bi,onBack:a??s,onClose:s});case"trade-confirm":return(0,i.jsx)(sm,{copy:c,side:e.side,orderType:e.orderType,amount:e.amount,navUsd:o?.nav_usd??null,tradeTerms:o?.trade_terms??null,navDate:o?.nav_date??null,onConfirm:()=>{Hi()},onBack:Vi,onClose:s});case"trade-submitting":return(0,i.jsx)(lm,{copy:c});case"trade-pending":return(0,i.jsx)(vs,{copy:c,navUsd:o?.nav_usd??null,amount:e.amount,order:e.order,onDone:s,onClose:s});case"trade-success":return(0,i.jsx)(Ts,{copy:c,amount:e.amount,order:e.order,apy:Dr(o),available:r.available,onViewBalance:ji,onDone:s});case"trade-error":return(0,i.jsx)(bs,{copy:c,orderFailed:e.error instanceof Mt&&e.error.order.status==="failed",onRetry:Gi,onClose:s});default:return null}},fm=({state:e,fund:t,balance:r,fundDetails:o,onBackToBalance:a,onClose:s})=>{switch(e.step){case"balance":return(0,i.jsx)(Iu,{balance:r,fund:t,sevenDayYield:o?.seven_day_yield??null,distributionSchedule:o?.distribution_schedule??null,onBuy:()=>Wt("buy"),onSell:()=>Wt("sell"),onShowDividends:Xi,onCheckStatus:c=>{qi(c)},onRetry:()=>{wn()},onClose:s});case"balance-dividends":return(0,i.jsx)(Wu,{position:r.status==="ready"?r.value:null,fund:t,sevenDayYield:o?.seven_day_yield??null,distributionSchedule:o?.distribution_schedule??null,onDone:Yt,onBack:Yt,onClose:s});case"order-status":{let{order:c}=e,u=Dn(c,t),m=c.requested.amount;return c.status==="succeeded"?(0,i.jsx)(Ts,{copy:u,amount:m,order:c,apy:Dr(o),available:{status:"loading"},onViewBalance:a,onDone:a??s}):c.status==="rejected"||c.status==="failed"?(0,i.jsx)(bs,{copy:u,orderFailed:c.status==="failed",onRetry:()=>Wt(c.type==="tmmf_deposit"?"buy":"sell"),onClose:s}):(0,i.jsx)(vs,{copy:u,navUsd:o?.nav_usd??null,amount:m,order:c,heading:{title:u.status.title,subtitle:u.status.subtitle(So({unixSeconds:Date.parse(c.created_at)/1e3}))},onBack:a,onDone:a??s,onClose:s})}default:return null}},hm=e=>e.step==="balance"||e.step==="balance-dividends"||e.step==="order-status",gp={component:()=>{let{onUserCloseViaDialogOrKeybindRef:e}=Do(),t=Ee(),r=Eo(),{user:o}=xo(),a=t?.close,s=(0,M.useRef)(t?.flowId);s.current=t?.flowId;let c=!(t&&(v=t.state,v.step==="trade-submitting"||v.step==="sign-up-submitting")),u=(0,M.useRef)(null),m=(0,M.useCallback)((O=>{u.current=O}),[]);var v;(0,M.useEffect)((()=>{e.current=a?c?()=>u.current?u.current():a?.():cm:null}),[e,a,c]),(0,M.useEffect)((()=>(Un+=1,()=>{Un-=1;let O=s.current;setTimeout((()=>{let z=Ee.getState();Un===0&&z&&z.flowId===O&&z.close()}),0)})),[]);let h=t?.state.step,b=t?.state.step==="sign-up-form"?t.state.page:null;(0,M.useEffect)((()=>{let O=document.getElementById("privy-modal-content");O&&(O.scrollTop=0)}),[t?.flowId,h,b]);let N=t?.flowId,Z=t?.state.step==="sign-up-in-review";(0,M.useEffect)((()=>{if(!Z)return;let O=new AbortController;return da(O.signal),()=>O.abort()}),[N,Z]);let E=!!t&&hr(t.state)&&fr(t.state,t.kycDraft).step==="sign-up-requirements";return(0,M.useEffect)((()=>{E&&fs()}),[N,E]),t?t.fundLoading||t.state.step==="trade-amount"&&t.trade.available.status==="loading"?(0,i.jsx)(ms,{onClose:t.close}):(0,i.jsx)(us.Provider,{value:m,children:(0,i.jsx)(dm,{state:t.state,target:t.target,signUpProgress:t.signUpProgress,trade:t.trade,balance:t.balance,fundDetails:t.fundDetails,kycDraft:t.kycDraft,kycAgreements:t.kycAgreements??{status:"loading"},kycContact:um(o),appName:r.name,onClose:t.close})}):null}};export{gp as default};
