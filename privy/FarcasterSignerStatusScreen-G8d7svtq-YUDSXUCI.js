import{a as O}from"./chunk-IXXH3YHX.js";import{a as I}from"./chunk-FHR2JL5C.js";import{a as g}from"./chunk-2QQWHDGX.js";import{a as T}from"./chunk-LI5EMLLP.js";import{a as F}from"./chunk-HJQLWOOJ.js";import"./chunk-M2ARGZVD.js";import"./chunk-OC6Z3QLF.js";import"./chunk-LQRJ23PD.js";import"./chunk-RX72V2DT.js";import{b as o,f as C}from"./chunk-QBUEML6I.js";import"./chunk-5MUG46MK.js";import{a as D}from"./chunk-QEZ2LMY2.js";import"./chunk-AVUP2O3G.js";import"./chunk-2EZX5TQM.js";import"./chunk-2YVPDBKU.js";import"./chunk-V7ZFJROL.js";import"./chunk-QCZJZLKO.js";import{Ya as x,mb as S,qb as b}from"./chunk-QCFBSIPC.js";import"./chunk-7UYL7WT2.js";import{a as L,b as M}from"./chunk-WSSGS5CQ.js";import"./chunk-DXGHC6L6.js";import"./chunk-CFXMYNGS.js";import"./chunk-77AJP43W.js";import"./chunk-QVY6G2G4.js";import"./chunk-O7ANOSJU.js";import"./chunk-SLU2OREQ.js";import"./chunk-3YYZTUM4.js";import"./chunk-SX5XDJ6Q.js";import"./chunk-QLKITT4D.js";import"./chunk-LDF5NJWC.js";import"./chunk-CRYEON5K.js";import"./chunk-ZZD4CG3E.js";import"./chunk-3L345DWY.js";import"./chunk-JPS6TK3E.js";import"./chunk-AYTPH6AG.js";import{e as y}from"./chunk-KL2DZ7E2.js";var e=y(M(),1),r=y(L(),1),d=y(D(),1);var j="#8a63d2",N=({appName:m,loading:f,success:u,errorMessage:a,connectUri:t,onBack:s,onClose:n,onOpenFarcaster:i})=>(0,e.jsx)(F,d.isMobile||f?d.isIOS?{title:a?a.message:"Add a signer to Farcaster",subtitle:a?a.detail:`This will allow ${m} to add casts, likes, follows, and more on your behalf.`,icon:g,iconVariant:"loading",iconLoadingStatus:{success:u,fail:!!a},primaryCta:t&&i?{label:"Open Farcaster app",onClick:i}:void 0,onBack:s,onClose:n,watermark:!0}:{title:a?a.message:"Requesting signer from Farcaster",subtitle:a?a.detail:"This should only take a moment",icon:g,iconVariant:"loading",iconLoadingStatus:{success:u,fail:!!a},onBack:s,onClose:n,watermark:!0,children:t&&d.isMobile&&(0,e.jsx)(P,{children:(0,e.jsx)(I,{text:"Take me to Farcaster",url:t,color:j})})}:{title:"Add a signer to Farcaster",subtitle:`This will allow ${m} to add casts, likes, follows, and more on your behalf.`,onBack:s,onClose:n,watermark:!0,children:(0,e.jsxs)(R,{children:[(0,e.jsx)(V,{children:t?(0,e.jsx)(T,{url:t,size:275,squareLogoElement:g}):(0,e.jsx)($,{children:(0,e.jsx)(C,{})})}),(0,e.jsxs)(z,{children:[(0,e.jsx)(U,{children:"Or copy this link and paste it into a phone browser to open the Farcaster app."}),t&&(0,e.jsx)(O,{text:t,itemName:"link",color:j})]})]})}),P=o.div`
  margin-top: 24px;
`,R=o.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`,V=o.div`
  padding: 24px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 275px;
`,z=o.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,U=o.div`
  font-size: 0.875rem;
  text-align: center;
  color: var(--privy-color-foreground-2);
`,$=o.div`
  position: relative;
  width: 82px;
  height: 82px;
`,ee={component:()=>{let{lastScreen:m,navigateBack:f,data:u}=b(),a=S(),{requestFarcasterSignerStatus:t,closePrivyModal:s}=x(),[n,i]=(0,r.useState)(void 0),[q,w]=(0,r.useState)(!1),[B,k]=(0,r.useState)(!1),h=(0,r.useRef)([]),c=u?.farcasterSigner;(0,r.useEffect)((()=>{let _=Date.now(),l=setInterval((async()=>{if(!c?.public_key)return clearInterval(l),void i({retryable:!0,message:"Connect failed",detail:"Something went wrong. Please try again."});c.status==="approved"&&(clearInterval(l),w(!1),k(!0),h.current.push(setTimeout((()=>s({shouldCallAuthOnSuccess:!1,isSuccess:!0})),1400)));let p=await t(c?.public_key),A=Date.now()-_;p.status==="approved"?(clearInterval(l),w(!1),k(!0),h.current.push(setTimeout((()=>s({shouldCallAuthOnSuccess:!1,isSuccess:!0})),1400))):A>3e5?(clearInterval(l),i({retryable:!0,message:"Connect failed",detail:"The request timed out. Try again."})):p.status==="revoked"&&(clearInterval(l),i({retryable:!0,message:"Request rejected",detail:"The request was rejected. Please try again."}))}),2e3);return()=>{clearInterval(l),h.current.forEach((p=>clearTimeout(p)))}}),[]);let v=c?.status==="pending_approval"?c.signer_approval_url:void 0;return(0,e.jsx)(N,{appName:a.name,loading:q,success:B,errorMessage:n,connectUri:v,onBack:m?f:void 0,onClose:()=>s(),onOpenFarcaster:()=>{v&&(window.location.href=v)}})}};export{ee as FarcasterSignerStatusScreen,N as FarcasterSignerStatusView,ee as default};
