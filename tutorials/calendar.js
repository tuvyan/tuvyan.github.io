/* RC19 — request-only calendar and non-personal import reference. */
(()=>{
'use strict';
const root=document.getElementById('tutorial-calendar');
if(!root)return;
const $=id=>document.getElementById(id);
const grid=$('request-days'),monthLabel=$('request-month'),prev=$('request-prev'),next=$('request-next');
const slotBox=$('request-slots'),lesson=$('request-lesson'),mode=$('request-mode'),quote=$('request-quote'),status=$('request-status');
const send=$('request-send'),email=$('request-email'),links=$('request-links');
const HOUR=3600000,DAY=24*HOUR,OFFSET=3*HOUR;
const labels=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const types={general:['Individual General English',10,15],ielts:['Individual IELTS preparation',15,20],group:['Small-group tutorial',8,10]};
const iso=t=>new Date(t).toISOString().slice(0,10);
const dateMs=s=>Date.parse(s+'T00:00:00Z');
const pretty=s=>new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(dateMs(s));
const fmt=h=>((h%12)||12)+':00 '+(h<12?'AM':'PM');
const now=()=>Date.now();
const today=()=>iso(now()+OFFSET), lastDay=()=>iso(dateMs(today())+30*DAY);
let requestRefs=new Map();
let blockedDates=new Set(),blockedSlots=new Set(),ready=false,selected='',hour=null;
let view=dateMs(today().slice(0,7)+'-01');
function available(day){
  if(!ready||day<today()||day>lastDay()||blockedDates.has(day))return [];
  const weekday=new Date(dateMs(day)).getUTCDay();
  const hours=weekday===5?[]:weekday===6?[10,11,13,14,15,16,17,18]:[16,17];
  return hours.filter(h=>dateMs(day)+h*HOUR-OFFSET>=now()+24*HOUR&&!blockedSlots.has(day+'T'+String(h).padStart(2,'0')+':00'));
}
function special(day){return ready&&day>=iso(dateMs(today())+DAY)&&day<=lastDay()&&new Date(dateMs(day)).getUTCDay()===5&&!blockedDates.has(day)}
function makeButton(text,cls){
 const b=document.createElement('button');b.type='button';b.textContent=text;if(cls)b.className=cls;return b;
}
function moveMonth(delta){
 const d=new Date(view);d.setUTCMonth(d.getUTCMonth()+delta);view=d.getTime();drawDays();
}
function drawDays(){
 const d=new Date(view),y=d.getUTCFullYear(),m=d.getUTCMonth();
 monthLabel.textContent=new Intl.DateTimeFormat('en-GB',{month:'long',year:'numeric',timeZone:'UTC'}).format(view);
 prev.disabled=view<=dateMs(today().slice(0,7)+'-01');
 next.disabled=view>=dateMs(lastDay().slice(0,7)+'-01');
 grid.replaceChildren();
 for(const label of labels){const node=document.createElement('span');node.className='calendar-weekday';node.textContent=label;grid.append(node)}
 for(let i=0;i<d.getUTCDay();i++){const blank=document.createElement('span');blank.setAttribute('aria-hidden','true');grid.append(blank)}
 const days=new Date(Date.UTC(y,m+1,0)).getUTCDate();
 for(let i=1;i<=days;i++){
  const date=iso(Date.UTC(y,m,i)),slots=available(date),isSpecial=special(date),b=makeButton(String(i),'calendar-day');
  b.disabled=!slots.length&&!isSpecial;b.dataset.date=date;
  if(isSpecial)b.classList.add('special');
  b.setAttribute('aria-pressed',String(date===selected));
  b.setAttribute('aria-label',pretty(date)+(isSpecial?', special appointment request':slots.length?', '+slots.length+' requestable times':', not requestable'));
  b.addEventListener('click',()=>{selected=date;hour=null;drawDays();drawSlots();update();grid.querySelector('[data-date="'+date+'"]')?.focus()});
  grid.append(b);
 }
}
function drawSlots(){
 slotBox.replaceChildren();
 if(!selected){status.textContent='Choose a date to see requestable times.';return}
 if(special(selected)){status.textContent=pretty(selected)+' — special requests only. Agree a time with Tuvyan.';return}
 const times=available(selected);
 status.textContent=pretty(selected)+(times.length?' — choose a start time.':' — no requestable times.');
 for(const h of times){
  const b=makeButton(fmt(h)+' – '+fmt(h+1),'request-slot');
  b.setAttribute('aria-pressed',String(h===hour));b.addEventListener('click',()=>{hour=h;drawSlots();update();slotBox.querySelector('[data-hour="'+h+'"]')?.focus()});b.dataset.hour=h;slotBox.append(b);
 }
}
function update(){
 const type=types[lesson.value],delivery=mode.value==='online'?'Online':'Face-to-face in Bahrain',price=type[mode.value==='online'?1:2];
 quote.textContent='BD '+price+' per student / 60 minutes';
 const friday=special(selected),valid=!!selected&&(friday||available(selected).includes(hour));
 links.hidden=!valid;
 if(!valid){send.removeAttribute('href');email.removeAttribute('href');return}
 const when=friday?'Friday special appointment — time to be agreed':fmt(hour)+' – '+fmt(hour+1);
 // The reference contains only the selected date, time, lesson, mode and known campaign channel.
 const src=window.TuvyanCampaign?.label||'Website',safeSource=['Facebook','Instagram','TikTok','YouTube','LinkedIn','WhatsApp'].includes(src)?src:'Website';
 const time=friday?'SPECIAL':String(hour).padStart(2,'0')+':00';
 const refKey=[selected,time,lesson.value,mode.value,safeSource].join(';');
 if(!requestRefs.has(refKey)&&typeof crypto!=='undefined'&&typeof crypto.randomUUID==='function')requestRefs.set(refKey,crypto.randomUUID());
 const ref=requestRefs.get(refKey);
 const code=ref?'\n\nBooking reference (please keep this line):\nELOQUVIA-R19:'+ref+';'+refKey:'';
 const text='Hello Tuvyan, I would like to request a tutorial.\n\nLesson: '+type[0]+'\nMode: '+delivery+'\nDate: '+pretty(selected)+'\nTime: '+when+' (Bahrain time, UTC+3)\nFee: BD '+price+' per student / 60 minutes\n\nPlease confirm availability and let me know the next steps.'+(window.TuvyanCampaign?.referral||'')+code;
 send.href='https://wa.me/97333384359?text='+encodeURIComponent(text);
 email.href='mailto:eloquvia@gmail.com?subject='+encodeURIComponent('Tutorial request — '+selected)+'&body='+encodeURIComponent(text);
}
prev.addEventListener('click',()=>moveMonth(-1));next.addEventListener('click',()=>moveMonth(1));
lesson.addEventListener('change',update);mode.addEventListener('change',update);
// Revalidate time when a learner returns after leaving the tab open.
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ready){drawDays();drawSlots();update()}});
for(const link of [send,email])link.addEventListener('click',e=>{update();if(!link.hasAttribute('href')){e.preventDefault();drawDays();drawSlots()}});
fetch('booking-config.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(cfg=>{
 blockedDates=new Set(Array.isArray(cfg.blockedDates)?cfg.blockedDates.filter(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)):[]);
 blockedSlots=new Set(Array.isArray(cfg.blockedSlots)?cfg.blockedSlots.filter(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:00$/.test(x)):[]);
 ready=true;root.hidden=false;drawDays();drawSlots();update();
}).catch(()=>{$('calendar-fallback').textContent='The date selector is temporarily unavailable. Please request a tutorial by WhatsApp or email below.'});
})();

