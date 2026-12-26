const fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('english-learning/ielts-practice/index.html','utf8');
const start=html.indexOf('/* =================== LISTENING DATA');
const end=html.indexOf('const READ_EXTRA=',start);
if(start<0||end<0)throw Error('Listening source boundaries missing');
const source=html.slice(start,end);
const sets=vm.runInNewContext(source+'\nJSON.stringify(LISTEN)',{}, {timeout:3000});
const data=JSON.parse(sets);
if(data.length!==10||data.reduce((n,s)=>n+s.qs.length,0)!==52)throw Error('Unexpected listening inventory');
const scripts=data.map(s=>({id:s.id,title:s.title,lines:s.audio.map(l=>({speaker:l.who,role:l.v,text:l.say||l.text,rate:l.rate||1}))}));
for(const s of scripts){if(!s.lines.length||s.lines.some(l=>!l.text||!['A','B'].includes(l.role)))throw Error('Invalid script '+s.id);}
fs.mkdirSync('pilot',{recursive:true});
fs.writeFileSync('pilot/listening-scripts.json',JSON.stringify(scripts,null,2));
console.log('Extracted '+scripts.length+' tracks, 52 questions preserved');
