(()=>{'use strict';
const target=document.getElementById('booking-action');
const rates=[
  ['Individual General English',10,15],
  ['Individual IELTS preparation',15,20],
  ['Small-group tutorials (per student)',8,10]
];
const rateNote='Rates in BHD per student per 60-minute lesson:';
function rateLine([name,online,face]){return name+': BD '+online+' online / BD '+face+' face-to-face'}
const inquiry=['Hello Tuvyan, I would like to inquire about English tutorials.','',rateNote,...rates.map(rateLine),'','Could you please confirm availability and help me arrange a lesson?'].join('\n');
function createRateSummary(){
  const box=document.createElement('div');
  const heading=document.createElement('h3');heading.textContent='Tutorial rates';
  const note=document.createElement('p');note.textContent=rateNote;
  const list=document.createElement('ul');
  for(const rate of rates){const item=document.createElement('li');item.textContent=rateLine(rate);list.append(item)}
  box.append(heading,note,list);
  return box
}
function validHttps(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&u.hostname?u.href:null}catch{return null}}
function addLink(title,url){const a=document.createElement('a');a.className='button';a.href=url;a.textContent=title;return a}
fetch('booking-config.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(config=>{
const links=[],url=validHttps(config.bookingUrl);
if(url)links.push(addLink('Request a tutorial',url));
if(typeof config.publicEmail==='string'&&/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(config.publicEmail))links.push(addLink('Request by email','mailto:'+config.publicEmail+'?subject='+encodeURIComponent('English tutorial inquiry')));
if(typeof config.whatsappNumber==='string'&&/^[1-9][0-9]{7,14}$/.test(config.whatsappNumber))links.push(addLink('Request via WhatsApp','https://wa.me/'+config.whatsappNumber+'?text='+encodeURIComponent(inquiry)));
if(!links.length)return;const wrap=document.createElement('div');wrap.className='actions';wrap.append(...links);target.replaceChildren(createRateSummary(),wrap);
}).catch(()=>{});
})();
