'use strict';
const config = window.MV_CONFIG || {};
const $ = (id) => document.getElementById(id);
const safeUrl = (value) => { try { const u = new URL(value); return u.protocol === 'https:' ? u : null; } catch { return null; } };
const checkout = safeUrl(config.checkoutUrl);
if (checkout) {
  const incoming = new URLSearchParams(location.search);
  for (const [key,value] of incoming) {
    if (/^(utm_[a-z0-9_]+|fbclid|gclid|src|sck)$/i.test(key) && !checkout.searchParams.has(key)) checkout.searchParams.set(key,value);
  }
  document.querySelectorAll('.purchase').forEach(el => el.href = checkout.href);
} else {
  $('checkoutNotice').hidden = false;
  document.querySelectorAll('.checkout').forEach(el => el.addEventListener('click', e => {e.preventDefault();$('checkoutNotice').scrollIntoView({block:'center'});}));
}
const track = $('track'); const cards = [...track.querySelectorAll('figure')];
function step() {return cards[1].offsetLeft - cards[0].offsetLeft;}
function countSlide(){let i=Math.max(0, Math.min(cards.length-1,Math.round(track.scrollLeft/step())));$('slideStatus').textContent = 'Página '+(i+1)+' de '+cards.length;}
$('prev').addEventListener('click',()=>track.scrollBy({left:-step(),behavior:'smooth'}));
$('next').addEventListener('click',()=>track.scrollBy({left:step(),behavior:'smooth'}));
track.addEventListener('scroll', countSlide,{passive:true});countSlide();
const modal=$('modal'), body=$('modalBody');
function openModal(title,text){body.replaceChildren();const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=text;body.append(h,p);modal.showModal();}
cards.forEach(f=>{f.tabIndex=0;f.setAttribute('role','button');const show=()=>{body.replaceChildren();const img=f.querySelector('img').cloneNode();body.append(img);modal.showModal();};f.addEventListener('click',show);f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show();}});});
modal.querySelector('.close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
const policy={
 contato:['Contato','O canal oficial de atendimento da Editora MV ainda precisa ser configurado.'],
 termos:['Termos de uso','Material digital de finalidade educacional. Não constitui parecer tributário ou consultoria. As condições comerciais completas, identificação do fornecedor e política de reembolso precisam ser configuradas antes do lançamento.'],
 privacidade:['Política de privacidade','Esta página não possui formulário de coleta de dados. Se autorizados, os pixels configurados podem registrar eventos de navegação e publicidade. O checkout externo tem sua própria política. A política completa da Editora MV precisa ser disponibilizada antes do lançamento.']
};
document.querySelectorAll('[data-policy]').forEach(btn=>btn.addEventListener('click',()=>{const k=btn.dataset.policy;const u=safeUrl(k==='termos'?config.termsUrl:k==='privacidade'?config.privacyUrl:'');if(u){location.href=u.href;return;}if(k==='contato'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.contactEmail)){location.href='mailto:'+config.contactEmail;return;}openModal(...policy[k]);}));
let consent;
try {consent=localStorage.getItem('mv-consent');}catch{}
let loaded=false;
function loadTracking(){
 if(loaded)return;loaded=true;
 if(/^\d{5,25}$/.test(config.metaPixelId||'')){
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=true;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init',config.metaPixelId);window.fbq('track','PageView');
 }
 if(config.utmifyPixelId && safeUrl(config.utmifyScriptUrl)){
  window.pixelId=config.utmifyPixelId;
  const s=document.createElement('script');s.async=true;s.src=safeUrl(config.utmifyScriptUrl).href;document.head.append(s);
 }
}
function saveConsent(value){try{localStorage.setItem('mv-consent',value)}catch{}$('consent').hidden=true;if(value==='yes')loadTracking();else if(loaded)location.reload();}
if(consent==='yes')loadTracking();else if(!consent)$('consent').hidden=false;
$('accept').onclick=()=>saveConsent('yes');$('reject').onclick=()=>saveConsent('no');$('privacySettings').onclick=()=>{$('consent').hidden=false;};
document.querySelectorAll('.purchase').forEach(el=>el.addEventListener('click',()=>{if(checkout&&window.fbq)window.fbq('track','InitiateCheckout',{value:47,currency:'BRL'});}));
