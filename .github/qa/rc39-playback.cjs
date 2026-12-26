const {chromium,firefox,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
let failures=0;
for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 if(process.env.RC39_BROWSER && process.env.RC39_BROWSER!==name)continue;
 const browser=await engine.launch({headless:true});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.route('**/english-learning/ielts-practice/index.html',async route=>{
 const html=fs.readFileSync('english-learning/ielts-practice/index.html','utf8');
 assert(html.includes('const RECORDED_TRACKS={}'));
 await route.fulfill({contentType:'text/html',body:html.replace('const RECORDED_TRACKS={}','const RECORDED_TRACKS={L1:"rc39-test.wav",L2:"rc39-missing.wav"}')});
 });
 await page.route('**/rc39-test.wav',route=>route.fulfill({contentType:'audio/wav',body:fs.readFileSync('/tmp/rc39-test.wav')}));
 await page.route('**/rc39-missing.wav',route=>route.fulfill({status:404,body:'missing'}));
 await page.goto('http://127.0.0.1:8765/english-learning/ielts-practice/index.html#listening');
 await page.locator('nav button[data-p="listening"]').click();
 await page.locator('[data-play="L1"]').click();
 await page.waitForFunction(()=>document.querySelector('#st_L1').textContent.includes('Playing recorded'));
 await page.locator('#set_L1 [data-stop]').evaluate(el=>el.click());
 console.log(name+' after stop: '+await page.locator('#st_L1').textContent());
 await page.waitForFunction(()=>document.querySelector('#st_L1').textContent.includes('Playback stopped'));
 await page.locator('[data-play="L1"]').click();
 await page.waitForFunction(()=>document.querySelector('#st_L1').textContent.includes('Already played'));
 await page.locator('#replayMode').check();
 await page.locator('[data-play="L1"]').click();
 await page.waitForFunction(()=>document.querySelector('#st_L1').textContent.includes('Finished'),{},{timeout:15000});
 await page.locator('[data-play="L2"]').click();
 await page.waitForFunction(()=>document.querySelector('#st_L2').textContent.includes('Recording unavailable'));
 console.log(name+': play, stop, replay, finish, missing file passed');
 }catch(e){failures++;console.error(name+' FAILED',e);}finally{await browser.close();}
}
if(failures)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
