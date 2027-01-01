import{a as he}from"./chunk-KRG7FRQM.js";import{a as Me}from"./chunk-7J5WK4ZC.js";import{a as Ce}from"./chunk-F6OLQ7RF.js";import{a as ce}from"./chunk-7ISG3MYY.js";import{a as Ae}from"./chunk-YRLC3O62.js";import{a as k}from"./chunk-WFNTKV26.js";import{a as oe,b as we}from"./chunk-LVJ3WYXV.js";import{a as Te}from"./chunk-MAAXXUWM.js";import{b as ke}from"./chunk-JGWY5GL2.js";import{a as se}from"./chunk-SNFCWBI6.js";import{a as de}from"./chunk-UM7N7CFJ.js";import{b as Se}from"./chunk-5QVW2WIN.js";import{a as ae}from"./chunk-OQLTUFPT.js";import{a as P}from"./chunk-OPQJYLZX.js";import{a as R,b as n,c as i,d as Ie,e as t}from"./chunk-3MNDS7V4.js";import{a as s}from"./chunk-HTUQCR2R.js";import{b as le}from"./chunk-42SZCLFY.js";import{a as tr}from"./chunk-VODZ4EUY.js";import{b as X,g as ve,i as te,j as xe,k as be,m as _}from"./chunk-LQRJ23PD.js";import{b as ie}from"./chunk-HGKI4C7Z.js";import{b as d}from"./chunk-QBUEML6I.js";import{G as re,J as fe,Ya as ye,mb as ne,na as J}from"./chunk-QCFBSIPC.js";import{a as nr,b as ir}from"./chunk-WSSGS5CQ.js";import{E as ge}from"./chunk-O7ANOSJU.js";import{e as ee}from"./chunk-KL2DZ7E2.js";var e=ee(ir(),1);var F=ee(nr(),1);var B=d(i)`
  cursor: pointer;
  display: inline-flex;
  gap: 8px;
  align-items: center;
  color: var(--privy-color-accent);
  svg {
    fill: var(--privy-color-accent);
  }
`;var Le=ee(tr(),1);var Ee=({iconUrl:l,value:h,symbol:o,usdValue:f,nftName:T,nftCount:y,decimals:c,$isLoading:a})=>{if(a)return(0,e.jsx)(Ne,{$isLoading:a});let x=h&&f&&c?(function(b,I,M){let S=parseFloat(b),p=parseFloat(M);if(S===0||p===0||Number.isNaN(S)||Number.isNaN(p))return b;let v=Math.ceil(-Math.log10(.01/(p/S))),A=Math.pow(10,v=Math.max(v=Math.min(v,I),1)),C=+(Math.floor(S*A)/A).toFixed(v).replace(/\.?0+$/,"");return Intl.NumberFormat(void 0,{maximumFractionDigits:I}).format(C)})(h,c,f):h;return(0,e.jsxs)("div",{children:[(0,e.jsxs)(Ne,{$isLoading:a,children:[l&&(0,e.jsx)(ar,{src:l,alt:"Token icon"}),y&&y>1?y+"x":void 0," ",T,x," ",o]}),f&&(0,e.jsxs)(or,{$isLoading:a,children:["$",f]})]})},Ne=d.span`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  word-break: break-all;
  text-align: right;
  display: flex;
  justify-content: flex-end;

  /**
   * @NOTE This is a code smell anti-pattern for styling components.
   * We are mixing JSX definitions with styled-components CSS definitions.
   * This is not ideal and should be refactored in the future to separate concerns.
   * This is also hard to read, as it makes it difficult to understand the structure
   * of the component and its styles by viewing the JSX.
   */

  ${le}
`,or=d.span`
  color: var(--privy-color-foreground-2);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  word-break: break-all;
  text-align: right;
  display: flex;
  justify-content: flex-end;

  ${le}
`,ar=d.img`
  height: 14px;
  width: 14px;
  margin-right: 4px;
  object-fit: contain;
`,lr=l=>{let{chain:h,transactionDetails:o,isTokenContractInfoLoading:f,symbol:T}=l,{action:y,functionName:c}=o;return(0,e.jsx)(Se,{children:(0,e.jsxs)(R,{children:[y!=="transaction"&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Action"}),(0,e.jsx)(t,{children:c})]}),c==="mint"&&"args"in o&&o.args.filter((a=>a)).map(((a,x)=>(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:`Param ${x}`}),(0,e.jsx)(t,{children:typeof a=="string"&&ge(a)?(0,e.jsx)(s,{address:a,url:h?.blockExplorers?.default?.url,showCopyIcon:!1}):a?.toString()})]},x))),c==="setApprovalForAll"&&o.operator&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Operator"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:o.operator,url:h?.blockExplorers?.default?.url,showCopyIcon:!1})})]}),c==="setApprovalForAll"&&o.approved!==void 0&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Set approval to"}),(0,e.jsx)(t,{children:o.approved?"true":"false"})]}),c==="transfer"||c==="transferWithMemo"||c==="transferFrom"||c==="safeTransferFrom"||c==="approve"?(0,e.jsxs)(e.Fragment,{children:["formattedAmount"in o&&o.formattedAmount&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Amount"}),(0,e.jsxs)(t,{$isLoading:f,children:[o.formattedAmount," ",T]})]}),"tokenId"in o&&o.tokenId&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token ID"}),(0,e.jsx)(t,{children:o.tokenId.toString()})]})]}):null,c==="safeBatchTransferFrom"&&(0,e.jsxs)(e.Fragment,{children:["amounts"in o&&o.amounts&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Amounts"}),(0,e.jsx)(t,{children:o.amounts.join(", ")})]}),"tokenIds"in o&&o.tokenIds&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token IDs"}),(0,e.jsx)(t,{children:o.tokenIds.join(", ")})]})]}),c==="approve"&&o.spender&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Spender"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:o.spender,url:h?.blockExplorers?.default?.url,showCopyIcon:!1})})]}),(c==="transferFrom"||c==="safeTransferFrom"||c==="safeBatchTransferFrom")&&o.transferFrom&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Transferring from"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:o.transferFrom,url:h?.blockExplorers?.default?.url,showCopyIcon:!1})})]}),(c==="transferFrom"||c==="safeTransferFrom"||c==="safeBatchTransferFrom")&&o.transferTo&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Transferring to"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:o.transferTo,url:h?.blockExplorers?.default?.url,showCopyIcon:!1})})]})]})})},sr=({variant:l,setPreventMaliciousTransaction:h,colorScheme:o="light",preventMaliciousTransaction:f})=>l==="warn"?(0,e.jsx)(me,{children:(0,e.jsxs)(ce,{theme:o,children:[(0,e.jsx)("span",{style:{fontWeight:"500"},children:"Warning: Suspicious transaction"}),(0,e.jsx)("br",{}),"This has been flagged as a potentially deceptive request. Approving could put your assets or funds at risk."]})}):l==="error"?(0,e.jsx)(e.Fragment,{children:(0,e.jsxs)(me,{children:[(0,e.jsx)(Me,{theme:o,children:(0,e.jsxs)("div",{children:[(0,e.jsx)("strong",{children:"This is a malicious transaction"}),(0,e.jsx)("br",{}),"This transaction transfers tokens to a known malicious address. Proceeding may result in the loss of valuable assets."]})}),(0,e.jsxs)(dr,{children:[(0,e.jsx)(Ce,{color:"var(--privy-color-error)",checked:!f,readOnly:!0,onClick:()=>h(!f)}),(0,e.jsx)("span",{children:"I understand and want to proceed anyways."})]})]})}):l==="unavailable"?(0,e.jsx)(me,{children:(0,e.jsxs)(ce,{theme:o,children:[(0,e.jsx)("span",{style:{fontWeight:"500"},children:"Transaction could not be verified"}),(0,e.jsx)("br",{}),"Security scanning is unavailable for this transaction. Review the details carefully before approving."]})}):null,me=d.div`
  margin-top: 1.5rem;
`,dr=d.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.75rem;
`,cr=({transaction:l})=>(0,e.jsx)(hr,{as:"pre","aria-label":"Raw transaction data",tabIndex:0,children:(0,Le.getBase58Decoder)().decode(l)}),hr=d(he)`
  && {
    margin-top: 1rem;
  }

  min-width: 0;
  max-width: 100%;
  overflow: auto;
  overflow-wrap: anywhere;
`,mr=({transactionRequest:l})=>(0,e.jsx)(pr,{as:"pre","aria-label":"Raw transaction data",tabIndex:0,children:JSON.stringify(l,((h,o)=>typeof o=="bigint"?o.toString():o),2)}),pr=d(he)`
  && {
    margin-top: 1rem;
  }

  min-width: 0;
  max-width: 100%;
  overflow: auto;
  overflow-wrap: anywhere;
`,ur=({transactionIndex:l,maxIndex:h})=>typeof l!="number"||h===0?"":` (${l+1} / ${h+1})`,an=({img:l,submitError:h,prepareError:o,onClose:f,action:T,title:y,subtitle:c,txValue:a,rawTransaction:x,to:b,tokenAddress:I,network:M,missingFunds:S,fee:p,from:v,cta:A,disabled:C,chain:g,isSubmitting:E,isPreparing:D,isTokenPriceLoading:V,isTokenContractInfoLoading:z,isSponsored:q,symbol:U,balance:O,onClick:W,transactionDetails:N,transactionIndex:$,maxIndex:G,onBack:H,chainName:r,validation:u,hasScanDetails:pe,setIsScanDetailsOpen:qe,preventMaliciousTransaction:Ue,setPreventMaliciousTransaction:We,tokensSent:K,tokensReceived:Q,isScanning:Je,isCancellable:Xe,functionName:_e})=>{let[Y,Ge]=(0,F.useState)(!1),{showTransactionDetails:Z,setShowTransactionDetails:He,hasMoreDetails:Ke,isErc20Ish:Qe}=(m=>{let[L,je]=(0,F.useState)(!1),j=!0,ue=!1;return(!m||m.isErc20Ish||m.action==="transaction")&&(j=!1),j&&(ue=Object.entries(m||{}).some((([er,rr])=>rr&&!["action","isErc20Ish","isNFTIsh"].includes(er)))),{showTransactionDetails:L,setShowTransactionDetails:je,hasMoreDetails:j&&ue,isErc20Ish:m?.isErc20Ish}})(N),Ye=ne(),Ze=Qe&&z||D||V||Je;return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(_,{onClose:f,backFn:H}),l&&(0,e.jsx)(Be,{children:l}),(0,e.jsxs)(de,{style:{marginTop:l?"1.5rem":0},children:[y,(0,e.jsx)(ur,{maxIndex:G,transactionIndex:$})]}),(0,e.jsx)(se,{children:c}),Y&&x&&(0,e.jsx)(mr,{transactionRequest:x}),(0,e.jsxs)(R,{style:{marginTop:"1rem",display:Y?"none":void 0},children:[a!==void 0&&BigInt(a)!==0n&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Value"}),(0,e.jsxs)(t,{children:[J({amount:BigInt(a),decimals:g?.nativeCurrency.decimals??18})," ",g?.nativeCurrency.symbol??"ETH"]})]}),(!!K[0]||Ze)&&(0,e.jsxs)(n,{children:[Q.length>0?(0,e.jsx)(i,{children:"Send"}):(0,e.jsx)(i,{children:T==="approve"?"Approval amount":"Amount"}),(0,e.jsxs)("div",{className:"flex flex-col",children:[K.length===0&&(0,e.jsx)(t,{children:"--"}),K.map(((m,L)=>(0,e.jsx)(Ee,{iconUrl:m.iconUrl,value:_e==="setApprovalForAll"?"All":m.value,usdValue:m.usdValue,symbol:m.symbol,nftName:m.nftName,nftCount:m.nftCount,decimals:m.decimals},L)))]})]}),Q.length>0&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Receive"}),(0,e.jsx)("div",{className:"flex flex-col",children:Q.map(((m,L)=>(0,e.jsx)(Ee,{iconUrl:m.iconUrl,value:m.value,usdValue:m.usdValue,symbol:m.symbol,nftName:m.nftName,nftCount:m.nftCount,decimals:m.decimals},L)))})]}),N&&"spender"in N&&N?.spender?(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Spender"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:N.spender,url:g?.blockExplorers?.default?.url})})]}):null,b&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"To"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:b,url:g?.blockExplorers?.default?.url,showCopyIcon:!0})})]}),I&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token address"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:I,url:g?.blockExplorers?.default?.url})})]}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Network"}),(0,e.jsx)(t,{children:M})]}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Estimated fee"}),(0,e.jsx)(t,{$isLoading:D||V||q===void 0,children:q?(0,e.jsxs)(Ve,{children:[(0,e.jsxs)(ze,{children:["Sponsored by ",Ye.name]}),(0,e.jsx)(oe,{height:16,width:16})]}):p})]}),Ke&&!pe&&(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(n,{className:"cursor-pointer",onClick:()=>He(!Z),children:(0,e.jsxs)(Ie,{className:"flex items-center gap-x-1",children:["Details"," ",(0,e.jsx)(ae,{style:{width:"0.75rem",marginLeft:"0.25rem",transform:Z?"rotate(180deg)":void 0}})]})}),Z&&N&&(0,e.jsx)(lr,{action:T,chain:g,transactionDetails:N,isTokenContractInfoLoading:z,symbol:U})]}),pe&&(0,e.jsx)(n,{children:(0,e.jsxs)(B,{onClick:()=>qe(!0),children:[(0,e.jsx)("span",{className:"text-color-primary",children:"Details"}),(0,e.jsx)(be,{height:"14px",width:"14px",strokeWidth:"2"})]})})]}),x&&(0,e.jsx)(n,{style:{marginTop:"0.5rem"},children:(0,e.jsx)(B,{as:"button",type:"button",onClick:()=>Ge((m=>!m)),children:Y?"View formatted":"View raw"})}),(0,e.jsx)(ie,{}),h?(0,e.jsx)(P,{style:{marginTop:"2rem"},children:h.message}):o&&$===0?(0,e.jsx)(P,{style:{marginTop:"2rem"},children:o.shortMessage??Re}):null,(0,e.jsx)(sr,{variant:u,preventMaliciousTransaction:Ue,setPreventMaliciousTransaction:We}),(0,e.jsx)(Pe,{$useSmallMargins:!(!o&&!h&&u!=="warn"&&u!=="error"&&u!=="unavailable"),address:v,balance:O,errMsg:D||o||h||!S?void 0:`Add funds on ${g?.name??r} to complete transaction.`}),(0,e.jsx)(X,{style:{marginTop:"1rem"},loading:E,disabled:C||D,onClick:W,children:A}),Xe&&(0,e.jsx)(ve,{style:{marginTop:"1rem"},onClick:f,isSubmitting:!1,children:"Not now"}),(0,e.jsx)(te,{})]})},ln=({rawTransaction:l,img:h,title:o,subtitle:f,cta:T,instructions:y,network:c,blockExplorerUrl:a,isMissingFunds:x,submitError:b,parseError:I,total:M,swap:S,transactingWalletAddress:p,fee:v,balance:A,disabled:C,isSubmitting:g,isPreparing:E,isTokenPriceLoading:D,onClick:V,onClose:z,onBack:q,isSponsored:U})=>{let O=E||D,[W,N]=(0,F.useState)(!1),[$,G]=(0,F.useState)(!1),H=ne();return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(_,{onClose:z,backFn:q}),h&&(0,e.jsx)(Be,{children:h}),(0,e.jsx)(de,{style:{marginTop:h?"1.5rem":0},children:o}),(0,e.jsx)(se,{children:f}),$&&(0,e.jsx)(cr,{transaction:l}),(0,e.jsxs)(R,{style:{marginTop:"1rem",marginBottom:".5rem",display:$?"none":void 0},children:[(M||O)&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Amount"}),(0,e.jsx)(t,{$isLoading:O,children:M})]}),S&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Swap"}),(0,e.jsx)(t,{children:S})]}),c&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Network"}),(0,e.jsx)(t,{children:c})]}),(v||O||U!==void 0)&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Estimated fee"}),(0,e.jsx)(t,{$isLoading:O,children:U&&!O?(0,e.jsxs)(Ve,{children:[(0,e.jsxs)(ze,{children:["Sponsored by ",H.name]}),(0,e.jsx)(oe,{height:16,width:16})]}):v})]})]}),(0,e.jsx)(n,{style:{display:$?"none":void 0},children:(0,e.jsxs)(B,{onClick:()=>N((r=>!r)),children:[(0,e.jsx)("span",{children:"Advanced"}),(0,e.jsx)(ae,{height:"16px",width:"16px",strokeWidth:"2",style:{transition:"all 300ms",transform:W?"rotate(180deg)":void 0}})]})}),!$&&W&&(0,e.jsx)(e.Fragment,{children:y.map(((r,u)=>r.type==="sol-transfer"?(0,e.jsxs)(w,{children:[(0,e.jsx)(n,{children:(0,e.jsxs)(k,{children:["Transfer ",r.withSeed?"with seed":""]})}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Amount"}),(0,e.jsxs)(t,{children:[J({amount:r.value,decimals:r.token.decimals})," ",r.token.symbol]})]}),!!r.toAccount&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Destination"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.toAccount,url:a})})]})]},u):r.type==="spl-transfer"?(0,e.jsxs)(w,{children:[(0,e.jsx)(n,{children:(0,e.jsxs)(k,{children:["Transfer ",r.token.symbol]})}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Amount"}),(0,e.jsx)(t,{children:r.value.toString()})]}),!!r.fromAta&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Source"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.fromAta,url:a})})]}),!!r.toAta&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Destination"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.toAta,url:a})})]}),!!r.token.address&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.token.address,url:a})})]})]},u):r.type==="ata-creation"?(0,e.jsxs)(w,{children:[(0,e.jsx)(n,{children:(0,e.jsx)(k,{children:"Create token account"})}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Program ID"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.program,url:a})})]}),!!r.owner&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Owner"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.owner,url:a})})]})]},u):r.type==="create-account"?(0,e.jsxs)(w,{children:[(0,e.jsx)(n,{children:(0,e.jsxs)(k,{children:["Create account ",r.withSeed?"with seed":""]})}),!!r.account&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Account"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.account,url:a})})]}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Amount"}),(0,e.jsxs)(t,{children:[J({amount:r.value,decimals:9})," SOL"]})]})]},u):r.type==="spl-init-account"?(0,e.jsxs)(w,{children:[(0,e.jsx)(n,{children:(0,e.jsx)(k,{children:"Initialize token account"})}),!!r.account&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Account"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.account,url:a})})]}),!!r.mint&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Mint"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.mint,url:a})})]}),!!r.owner&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Owner"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.owner,url:a})})]})]},u):r.type==="spl-close-account"?(0,e.jsxs)(w,{children:[(0,e.jsx)(n,{children:(0,e.jsx)(k,{children:"Close token account"})}),!!r.source&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Source"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.source,url:a})})]}),!!r.destination&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Destination"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.destination,url:a})})]}),!!r.owner&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Owner"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.owner,url:a})})]})]},u):r.type==="spl-sync-native"?(0,e.jsxs)(w,{children:[(0,e.jsx)(n,{children:(0,e.jsx)(k,{children:"Sync native"})}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Program ID"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.program,url:a})})]})]},u):r.type==="raydium-swap-base-input"?(0,e.jsxs)(w,{children:[(0,e.jsx)(n,{children:(0,e.jsxs)(k,{children:["Raydium swap"," ",r.tokenIn&&r.tokenOut?`${r.tokenIn.symbol} \u2192 ${r.tokenOut.symbol}`:""]})}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Amount in"}),(0,e.jsx)(t,{children:r.amountIn.toString()})]}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Minimum amount out"}),(0,e.jsx)(t,{children:r.minimumAmountOut.toString()})]}),r.mintIn&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token in"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.mintIn,url:a})})]}),r.mintOut&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token out"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.mintOut,url:a})})]})]},u):r.type==="raydium-swap-base-output"?(0,e.jsxs)(w,{children:[(0,e.jsx)(n,{children:(0,e.jsxs)(k,{children:["Raydium swap"," ",r.tokenIn&&r.tokenOut?`${r.tokenIn.symbol} \u2192 ${r.tokenOut.symbol}`:""]})}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Max amount in"}),(0,e.jsx)(t,{children:r.maxAmountIn.toString()})]}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Amount out"}),(0,e.jsx)(t,{children:r.amountOut.toString()})]}),r.mintIn&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token in"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.mintIn,url:a})})]}),r.mintOut&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token out"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.mintOut,url:a})})]})]},u):r.type==="jupiter-swap-shared-accounts-route"?(0,e.jsxs)(w,{children:[(0,e.jsx)(n,{children:(0,e.jsxs)(k,{children:["Jupiter swap"," ",r.tokenIn&&r.tokenOut?`${r.tokenIn.symbol} \u2192 ${r.tokenOut.symbol}`:""]})}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"In amount"}),(0,e.jsx)(t,{children:r.inAmount.toString()})]}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Quoted out amount"}),(0,e.jsx)(t,{children:r.quotedOutAmount.toString()})]}),r.mintIn&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token in"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.mintIn,url:a})})]}),r.mintOut&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token out"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.mintOut,url:a})})]})]},u):r.type==="jupiter-swap-exact-out-route"?(0,e.jsxs)(w,{children:[(0,e.jsx)(n,{children:(0,e.jsxs)(k,{children:["Jupiter swap"," ",r.tokenIn&&r.tokenOut?`${r.tokenIn.symbol} \u2192 ${r.tokenOut.symbol}`:""]})}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Quoted in amount"}),(0,e.jsx)(t,{children:r.quotedInAmount.toString()})]}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Amount out"}),(0,e.jsx)(t,{children:r.outAmount.toString()})]}),r.mintIn&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token in"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.mintIn,url:a})})]}),r.mintOut&&(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Token out"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.mintOut,url:a})})]})]},u):(0,e.jsxs)(w,{children:[(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Program ID"}),(0,e.jsx)(t,{children:(0,e.jsx)(s,{address:r.program,url:a})})]}),(0,e.jsxs)(n,{children:[(0,e.jsx)(i,{children:"Data"}),(0,e.jsx)(t,{children:r.discriminator})]})]},u)))}),(0,e.jsx)(n,{style:{marginTop:"0.5rem"},children:(0,e.jsx)(B,{as:"button",type:"button",onClick:()=>G((r=>!r)),children:$?"View formatted":"View raw"})}),(0,e.jsx)(ie,{}),b?(0,e.jsx)(P,{style:{marginTop:"2rem"},children:b.message}):I?(0,e.jsx)(P,{style:{marginTop:"2rem"},children:Re}):null,(0,e.jsx)(Pe,{$useSmallMargins:!(!I&&!b),title:"",address:p,balance:A,errMsg:E||I||b||!x?void 0:"Add funds on Solana to complete transaction."}),(0,e.jsx)(X,{style:{marginTop:"1rem"},loading:g,disabled:C||E,onClick:V,children:T}),(0,e.jsx)(te,{})]})},Pe=d(Ae)`
  ${l=>l.$useSmallMargins?"margin-top: 0.5rem;":"margin-top: 2rem;"}
`,w=d(R)`
  margin-top: 0.5rem;
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: var(--privy-border-radius-sm);
  padding: 0.5rem;
`,Re="There was an error preparing your transaction. Your transaction request will likely fail.",Be=d.div`
  display: flex;
  width: 100%;
  justify-content: center;
  max-height: 40px;

  > img {
    object-fit: contain;
    border-radius: var(--privy-border-radius-sm);
  }
`,Ve=d.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
`,ze=d.span`
  font-size: 14px;
  font-weight: 500;
  color: var(--privy-color-foreground);
`,$e=l=>l?.code===re.COMPLIANCE_BLOCKED,fr=()=>(0,e.jsxs)(xr,{children:[(0,e.jsx)(kr,{}),(0,e.jsx)(br,{})]}),sn=({transactionError:l,chainId:h,onClose:o,onRetry:f,chainType:T,transactionHash:y})=>{let{chains:c}=ye(),[a,x]=(0,F.useState)(!1),{errorCode:b,errorMessage:I}=((p,v)=>{if(p instanceof fe&&p.code===re.MISSING_MFA_ENROLLMENT)return{errorCode:"MFA enrollment required",errorMessage:p.message};if(v==="ethereum")return $e(p)?{errorCode:"Transaction blocked",errorMessage:p.message}:{errorCode:p.details??p.message,errorMessage:p.shortMessage};let A=p.txSignature,C=p?.transactionMessage||"Something went wrong.";if(Array.isArray(p.logs)){let g=p.logs.find((E=>/insufficient (lamports|funds)/gi.test(E)));g&&(C=g)}return{transactionHash:A,errorMessage:C}})(l,T),M=$e(l),S=(({chains:p,chainId:v,chainType:A,transactionHash:C})=>A==="ethereum"?p.find((g=>g.id===v))?.blockExplorers?.default.url??"https://etherscan.io":(function(g,E){return`https://explorer.solana.com/tx/${g}?chain=${E}`})(C||"",v))({chains:c,chainId:h,chainType:T,transactionHash:y});return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)(_,{onClose:o}),(0,e.jsxs)(gr,{children:[(0,e.jsx)(fr,{}),(0,e.jsx)(yr,{children:b}),(0,e.jsx)(vr,{children:M?"This transaction cannot be completed.":"Please try again."}),(0,e.jsxs)(De,{children:[(0,e.jsx)(Oe,{children:"Error message"}),(0,e.jsx)(Fe,{$clickable:!1,children:I})]}),y&&(0,e.jsxs)(De,{children:[(0,e.jsx)(Oe,{children:"Transaction hash"}),(0,e.jsxs)(Tr,{children:["Copy this hash to view details about the transaction on a"," ",(0,e.jsx)("u",{children:(0,e.jsx)("a",{href:S,children:"block explorer"})}),"."]}),(0,e.jsxs)(Fe,{$clickable:!0,onClick:async()=>{await navigator.clipboard.writeText(y),x(!0)},children:[y,(0,e.jsx)(Ar,{clicked:a})]})]}),!M&&(0,e.jsx)(wr,{onClick:()=>f({resetNonce:!!y}),children:"Retry transaction"})]}),(0,e.jsx)(xe,{})]})},gr=d.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`,yr=d.span`
  color: var(--privy-color-foreground);
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.25rem; /* 111.111% */
  text-align: center;
  margin: 10px;
`,vr=d.span`
  margin-top: 4px;
  margin-bottom: 10px;
  color: var(--privy-color-foreground-3);
  text-align: center;

  font-size: 0.875rem;
  font-style: normal;
  font-weight: 400;
  line-height: 20px; /* 142.857% */
  letter-spacing: -0.008px;
`,xr=d.div`
  position: relative;
  width: 60px;
  height: 60px;
  margin: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
`,br=d(Te)`
  position: absolute;
  width: 35px;
  height: 35px;
  color: var(--privy-color-error);
`,kr=d.div`
  position: absolute;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: var(--privy-color-error);
  opacity: 0.1;
`,wr=d(X)`
  && {
    margin-top: 24px;
  }
  transition:
    color 350ms ease,
    background-color 350ms ease;
`,Oe=d.span`
  width: 100%;
  text-align: left;
  font-size: 0.825rem;
  color: var(--privy-color-foreground);
  padding: 4px;
`,De=d.div`
  width: 100%;
  margin: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`,Tr=d.text`
  position: relative;
  width: 100%;
  padding: 5px;
  font-size: 0.8rem;
  color: var(--privy-color-foreground-3);
  text-align: left;
  overflow-wrap: break-word;
`,Fe=d.span`
  position: relative;
  width: 100%;
  background-color: var(--privy-color-background-2);
  padding: 8px 12px;
  border-radius: 10px;
  margin-top: 5px;
  font-size: 14px;
  color: var(--privy-color-foreground-3);
  text-align: left;
  overflow-wrap: break-word;
  ${l=>l.$clickable&&`cursor: pointer;
  transition: background-color 0.3s;
  padding-right: 45px;

  &:hover {
    background-color: var(--privy-color-foreground-4);
  }`}
`,Ir=d(we)`
  position: absolute;
  top: 13px;
  right: 13px;
  width: 24px;
  height: 24px;
`,Sr=d(ke)`
  position: absolute;
  top: 13px;
  right: 13px;
  width: 24px;
  height: 24px;
`,Ar=({clicked:l})=>(0,e.jsx)(l?Sr:Ir,{});export{an as a,ln as b,sn as c};
