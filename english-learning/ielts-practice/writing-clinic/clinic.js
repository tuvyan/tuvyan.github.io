"use strict";
const $=id=>document.getElementById(id), KEY="eloquvia.rc38.writing.v1";
let data={scores:{},drafts:{},checks:{}},clinic=CLINICS[0],qIndex=0,score=0,locked=false,done=false,ordered=[],drillIndex=0,seconds=0,interval=null,deadline=0,storage=true;
const key=()=>clinic.id+":"+drillIndex;
try{
  const raw=JSON.parse(localStorage.getItem(KEY)||"{}");
  for(const c of CLINICS){
    const n=raw?.scores?.[c.id];if(Number.isInteger(n)&&n>=0&&n<=c.items.length)data.scores[c.id]=n;
    for(let i=0;i<c.drills.length;i++){
      const k=c.id+":"+i,v=raw?.drafts?.[k],ch=raw?.checks?.[k];
      if(typeof v==="string")data.drafts[k]=v;
      if(Array.isArray(ch)&&ch.length===4)data.checks[k]=ch.map(x=>x===true);
    }
  }
}catch(e){storage=false;$("storageStatus").textContent="Browser storage could not be read. You can still practise and download your work."}
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(data));storage=true;return true}
  catch(e){storage=false;$("storageStatus").textContent="Browser storage is unavailable or full; download your drafts before leaving.";return false}
}
function menu(){
  const count=Object.keys(data.scores).length;
  $("overall").textContent=count+" of "+CLINICS.length+" knowledge checks completed";
  $("overallBar").value=count;$("menu").replaceChildren();
  for(const c of CLINICS){
    const b=document.createElement("button"),sm=document.createElement("small");b.textContent=c.title;b.type="button";
    b.setAttribute("aria-pressed",String(c===clinic));
    sm.textContent=Object.prototype.hasOwnProperty.call(data.scores,c.id)?"Best: "+data.scores[c.id]+"/"+c.items.length:c.criterion;
    b.append(sm);b.onclick=()=>openClinic(c);$("menu").append(b);
  }
}
function openClinic(c,focus=true){
  clinic=c;qIndex=score=0;locked=done=false;
  $("criterion").textContent=c.criterion;$("clinicTitle").textContent=c.title;$("intro").textContent=c.lesson;
  $("steps").replaceChildren(...c.steps.map(s=>{const li=document.createElement("li");li.textContent=s;return li}));
  $("drill").replaceChildren(...c.drills.map((d,i)=>new Option(d[0],String(i))));
  drillIndex=0;renderDrill();renderQuestion();menu();if(focus)$("clinicTitle").focus();
}
function renderQuestion(){
  const [prompt,opts]=clinic.items[qIndex];locked=done=false;
  $("questionBox").hidden=false;$("check").hidden=false;$("check").disabled=true;$("next").hidden=true;$("retry").hidden=true;$("feedback").hidden=true;$("result").textContent="";
  $("question").textContent=prompt;$("quizCount").textContent="Question "+(qIndex+1)+" of "+clinic.items.length;$("quizBar").max=clinic.items.length;$("quizBar").value=qIndex;
  ordered=opts.map((_,i)=>i);
  for(let i=ordered.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ordered[i],ordered[j]]=[ordered[j],ordered[i]]}
  $("options").replaceChildren(...ordered.map(i=>{
    const label=document.createElement("label"),radio=document.createElement("input"),span=document.createElement("span");
    label.className="option";radio.type="radio";radio.name="answer";radio.value=String(i);span.textContent=opts[i];
    radio.onchange=()=>$("check").disabled=false;label.append(radio,span);return label;
  }));
}
$("check").onclick=()=>{
  if(locked||done)return;const val=document.querySelector('input[name="answer"]:checked');if(!val)return;
  locked=true;const [,opts,correct,why]=clinic.items[qIndex],choice=Number(val.value),ok=choice===correct;
  if(ok)score++;
  document.querySelectorAll(".option").forEach(el=>{const r=el.querySelector("input");r.disabled=true;if(+r.value===correct)el.classList.add("correct");else if(+r.value===choice)el.classList.add("incorrect")});
  $("feedback").textContent=(ok?"Correct. ":"Not quite. Correct answer: "+opts[correct]+" — ")+why;
  $("feedback").classList.toggle("bad",!ok);$("feedback").hidden=false;$("check").disabled=true;$("next").hidden=false;
  $("next").textContent=qIndex===clinic.items.length-1?"See result":"Next question";$("quizBar").value=qIndex+1;
};
$("next").onclick=()=>{
  if(!locked||done)return;if(++qIndex<clinic.items.length){renderQuestion();$("quizTitle").focus();return}
  done=true;data.scores[clinic.id]=Math.max(data.scores[clinic.id]??0,score);save();menu();
  $("questionBox").hidden=true;$("feedback").hidden=true;$("check").hidden=true;$("next").hidden=true;$("retry").hidden=false;
  $("result").textContent="Completed: "+score+" / "+clinic.items.length+". "+(score===clinic.items.length?"Excellent understanding; apply the skill in your writing.":"Review the explanations and apply the skill in your writing.")+" This is not an IELTS band score.";
  $("retry").focus();
};
$("retry").onclick=()=>{qIndex=score=0;renderQuestion();$("quizTitle").focus()};
function halt(){clearInterval(interval);interval=null}
function paint(){$("timer").textContent=Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0");$("timerStart").disabled=!!interval||!seconds;$("timerPause").disabled=!interval}
function tick(){seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(!seconds){halt();$("timerStatus").textContent="Time is up. You can still revise your response."}paint()}
$("timerStart").onclick=()=>{if(interval||!seconds)return;deadline=Date.now()+seconds*1000;interval=setInterval(tick,200);$("timerStatus").textContent="Timer running.";paint()};
$("timerPause").onclick=()=>{if(!interval)return;tick();if(seconds){halt();$("timerStatus").textContent="Timer paused.";paint()}};
$("timerReset").onclick=()=>{halt();seconds=clinic.drills[drillIndex][4];$("timerStatus").textContent="Timer reset.";paint()};
function wordCount(){const value=$("draft").value.trim();$("wordCount").textContent=(value?value.split(/\s+/u).length:0)+" words"}
function renderDrill(){
  halt();const d=clinic.drills[drillIndex];$("drillPrompt").textContent=d[1];$("drillTip").textContent="Focus: "+d[2];$("model").textContent=d[3];$("modelGuide").textContent=d[2];$("modelDetails").open=false;
  seconds=d[4];$("timerStatus").textContent="Ready when you are.";paint();
  $("draft").value=data.drafts[key()]??"";wordCount();$("draftStatus").textContent=storage?"Drafts save as you type.":"Download your draft before leaving.";
  document.querySelectorAll(".reviewCheck").forEach((el,i)=>el.checked=!!data.checks[key()]?.[i]);
}
$("drill").onchange=()=>{drillIndex=Number($("drill").value);renderDrill()};
$("draft").oninput=()=>{data.drafts[key()]=$("draft").value;wordCount();$("draftStatus").textContent=save()?"Draft saved on this device.":"Draft not saved; download it before leaving."};
document.querySelectorAll(".reviewCheck").forEach(el=>el.onchange=()=>{data.checks[key()]=Array.from(document.querySelectorAll(".reviewCheck"),c=>c.checked);save()});
$("clearDraft").onclick=()=>{if(!confirm("Clear this drill's draft and reflection checks?"))return;delete data.drafts[key()];delete data.checks[key()];save();renderDrill()};
$("clearProgress").onclick=()=>{if(!confirm("Clear all Writing Clinic scores, drafts and reflections on this device? This cannot be undone."))return;data={scores:{},drafts:{},checks:{}};save();openClinic(clinic,false)};
$("saveDraft").onclick=()=>{
  if(!$("draft").value.trim()){$("draftStatus").textContent="Write a response before downloading.";return}
  const d=clinic.drills[drillIndex],body=["ELOQUVIA Writing Skills Clinic",clinic.title+" — "+d[0],"Prompt: "+d[1],"Your response:",$("draft").value,$("wordCount").textContent,"Reflection: "+Array.from(document.querySelectorAll(".reviewCheck")).filter(x=>x.checked).map(x=>x.parentElement.textContent.trim()).join("; ")].join("\n\n");
  const url=URL.createObjectURL(new Blob([body],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download="eloquvia-writing-"+clinic.id+"-"+(drillIndex+1)+".txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
};
window.addEventListener("pagehide",halt);
openClinic(clinic,false);
