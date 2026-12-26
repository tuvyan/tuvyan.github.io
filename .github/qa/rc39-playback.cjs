const {chromium,firefox,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
let failures=0;
for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 if(process.env.RC39_BROWSER && process.env.RC39_BROWSER!==name)continue;
 const browser=await engine.launch({headless:true,...(name==='chromium'&&process.env.RC39_CHROME_BIN?{executablePath:process.env.RC39_CHROME_BIN,args:['--no-sandbox']}: {})});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{const Orig=window.Audio;window.Audio=function(...args){const a=new Orig(...args);a.addEventListener('error',()=>console.error('Native audio error',a.error?.code,a.error?.message));return a};window.Audio.prototype=Orig.prototype;});
 page.on('console',m=>{if(m.type()==='error'&&m.text().includes('Native audio error'))console.log(m.text())});
 await page.route('**/english-learning/ielts-practice/index.html',async route=>{
 const html=fs.readFileSync('english-learning/ielts-practice/index.html','utf8');
 assert(html.includes('const RECORDED_TRACKS={}'));
 await route.fulfill({contentType:'text/html',body:html.replace('const RECORDED_TRACKS={}','const RECORDED_TRACKS='+JSON.stringify(Object.fromEntries(Array.from({length:10},(_,i)=>['L'+(i+1),'rc39-test-'+(i+1)+'.mp3']))))});
 });
 await page.route('**/rc39-test-*.mp3',async route=>{
 const body=fs.readFileSync(process.env.RC39_SAMPLE||'/tmp/rc39-test.mp3');
 const range=route.request().headers().range;
 const m=range&&/^bytes=(\d+)-(\d*)$/.exec(range);
 const headers={'accept-ranges':'bytes','content-type':'audio/mpeg'};
 if(m){const start=Number(m[1]),end=Math.min(m[2]?Number(m[2]):body.length-1,body.length-1);
 if(start>end)return route.fulfill({status:416,headers:{'content-range':'bytes */'+body.length}});
 return route.fulfill({status:206,headers:{...headers,'content-range':`bytes ${start}-${end}/${body.length}`,'content-length':String(end-start+1)},body:body.subarray(start,end+1)});}
 return route.fulfill({status:200,headers,body});
 });
 await page.route('**/rc39-missing.wav',route=>route.fulfill({status:404,body:'missing'}));
 await page.goto('http://127.0.0.1:8765/english-learning/ielts-practice/index.html#listening');
 await page.locator('nav button[data-p="listening"]').click();
 assert((await page.locator('#ttsInfo').textContent()).includes('AI-generated voices'));
 assert.equal(await page.locator('#listeningVoiceSettings').isVisible(),false);
 assert.equal(await page.locator('#listening .q').count(),52);
 await page.locator('[data-play="L1"]').click();
 await page.waitForFunction(()=>document.querySelector('#st_L1').textContent.includes('Playing recorded'));
 try{await page.waitForFunction(()=>activeRecording&&activeRecording.audio.currentTime>0.15,{},{timeout:10000});}catch(e){console.error('Media diagnostics',await page.evaluate(()=>{const a=activeRecording?.audio;return {status:document.querySelector('#st_L1').textContent,paused:a?.paused,readyState:a?.readyState,networkState:a?.networkState,duration:a?.duration,currentTime:a?.currentTime,error:a?.error?.message,format:new Audio().canPlayType('audio/mpeg')}}));throw e;}
 await page.locator('#set_L1 [data-stop]').click();
 console.log(name+' after stop: '+await page.locator('#st_L1').textContent());
 await page.waitForFunction(()=>document.querySelector('#st_L1').textContent.includes('Playback stopped'));
 await page.locator('[data-play="L1"]').click();
 await page.waitForFunction(()=>document.querySelector('#st_L1').textContent.includes('Already played'));
 await page.locator('#replayMode').check();
 await page.locator('[data-play="L1"]').click();
 await page.waitForFunction(()=>document.querySelector('#st_L1').textContent.includes('Playing recorded'));
 await page.waitForFunction(()=>activeRecording && Number.isFinite(activeRecording.audio.duration) && activeRecording.audio.duration>1);
 // Use an actual decoded track; seek near the end to exercise the native ended event without waiting a full minute.
 await page.evaluate(()=>{const a=activeRecording.audio;a.currentTime=Math.max(0,a.duration-1)});
 await page.waitForFunction(()=>document.querySelector('#st_L1').textContent.includes('Finished'),{},{timeout:30000});
 for(let i=2;i<=10;i++){
   const id='L'+i;
   await page.locator('[data-play="'+id+'"]').click();
   await page.waitForFunction(id=>document.querySelector('#st_'+id).textContent.includes('Playing recorded'),id);
   await page.waitForFunction(()=>activeRecording&&activeRecording.audio.currentTime>0.05);
   await page.locator('#set_'+id+' [data-stop]').click();
 }
 await page.evaluate(()=>{RECORDED_TRACKS.L2='rc39-missing.wav'});
 await page.locator('[data-play="L2"]').click();
 await page.waitForFunction(()=>document.querySelector('#st_L2').textContent.includes('Recording unavailable'));
 assert.deepEqual(errors,[]);
 assert.equal(await page.locator('#set_L1 .q').count(),6);
 console.log(name+': all ten fixture routes, play, stop, replay, native finish, missing file passed; no page errors');
 }catch(e){failures++;console.error(name+' FAILED',e);}finally{await browser.close();}
}
if(failures)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
