(()=>{'use strict';
const $=id=>document.getElementById(id),q=$('query'),cat=$('category'),result=$('results'),status=$('status');
const labels=Object.fromEntries([...cat.options].filter(o=>!['all','ielts'].includes(o.value)).map(o=>[o.value,o.textContent]));
const categories=x=>Array.isArray(x.categories)&&x.categories.length?x.categories:[x.category];
const valid=x=>x&&typeof x.title==='string'&&typeof x.file==='string'&&/^(?:[a-z0-9][a-z0-9._-]*\/)*[a-z0-9][a-z0-9._-]*\.html$/i.test(x.file)&&!x.file.includes('..');
let rows=window.ENGLISH_STARTER||[],fallback=true;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const date=x=>String(x.publication_date||x.original_publication_date||x.published_date||x.date||'');
function render(){
 const terms=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
 const found=rows.filter(valid).filter(x=>{const cats=categories(x),topics=cats.filter(c=>labels[c]);return topics.length&&(cat.value==='all'||(cat.value==='ielts'?topics.some(c=>c.startsWith('ielts-')):topics.includes(cat.value)))&&terms.every(t=>[x.title,x.description,x.file,...topics.map(c=>labels[c]),...(Array.isArray(x.tags)?x.tags:[])].join(' ').toLowerCase().includes(t))}).sort((a,b)=>date(b).localeCompare(date(a))||a.title.localeCompare(b.title));
 result.replaceChildren();status.textContent=found.length+' lesson'+(found.length===1?'':'s')+(fallback?' · Starter collection':'');
 for(const x of found){const card=el('article',undefined,'card'),h=el('h3'),a=el('a',x.title);a.href='../'+x.file.split('/').map(encodeURIComponent).join('/');h.append(a);card.append(el('span',categories(x).filter(c=>labels[c]).map(c=>labels[c]).join(' · '),'tag'),h);if(x.description)card.append(el('p',x.description));result.append(card)}
 if(!found.length)result.append(el('p','No lessons match. Try another topic or search term.'));
}
q.addEventListener('input',render);cat.addEventListener('change',render);
document.querySelectorAll('[data-topic]').forEach(a=>a.addEventListener('click',()=>{cat.value=a.dataset.topic;q.value='';const details=$('lesson-browser');if(details)details.open=true;render()}));
function openHash(){const hash=location.hash;if(hash==='#lessons'||hash==='#lesson-browser'){const d=$('lesson-browser');if(d)d.open=true}if(hash==='#practice'||hash==='#quiz-browser'){const d=$('quiz-browser');if(d)d.open=true}}
if(typeof location!=='undefined'){openHash();window.addEventListener('hashchange',openHash)}
render();fetch('../articles.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{if(!Array.isArray(data))throw Error();rows=data;fallback=false;render()}).catch(()=>render());
const quizzes={grammar:[
 ['She ___ the report yesterday.',['completed','has completed'],'0','Yesterday is a finished past time.'],
 ['Neither of the two answers ___ correct.',['is','are'],'0','Neither is conventionally singular in formal writing; informal usage can vary.'],
 ['Choose the conventional collocation.',['make a decision','do a decision'],'0','Make a decision is a conventional combination.'],
 ['The sample ___ 40 participants.',['contained','contain'],'0','Contained is the finite past-tense form.'],
 ['He has lived here ___ 2020.',['since','for'],'0','Since introduces a starting point.']],
ielts:[
 ['The text says weekday hours increased. Weekend hours stayed the same. Claim: Weekend hours increased.',['Supported','Contradicted','Not stated'],'1','The passage explicitly contradicts the claim.'],
 ['A good data overview should primarily identify…',['the main patterns','every number in sequence'],'0','An overview emphasises the main patterns.'],
 ['“The meeting starts at ___.” What type of answer should you anticipate?',['a time','a person’s surname'],'0','At commonly precedes a time in this context.'],
 ['Which response develops a speaking answer?',['Yes.','Yes, because it helps me relax after work.'],'1','The reason adds relevant information.'],
 ['The passage does not mention travel. Claim: Most students travel by bus.',['Supported','Contradicted','Not stated'],'2','The information is missing, not contradicted.']]};
const quiz=$('quiz'),score=$('score'),quizTopic=$('quiz-topic');
function buildQuiz(){
 quiz.replaceChildren();score.textContent='';
 quizzes[quizTopic.value].forEach(([prompt,choices],i)=>{const f=el('fieldset'),legend=el('legend',(i+1)+'. '+prompt);f.append(legend);choices.forEach((v,j)=>{const l=el('label',undefined,'choice'),input=el('input');input.type='radio';input.name='q'+i;input.value=String(j);input.required=true;l.append(input,document.createTextNode(v));f.append(l)});const p=el('p','','feedback');p.id='feedback-'+i;f.append(p);quiz.append(f)});
}
quiz.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(quiz);let total=0;quizzes[quizTopic.value].forEach((item,i)=>{const correct=data.get('q'+i)===item[2];total+=Number(correct);const f=$('feedback-'+i);f.textContent=(correct?'Correct. ':'Review: ')+item[3];f.className='feedback '+(correct?'correct':'incorrect')});score.textContent='Score: '+total+' / '+quizzes[quizTopic.value].length;});
quizTopic.addEventListener('change',buildQuiz);$('retry').addEventListener('click',buildQuiz);buildQuiz();
function gumroad(url){try{const u=new URL(url);return u.protocol==='https:'&&(u.hostname==='gumroad.com'||u.hostname.endsWith('.gumroad.com'))?u.href:null}catch{return null}}
fetch('products.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{const container=$('products'),store=gumroad(data.storeUrl),products=(Array.isArray(data.products)?data.products:[]).filter(x=>x&&typeof x.title==='string'&&gumroad(x.url));if(!store&&!products.length)return;container.replaceChildren();function link(title,url){const a=el('a',title,'button');a.href=url;a.rel='noopener noreferrer';a.target='_blank';return a}if(store)container.append(link('Browse the ELOQUVIA Gumroad store',store));for(const p of products){const box=el('div');box.append(el('h3',p.title));if(p.description)box.append(el('p',p.description));box.append(link('View on Gumroad',gumroad(p.url)));container.append(box)}container.append(el('p','Purchases are completed securely on Gumroad.','muted'))}).catch(()=>{});
})();
