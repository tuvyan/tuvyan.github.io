'use strict';
const R=window.Research,form=window.RESEARCH_FORM,$=id=>document.getElementById(id);
const make=(tag,txt,cls)=>{let e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
let attempt=null,records=[],index=0,order=[],stats=null;
function show(view){for(const id of ['participant','analysis','protocol'])$(id).hidden=id!==view;document.querySelectorAll('[data-view]').forEach(b=>{const selected=b.dataset.view===view;b.setAttribute('aria-pressed',String(selected));b.classList.toggle('secondary',!selected)});if(view==='analysis')render()}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>show(b.dataset.view));
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function checkConsent(){$('begin').disabled=!($('adult').checked&&$('agree').checked)}
$('adult').onchange=$('agree').onchange=checkConsent;
function showParticipant(stage){for(const id of ['intro','quiz','done'])$(id).hidden=id!==stage}
$('begin').onclick=()=>{
 if(!$('adult').checked||!$('agree').checked)return;
 const phase=$('phase').value,prior=$('prior').value.trim();
 if(prior&&(phase!=='followup'||!R.isToken(prior))){$('consent-msg').textContent='A prior code must be 32 hexadecimal characters and used only for follow-up.';return}
 if(phase==='followup'&&!prior){$('consent-msg').textContent='A matched follow-up requires your earlier demo code. For a new demo, select baseline.';return}
 attempt=R.makeAttempt({participant:prior||R.token(),attempt:R.token(),phase,kind:'demo',answers:[]});
 $('consent-msg').textContent='';$('prior').value='';index=0;showParticipant('quiz');renderQuestion();
};
function renderQuestion(){const q=form[index];$('quiz-title').textContent=q.level+' · '+q.skill;$('quiz-title').focus();$('qprogress').value=index;$('qstep').textContent='Question '+(index+1)+' of '+form.length;$('qtext').textContent=q.q;$('passage').hidden=!q.passage;$('passage').textContent=q.passage||'';const d=$('qchoices');d.replaceChildren();order=shuffle([0,1,2,3]);order.forEach(i=>{const l=make('label',null,'choice'),r=make('input');r.type='radio';r.name='response';r.value=i;r.required=true;l.append(r,document.createTextNode(q.options[i]));d.append(l)})}
function next(choice){attempt.answers.push({id:form[index].id,choice});index++;if(index<form.length)renderQuestion();else{showParticipant('done');$('demo-score').textContent='Illustrative result: '+R.score(attempt)+' / '+form.length+' correct. This is not an estimated proficiency level.';$('demo-code').textContent=attempt.participant;}}
$('qform').onsubmit=e=>{e.preventDefault();let r=document.querySelector('input[name=response]:checked');if(r)next(Number(r.value))};$('qskip').onclick=()=>next(-1);
function reset(){attempt=null;index=0;$('adult').checked=false;$('agree').checked=false;$('prior').value='';$('phase').value='baseline';$('consent-msg').textContent='';checkConsent();showParticipant('intro')}
$('discard').onclick=()=>{if(confirm('Discard this in-memory demo attempt?'))reset()};$('start-again').onclick=reset;
function download(data,name,type){const url=URL.createObjectURL(new Blob([data],{type})),a=make('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('export-demo').onclick=()=>{if(!attempt||attempt.answers.length!==form.length)return;download(JSON.stringify(R.validate(attempt,form),null,2),'ELOQUVIA_DEMO_response.json','application/json')};
$('sample').onclick=()=>{try{const res=R.ingest(records,R.synthetic(form),form);records=res.records;$('kind').value='synthetic';$('import-msg').textContent='Synthetic dataset loaded: 30 baseline + 24 follow-up attempts. '+res.duplicates+' exact duplicates ignored.';render()}catch(e){$('import-msg').textContent=e.message}};
$('empty-data').onclick=()=>{records=[];$('import-msg').textContent='In-memory demo data cleared.';render()};
$('import-data').onchange=async()=>{let files=[...$('import-data').files];if(!files.length)return;try{if(files.length>100||files.some(f=>f.size>3_000_000)||files.reduce((s,f)=>s+f.size,0)>15_000_000)throw Error('Import limit: 100 files, 3 MB per file, 15 MB total.');let incoming=[];for(const file of files){let x=JSON.parse(await file.text());incoming.push(...(Array.isArray(x)?x:[x]));if(incoming.length>2000)throw Error('Review import limit: 2,000 attempts.')}let res=R.ingest(records,incoming,form);records=res.records;if(incoming.length)$('kind').value=incoming[0].kind;$('import-msg').textContent=records.length+' validated demo/synthetic attempts in memory. '+res.duplicates+' exact duplicates ignored.';render()}catch(e){$('import-msg').textContent='Import rejected; existing data unchanged. '+e.message}finally{$('import-data').value=''}};
$('kind').onchange=$('filter-phase').onchange=render;
const fmt=x=>x==null?'—':x.toFixed(2),pct=x=>x==null?'—':(x*100).toFixed(1)+'%';
function bars(id,list){const d=$(id);d.replaceChildren();list.forEach(x=>{const row=make('div',null,'bar-row'),track=make('div',null,'bar'),fill=make('div');fill.style.width=(100*(x.rate||0))+'%';track.append(fill);row.append(make('span',x.label),track,make('span',pct(x.rate)));d.append(row)})}
function render(){const kind=$('kind').value,phase=$('filter-phase').value;stats=R.analyse(records,form,kind,phase);
 const metrics=$('metrics');metrics.replaceChildren();for(const [label,value] of [['Attempts in phase',stats.n],['Mean / 72',fmt(stats.mean)],['Mean accuracy',pct(stats.mean==null?null:stats.mean/72)],['Score SD',fmt(stats.sd)]]){let d=make('div',null,'metric');d.append(make('strong',String(value)),make('span',label));metrics.append(d)}
 bars('level-bars',stats.levels);bars('skill-bars',stats.areas);$('pairs').textContent=stats.pairs.n+' matched pairs · Mean change: '+fmt(stats.pairs.mean)+' points / 72 · SD of change: '+fmt(stats.pairs.sd);
 let tbody=$('item-table');tbody.replaceChildren();for(const q of stats.items){let tr=make('tr');for(const v of [q.id,q.level,q.skill,q.n,q.correct,q.skipped,pct(q.p),fmt(q.r),q.flag])tr.append(make('td',String(v)));tbody.append(tr)}
 $('export-items').disabled=!stats.n;$('export-rows').disabled=$('export-json').disabled=!records.some(x=>x.kind===kind);
}
$('export-items').onclick=()=>{if(stats?.n)download(R.csv(R.itemRows(stats,$('kind').value,$('filter-phase').value)),'ELOQUVIA_DEMO_item_analysis.csv','text/csv;charset=utf-8')};
$('export-rows').onclick=()=>{let selected=records.filter(x=>x.kind===$('kind').value);if(selected.length)download(R.csv(R.responseRows(selected,form)),'ELOQUVIA_DEMO_item_responses.csv','text/csv;charset=utf-8')};
$('export-json').onclick=()=>{let selected=records.filter(x=>x.kind===$('kind').value);if(selected.length)download(JSON.stringify(selected,null,2),'ELOQUVIA_DEMO_validated_records.json','application/json')};
$('version-info').textContent='Form: '+R.FORM+' · Bank revision: '+R.BANK+' · Schema: '+R.SCHEMA+' · Consent: '+R.CONSENT+' · Release: '+R.VERSION;
checkConsent();render();
