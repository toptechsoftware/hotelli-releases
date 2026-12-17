import{a as y,Y as m,J as i,a4 as u,r as g,dR as v,j as x}from"./main-CYlokKzl.js";import{R as f}from"./RatePerNight-CgYnYSbC.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],M=y("printer",b),$={CHECK_IN:"At check-in",ADDED:"Added",OPENING:"Held before this list",REFUND:"Refunded at check-out"};function n(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function w(e){const{statement:a}=e,s=n(a.currencyCode);let o=0;const d=a.deposits.map((t,c)=>(o=Math.round((o+t.amount)*100)/100,`<tr>
            <td>${c+1}</td>
            <td>${n(m(new Date(t.createdAt),"d MMM yyyy, HH:mm"))}</td>
            <td>${n($[t.source]??t.source)}${t.note?`<div class="note">${n(t.note)}</div>`:""}</td>
            <td>${n(t.postedBy??"-")}</td>
            <td class="num">${t.received?`${n(i(t.received.amount,t.received.currency))} ${n(t.received.currency)}<div class="note">= ${n(i(t.amount))} ${n(t.currencyCode)} at ${n(i(t.received.rate))}</div>`:`${n(i(t.amount))} ${n(t.currencyCode)}`}</td>
            <td class="num">${n(i(o))} ${s}</td>
        </tr>`)).join(""),r=e.checkIn&&e.checkOut?`${m(u(e.checkIn),"d MMM yyyy")} to ${m(u(e.checkOut),"d MMM yyyy")}`:"",l=[["Guest",e.guestName],["Reservation",e.reservationNumber??""],["Room",(e.roomNumbers??[]).join(", ")],["Stay",r],["Printed",m(new Date,"d MMM yyyy, HH:mm")]];return`<!doctype html>
<html><head><meta charset="utf-8"><title>Deposit statement${e.reservationNumber?` ${n(e.reservationNumber)}`:""}</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: Arial, Helvetica, sans-serif; color: #111; margin: 24px; font-size: 13px; }
  header { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #111; padding-bottom: 12px; margin-bottom: 16px; }
  header img { max-height: 60px; max-width: 180px; }
  h1 { font-size: 20px; margin: 0; }
  .hotel { font-size: 15px; font-weight: bold; }
  dl { display: grid; grid-template-columns: 110px 1fr; gap: 4px 12px; margin: 0 0 16px; }
  dt { color: #555; }
  dd { margin: 0; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border-bottom: 1px solid #ccc; padding: 6px 8px; text-align: left; vertical-align: top; }
  th { background: #f0f0f0; font-size: 12px; }
  .num { text-align: right; white-space: nowrap; }
  .note { color: #555; font-size: 12px; }
  .totals { margin-top: 16px; margin-left: auto; width: 320px; }
  .totals div { display: flex; justify-content: space-between; padding: 4px 0; }
  .totals .strong { font-weight: bold; border-top: 1px solid #111; }
  .sign { margin-top: 48px; display: flex; justify-content: space-between; }
  .sign span { border-top: 1px solid #111; padding-top: 4px; width: 40%; text-align: center; }
  @media print { body { margin: 12mm; } }
</style></head>
<body>
  <header>
    <div>
      ${e.hotelName?`<div class="hotel">${n(e.hotelName)}</div>`:""}
      <h1>Deposit statement</h1>
    </div>
    ${e.logoUrl?`<img src="${n(e.logoUrl)}" alt="">`:""}
  </header>
  <dl>${l.filter(([,t])=>t).map(([t,c])=>`<dt>${t}</dt><dd>${n(c)}</dd>`).join("")}</dl>
  <table>
    <thead><tr><th>#</th><th>Date and time</th><th>Type</th><th>Posted by</th><th class="num">Amount</th><th class="num">Running total</th></tr></thead>
    <tbody>${d||'<tr><td colspan="6">No deposits received.</td></tr>'}</tbody>
  </table>
  <div class="totals">
    <div><span>Total received</span><span>${n(i(a.totalReceived))} ${s}</span></div>
    ${a.refunded?`<div><span>Refunded to the guest</span><span>${n(i(a.refunded))} ${s}</span></div>`:""}
    <div><span>Used to pay charges</span><span>${n(i(a.used))} ${s}</span></div>
    <div class="strong"><span>Still available</span><span>${n(i(a.available))} ${s}</span></div>
  </div>
  <div class="sign"><span>Guest signature</span><span>Front desk</span></div>
</body></html>`}function E(e){const a=document.createElement("iframe");a.setAttribute("aria-hidden","true"),a.style.position="fixed",a.style.right="0",a.style.bottom="0",a.style.width="0",a.style.height="0",a.style.border="0",document.body.appendChild(a);const s=a.contentDocument,o=a.contentWindow;if(!s||!o)throw a.remove(),new Error("Could not open the print view");s.open(),s.write(w(e)),s.close();const d=()=>window.setTimeout(()=>a.remove(),1e3),r=()=>{o.focus(),o.print(),d()},t=Array.from(s.images).filter(p=>!p.complete);if(t.length===0){r();return}let c=t.length;const h=()=>{--c===0&&r()};t.forEach(p=>{p.addEventListener("load",h),p.addEventListener("error",h)}),window.setTimeout(()=>{c>0&&(c=0,r())},3e3)}const D=({reservationId:e,refreshKey:a,className:s})=>{const[o,d]=g.useState(null);return g.useEffect(()=>{if(d(null),!e)return;let r=!1;return v(e).then(l=>{r||d(l)}).catch(()=>{r||d(null)}),()=>{r=!0}},[e,a]),!o||o.nights.length===0?null:x.jsx(f,{nightlyRates:o.nights.map(r=>({date:r.date,amount:r.rate})),checkIn:new Date(`${o.nights[0].date}T00:00:00`),currency:o.currency,className:s})};export{M as P,D as R,E as p};
