"use strict";
window.dataLayer=window.dataLayer||[];
const track=(event,params={})=>window.dataLayer.push({event,...params});
const WHATSAPP="5519982107955";
const products={
 geral:{label:"Material gráfico",finish:["A definir com a GR"]},
 cartoes:{label:"Cartões de visita",finish:["A definir com a GR","Frente e verso","Laminação / acabamento especial","Sem acabamento especial"]},
 folhetos:{label:"Folhetos",finish:["A definir com a GR","Sem dobra","Com dobra","Outro acabamento"]},
 apostilas:{label:"Apostilas",finish:["A definir com a GR","Espiral e capa plástica","Espiral","Outro acabamento"]},
 banners:{label:"Banners em lona",finish:["A definir com a GR","Ilhós metálicos","Hastes laterais","Outro acabamento"]},
 outro:{label:"Outro material gráfico",finish:["A definir com a GR","Outro acabamento"]}
};
const dialog=document.querySelector("#quote-dialog"),form=document.querySelector("#quote-form"),product=document.querySelector("#product"),acabamento=document.querySelector("#acabamento"),preview=document.querySelector("#message-preview"),title=document.querySelector("#quote-title");
let previousButton=null;
function finishOptions(){
 const p=products[product.value]||products.geral;
 acabamento.replaceChildren(...p.finish.map((f,i)=>{const o=document.createElement("option");o.value=i===0?"":f;o.textContent=f;return o}));
 title.textContent=product.value==="geral"?"Fale com a GR":"Orçar "+p.label.toLowerCase();
}
function whatsappMessage(){
 const f=new FormData(form),p=products[product.value]||products.geral;
 const clean=k=>String(f.get(k)||"").trim();
 const lines=["Olá! Vim pelo site da Gráfica Ridolfi e gostaria de solicitar um orçamento.","","*Produto:* "+p.label];
 if(clean("nome"))lines.push("*Nome:* "+clean("nome"));
 if(clean("quantidade"))lines.push("*Quantidade:* "+clean("quantidade"));
 if(clean("formato"))lines.push("*Formato/tamanho:* "+clean("formato"));
 if(clean("acabamento"))lines.push("*Acabamento:* "+clean("acabamento"));
 if(clean("obs"))lines.push("*Observações:* "+clean("obs"));
 lines.push("","Podem me orientar sobre valores e prazos? Obrigado!");
 return lines.join("\n");
}
function updatePreview(){preview.textContent=whatsappMessage()}
function openQuote(key,button){
 previousButton=button;
 form.reset();product.value=products[key]?key:"geral";finishOptions();updatePreview();
 if(!dialog.open)dialog.showModal();product.focus();
 closeMenu();
}
document.querySelectorAll("[data-quote]").forEach(b=>b.addEventListener("click",()=>{track("product_click",{product:b.dataset.quote});openQuote(b.dataset.quote,b)}));
dialog.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("close",()=>{previousButton?.focus();previousButton=null});
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
form.addEventListener("input",updatePreview);
product.addEventListener("change",()=>{finishOptions();updatePreview()});
form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;track("generate_lead",{product:product.value,origin:"form_orcamento"});track("whatsapp_click",{origin:"form_orcamento"});const url="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(whatsappMessage());window.open(url,"_blank","noopener,noreferrer");});
const menu=document.querySelector(".nav-menu"),toggle=document.querySelector(".menu-toggle");
function closeMenu(){menu.classList.remove("open");toggle.setAttribute("aria-expanded","false")}
toggle.addEventListener("click",()=>{const open=menu.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
document.querySelector("#year").textContent=new Date().getFullYear();

document.querySelectorAll('a[href^="mailto:"]').forEach(a=>a.addEventListener("click",()=>track("email_click",{origin:"rodape"})));
document.querySelectorAll('a[href*="ridolfiweb.com.br"]').forEach(a=>a.addEventListener("click",()=>track("ridolfiweb_click",{origin:"site_gr"})));
document.querySelectorAll("details").forEach(d=>d.addEventListener("toggle",()=>{if(d.open)track("faq_click",{question:(d.querySelector("summary")?.textContent||"").trim().slice(0,100)})}));

// Customer tracking uses the individual link sent by GR, not the admin login.
const trackingDialog=document.querySelector("#tracking-dialog");
let previousTrackingTrigger=null;
document.querySelectorAll("[data-order-track]").forEach(link=>link.addEventListener("click",event=>{
 if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
 track("order_tracking_help",{origin:link.dataset.orderTrack});
 if(typeof trackingDialog.showModal!=="function"){
  document.querySelector("#acompanhar-pedido").open=true;
  return;
 }
 event.preventDefault();
 previousTrackingTrigger=link.closest(".nav-menu")&&toggle.offsetParent!==null?toggle:link;
 closeMenu();
 trackingDialog.showModal();
}));
trackingDialog.querySelector(".tracking-close").addEventListener("click",()=>trackingDialog.close());
trackingDialog.addEventListener("click",event=>{if(event.target===trackingDialog)trackingDialog.close()});
trackingDialog.addEventListener("close",()=>{previousTrackingTrigger?.focus();previousTrackingTrigger=null});
document.querySelectorAll("[data-track-support]").forEach(link=>link.addEventListener("click",()=>track("order_tracking_whatsapp_click",{origin:link.dataset.trackSupport})));
