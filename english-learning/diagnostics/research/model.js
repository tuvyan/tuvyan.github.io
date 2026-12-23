/* RC38–42 research review build. No network calls, storage, analytics beacons or real-data activation. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Research=api})(typeof window==='object'?window:globalThis,function(){
'use strict';
const VERSION='rc42-review',BANK='856d299bac28e2c845dc13e3f174267cf0c0e020',FORM='ELD-RC37-FIXED-72A',SCHEMA='eloquvia-research-v1',CONSENT='demo-consent-v1';
const LEVELS=['A1','A2','B1','B2','C1','C2'],AREAS=['Grammar','Vocabulary','Reading','Communication / Editing'];
const area=q=>['Communication','Editing'].includes(q.skill)?AREAS[3]:q.skill;
function selectForm(bank){
 const out=[];
 for(const level of LEVELS)for(const a of AREAS){
  const pool=bank.filter(x=>x.level===level&&area(x)===a);
  // Stable spread across the authored bank, avoiding three questions from one reading passage.
  let pick;
  if(a==='Reading'){const seen=new Set();pick=pool.filter(q=>{if(seen.has(q.passage))return false;seen.add(q.passage);return true}).slice(0,3)}
  else if(a===AREAS[3]){pick=[pool.find(q=>q.skill==='Communication'),pool.filter(q=>q.skill==='Editing')[1],pool.filter(q=>q.skill==='Communication')[3]]}
  else pick=[pool[1],pool[Math.floor(pool.length/2)],pool[pool.length-2]];
  if(pick.length!==3||pick.some(x=>!x))throw Error('Form manifest cannot be constructed.');
  out.push(...pick)
 }
 if(new Set(out.map(x=>x.id)).size!==72)throw Error('Unexpected duplicate item');
 return out;
}
const isToken=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
function token(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')}
function makeAttempt({participant,attempt,phase,kind,answers}){return {schema:SCHEMA,version:VERSION,bank:BANK,form:FORM,consent:CONSENT,kind,participant,attempt,phase,answers:answers.map(a=>({id:a.id,choice:a.choice}))}}
function validate(x,form){
 const keys=['schema','version','bank','form','consent','kind','participant','attempt','phase','answers'];
 if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).length!==keys.length||keys.some(k=>!Object.hasOwn(x,k)))throw Error('Invalid or unexpected fields.');
 if(x.schema!==SCHEMA||x.version!==VERSION||x.bank!==BANK||x.form!==FORM||x.consent!==CONSENT)throw Error('Incompatible schema, form, bank or consent version.');
 if(!['synthetic','demo'].includes(x.kind)||!['baseline','followup'].includes(x.phase)||!isToken(x.participant)||!isToken(x.attempt))throw Error('Invalid ID, phase, or demo-only data type.');
 if(!Array.isArray(x.answers)||x.answers.length!==form.length)throw Error('Incomplete or oversized response set.');
 const ids=new Set(form.map(q=>q.id)),seen=new Set();
 for(const a of x.answers){if(!a||Object.keys(a).length!==2||!ids.has(a.id)||seen.has(a.id)||!Number.isInteger(a.choice)||a.choice< -1||a.choice>3)throw Error('Invalid, duplicate or unknown response.');seen.add(a.id)}
 return makeAttempt(x)
}
function ingest(existing,incoming,form){
 const index=new Map(existing.map(x=>[x.attempt,x])),phaseIndex=new Set(existing.map(x=>x.kind+'|'+x.participant+'|'+x.phase));
 const next=[...existing];let duplicates=0;
 for(const obj of incoming){
  const x=validate(obj,form),old=index.get(x.attempt),p=x.kind+'|'+x.participant+'|'+x.phase;
  if(old){if(JSON.stringify(old)!==JSON.stringify(x))throw Error('Conflicting records share an attempt ID.');duplicates++;continue}
  if(phaseIndex.has(p))throw Error('More than one attempt per participant and phase. Resolve duplicates before importing.');
  index.set(x.attempt,x);phaseIndex.add(p);next.push(x)
 }
 return {records:next,duplicates}
}
const mean=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null;
const sd=a=>a.length>1?Math.sqrt(a.reduce((s,x)=>s+(x-mean(a))**2,0)/(a.length-1)):null;
function correlation(a,b){if(a.length<10||!sd(a)||!sd(b))return null;let ma=mean(a),mb=mean(b),num=0;for(let i=0;i<a.length;i++)num+=(a[i]-ma)*(b[i]-mb);return num/((a.length-1)*sd(a)*sd(b))}
function score(x){return x.answers.filter(a=>a.choice===0).length}
function analyse(records,form,kind,phase){
 const cohort=records.filter(r=>r.kind===kind&&r.phase===phase),n=cohort.length,maps=cohort.map(r=>Object.fromEntries(r.answers.map(a=>[a.id,a.choice]))),scores=cohort.map(score);
 const items=form.map(q=>{const choices=maps.map(m=>m[q.id]),v=choices.map(x=>+(x===0)),correct=v.reduce((s,x)=>s+x,0),p=n?correct/n:null,r=correlation(v,scores.map((t,i)=>t-v[i]));return {id:q.id,level:q.level,skill:q.skill,area:area(q),n,correct,skipped:choices.filter(x=>x===-1).length,counts:[0,1,2,3].map(c=>choices.filter(x=>x===c).length),p,r,flag:n<10?'Small sample':p<.2?'Review: difficult':p>.9?'Review: easy':r!==null&&r<0?'Review: negative discrimination':'—'}});
 const summary=key=>[...new Set(items.map(q=>q[key]))].map(k=>{let subset=items.filter(q=>q[key]===k),den=n*subset.length;return {label:k,items:subset.length,n,correct:subset.reduce((sum,q)=>sum+q.correct,0),rate:den?subset.reduce((sum,q)=>sum+q.correct,0)/den:null}});
 const pairs=new Map();records.filter(x=>x.kind===kind).forEach(x=>{let p=pairs.get(x.participant)||{};p[x.phase]=score(x);pairs.set(x.participant,p)});
 const diffs=[...pairs.values()].filter(p=>Number.isInteger(p.baseline)&&Number.isInteger(p.followup)).map(p=>p.followup-p.baseline);
 return {n,mean:mean(scores),sd:sd(scores),items,levels:summary('level'),areas:summary('area'),pairs:{n:diffs.length,mean:mean(diffs),sd:sd(diffs)}};
}
function synthetic(form){
 // Stable simulated outcomes: these are not learner observations.
 let rng=20261223;const rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
 let records=[];
 for(let p=1;p<=30;p++){let ability=rand()*.55+.25,participant=p.toString(16).padStart(32,'0');
  for(const phase of ['baseline','followup']){
   if(phase==='followup'&&p>24)continue;
   const answers=form.map(q=>{let chance=Math.max(.08,Math.min(.96,ability-LEVELS.indexOf(q.level)*.07+.16+(phase==='followup'?.08:0)));let u=rand();return {id:q.id,choice:u<chance?0:u>.97?-1:1+Math.floor(rand()*3)}});
   records.push(makeAttempt({participant,attempt:(100+p*2+(phase==='followup'?1:0)).toString(16).padStart(32,'0'),phase,kind:'synthetic',answers}))
  }
 }
 return records
}
function csv(rows){return rows.map(r=>r.map(x=>{let s=x==null?'':String(x);if(/^[=+@\-]/.test(s)&&typeof x!=='number')s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}).join(',')).join('\r\n')+'\r\n'}
function itemRows(stats,kind,phase){return [['dataset_kind','phase','form','bank_version','item_id','level','skill','n','correct','skipped','option_0','option_1','option_2','option_3','proportion_correct','corrected_item_total_r','flag'],...stats.items.map(q=>[kind,phase,FORM,BANK,q.id,q.level,q.skill,q.n,q.correct,q.skipped,...q.counts,q.p,q.r,q.flag])]}
function responseRows(records,form){let by=Object.fromEntries(form.map(x=>[x.id,x]));return [['dataset_kind','participant_code','attempt_id','phase','form','bank_version','consent_version','item_id','level','skill','choice','correct','skipped'],...records.flatMap(x=>x.answers.map(a=>[x.kind,x.participant,x.attempt,x.phase,x.form,x.bank,x.consent,a.id,by[a.id].level,by[a.id].skill,a.choice,+(a.choice===0),+(a.choice===-1)]))]}
return {VERSION,BANK,FORM,SCHEMA,CONSENT,LEVELS,AREAS,area,selectForm,token,isToken,makeAttempt,validate,ingest,score,analyse,synthetic,csv,itemRows,responseRows};
});
