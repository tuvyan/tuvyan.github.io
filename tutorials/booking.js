(()=>{'use strict';
const target=document.getElementById('booking-action');
function validHttps(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&u.hostname?u.href:null}catch{return null}}
function addLink(title,url){const a=document.createElement('a');a.className='button';a.href=url;a.textContent=title;return a}
fetch('booking-config.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(config=>{
const links=[],url=validHttps(config.bookingUrl);
if(url)links.push(addLink('Request a tutorial',url));
if(typeof config.publicEmail==='string'&&/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(config.publicEmail))links.push(addLink('Request by email','mailto:'+config.publicEmail+'?subject='+encodeURIComponent('English tutorial inquiry')));
if(typeof config.whatsappNumber==='string'&&/^[1-9][0-9]{7,14}$/.test(config.whatsappNumber))links.push(addLink('Request via WhatsApp','https://wa.me/'+config.whatsappNumber+'?text='+encodeURIComponent('Hello Tuvyan, I would like to inquire about English tutorials.')));
if(!links.length)return;const wrap=document.createElement('div');wrap.className='actions';wrap.append(...links);target.replaceChildren(wrap);
}).catch(()=>{});
})();
