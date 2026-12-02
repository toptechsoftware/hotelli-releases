import{a as u,Y as l,J as s,a4 as y}from"./main-CWRnXwwU.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],$=u("printer",g),v={CHECK_IN:"At check-in",ADDED:"Added",OPENING:"Held before this list"};function e(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function b(a){const{statement:n}=a,o=e(n.currencyCode);let r=0;const p=n.deposits.map((t,i)=>(r=Math.round((r+t.amount)*100)/100,`<tr>
            <td>${i+1}</td>
            <td>${e(l(new Date(t.createdAt),"d MMM yyyy, HH:mm"))}</td>
            <td>${e(v[t.source]??t.source)}${t.note?`<div class="note">${e(t.note)}</div>`:""}</td>
            <td>${e(t.postedBy??"-")}</td>
            <td class="num">${t.received?`${e(s(t.received.amount,t.received.currency))} ${e(t.received.currency)}<div class="note">= ${e(s(t.amount))} ${e(t.currencyCode)} at ${e(s(t.received.rate))}</div>`:`${e(s(t.amount))} ${e(t.currencyCode)}`}</td>
            <td class="num">${e(s(r))} ${o}</td>
        </tr>`)).join(""),d=a.checkIn&&a.checkOut?`${l(y(a.checkIn),"d MMM yyyy")} to ${l(y(a.checkOut),"d MMM yyyy")}`:"",m=[["Guest",a.guestName],["Reservation",a.reservationNumber??""],["Room",(a.roomNumbers??[]).join(", ")],["Stay",d],["Printed",l(new Date,"d MMM yyyy, HH:mm")]];return`<!doctype html>
<html><head><meta charset="utf-8"><title>Deposit statement${a.reservationNumber?` ${e(a.reservationNumber)}`:""}</title>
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
      ${a.hotelName?`<div class="hotel">${e(a.hotelName)}</div>`:""}
      <h1>Deposit statement</h1>
    </div>
    ${a.logoUrl?`<img src="${e(a.logoUrl)}" alt="">`:""}
  </header>
  <dl>${m.filter(([,t])=>t).map(([t,i])=>`<dt>${t}</dt><dd>${e(i)}</dd>`).join("")}</dl>
  <table>
    <thead><tr><th>#</th><th>Date and time</th><th>Type</th><th>Posted by</th><th class="num">Amount</th><th class="num">Running total</th></tr></thead>
    <tbody>${p||'<tr><td colspan="6">No deposits received.</td></tr>'}</tbody>
  </table>
  <div class="totals">
    <div><span>Total received</span><span>${e(s(n.totalReceived))} ${o}</span></div>
    <div><span>Used to pay charges</span><span>${e(s(n.used))} ${o}</span></div>
    <div class="strong"><span>Still available</span><span>${e(s(n.available))} ${o}</span></div>
  </div>
  <div class="sign"><span>Guest signature</span><span>Front desk</span></div>
</body></html>`}function f(a){const n=document.createElement("iframe");n.setAttribute("aria-hidden","true"),n.style.position="fixed",n.style.right="0",n.style.bottom="0",n.style.width="0",n.style.height="0",n.style.border="0",document.body.appendChild(n);const o=n.contentDocument,r=n.contentWindow;if(!o||!r)throw n.remove(),new Error("Could not open the print view");o.open(),o.write(b(a)),o.close();const p=()=>window.setTimeout(()=>n.remove(),1e3),d=()=>{r.focus(),r.print(),p()},t=Array.from(o.images).filter(c=>!c.complete);if(t.length===0){d();return}let i=t.length;const h=()=>{--i===0&&d()};t.forEach(c=>{c.addEventListener("load",h),c.addEventListener("error",h)}),window.setTimeout(()=>{i>0&&(i=0,d())},3e3)}export{$ as P,f as p};
