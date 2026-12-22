(()=>{'use strict';
// Contact config remains editable. Static HTML is a no-JavaScript fallback;
// keep its public rates/contact details aligned with the config and inquiry below.
const target=document.getElementById('booking-action');
const fallback=target.querySelector('a[href^="https://wa.me/"]');
const inquiry=new URL(fallback.href).searchParams.get('text');
const referral=window.TuvyanCampaign?.referral||'';
const mailto=(email)=>'mailto:'+email+'?subject='+encodeURIComponent('English tutorial inquiry')+(referral?'&body='+encodeURIComponent('Hello Tuvyan, I would like to inquire about English tutorials.'+referral):'');
function validHttps(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&u.hostname?u.href:null}catch{return null}}
function addLink(title,url,secondary=false){const a=document.createElement('a');a.className='button'+(secondary?' secondary':'');a.href=url;a.textContent=title;return a}
// Source and campaign labels are visible only in the learner's editable message draft.
// No automatic message submission or user records are created.
if(referral){fallback.href='https://wa.me/97333384359?text='+encodeURIComponent(inquiry+referral);const email=target.querySelector('a[href^="mailto:"]');if(email)email.href=mailto('eloquvia@gmail.com');}
fetch('booking-config.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(config=>{
const links=[],url=validHttps(config.bookingUrl);
if(url)links.push(addLink('Request a tutorial',url));
if(typeof config.whatsappNumber==='string'&&/^[1-9][0-9]{7,14}$/.test(config.whatsappNumber))links.push(addLink('Request via WhatsApp','https://wa.me/'+config.whatsappNumber+'?text='+encodeURIComponent(inquiry+referral)));
if(typeof config.publicEmail==='string'&&/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(config.publicEmail))links.push(addLink('Request by email',mailto(config.publicEmail),true));
if(!links.length){const p=document.createElement('p');p.className='notice';p.textContent='Online booking is not currently open.';target.replaceChildren(p);return}
const wrap=document.createElement('div');wrap.className='actions';wrap.append(...links);target.replaceChildren(wrap);
}).catch(()=>{});
})();
