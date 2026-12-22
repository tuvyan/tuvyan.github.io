'use strict';
const $=id=>document.getElementById(id),ITER=310000;
const resources=new Set(['https://tuvyan.github.io/english-learning/ielts-practice/','https://tuvyan.github.io/english-learning/grammar-vocabulary/','https://tuvyan.github.io/english-learning/reviewers/process-maps.html','https://tuvyan.github.io/english-learning/resources/ielts-study-planner.pdf','https://tuvyan.github.io/english-learning/academic-professional/']);
function str(x,n){return typeof x==='string'&&x.length<=n}
function date(x){return typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!isNaN(Date.parse(x+'T00:00:00Z'))&&new Date(x+'T00:00:00Z').toISOString().slice(0,10)===x}
function validatePacket(p){if(!p||p.kind!=='eloquvia-study-pack'||p.version!==1||!str(p.alias,80)||!p.alias.trim()||!date(p.date)||!Array.isArray(p.tasks)||p.tasks.length>100)throw Error('Invalid study pack.');
 if(p.plan!==null&&(!p.plan||!str(p.plan.goal,500)||!date(p.plan.review)||!Array.isArray(p.plan.weeks)||p.plan.weeks.length!==4||p.plan.weeks.some(w=>!str(w,1500))))throw Error('Invalid plan.');
 for(const t of p.tasks){if(!t||!str(t.title,140)||!str(t.task,3000)||!date(t.due)||!['Assigned','Submitted','Reviewed','Completed'].includes(t.status)||(t.resource!==null&&!resources.has(t.resource)))throw Error('Invalid assignment.')}
 return p;
}
const from64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function openPacket(e,pass){if(!e||e.kind!=='eloquvia-study-pack-encrypted'||e.version!==1||e.kdf!=='PBKDF2-SHA256'||e.iterations!==ITER||!str(e.salt,50)||!str(e.iv,50)||!str(e.ciphertext,3000000))throw Error('This is not a supported encrypted ELOQUVIA study pack.');const salt=from64(e.salt),iv=from64(e.iv);if(salt.length!==16||iv.length!==12)throw Error('Invalid study pack.');
 if(!crypto.subtle)throw Error('Secure decryption is unavailable. Use a current browser on the HTTPS website.');
 const enc=new TextEncoder(),material=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']),key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITER,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['decrypt']);let clear;
 try{clear=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,from64(e.ciphertext))}catch{throw Error('Incorrect passphrase or damaged file.')}
 return validatePacket(JSON.parse(new TextDecoder().decode(clear)));
}
function node(tag,t){const n=document.createElement(tag);if(t!=null)n.textContent=t;return n}
function render(p){const c=$('pack-content');c.replaceChildren(node('h2','Welcome, '+p.alias),node('p','Study pack prepared '+p.date));
 if(p.plan){c.append(node('h3','Learning goal'),node('p',p.plan.goal),node('p','Review date: '+p.plan.review));const g=node('div');g.className='weeks';p.plan.weeks.forEach((w,i)=>{const a=node('article');a.append(node('h3','Week '+(i+1)),node('p',w));g.append(a)});c.append(g)}
 c.append(node('h3','Assignments'));if(!p.tasks.length)c.append(node('p','No assignments included.'));
 for(const t of p.tasks){const a=node('article');a.className='task';a.append(node('h3',t.title),node('p','Due '+t.due+' · '+t.status),node('p',t.task));if(t.resource){const link=node('a','Open assigned resource');link.href=t.resource;a.append(link)}c.append(a)}
 $('open-panel').hidden=true;$('study-content').hidden=false;$('close-pack').focus();
}
function clear(){$('pack-content').replaceChildren();$('study-content').hidden=true;$('open-panel').hidden=false;$('open-form').reset();$('reader-message').textContent='';$('pack-file').focus()}
let busy=false;
$('open-form').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;$('open-pack').disabled=true;$('reader-message').textContent='Opening file…';try{const f=$('pack-file').files[0];if(!f||f.size>3000000)throw Error('Choose a study pack file smaller than 3 MB.');const p=await openPacket(JSON.parse(await f.text()),$('pack-pass').value);$('open-form').reset();$('reader-message').textContent='';render(p)}catch(e){$('reader-message').textContent=e.message||'Unable to open study pack.';$('pack-pass').value=''}finally{busy=false;$('open-pack').disabled=false}};
$('close-pack').onclick=clear;
window.addEventListener('pagehide',()=>{$('pack-content').replaceChildren();$('open-form').reset();$('study-content').hidden=true;$('open-panel').hidden=false});
