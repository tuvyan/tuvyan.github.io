const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base='http://127.0.0.1:8765/english-learning/ielts-practice/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await browser.newContext({viewport:{width:1280,height:900},acceptDownloads:true});
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(base+'#writing');await p.locator('#writing').waitFor({state:'visible'});await p.getByRole('link',{name:'Open Writing Skills Clinic'}).click();
 assert.ok(p.url().endsWith('/writing-clinic/'));
 const bank=await p.evaluate(()=>CLINICS);
 assert.equal(bank.length,8);assert.equal(bank.reduce((n,c)=>n+c.items.length,0),80);assert.equal(bank.reduce((n,c)=>n+c.drills.length,0),24);
 assert.equal(new Set(bank.flatMap(c=>c.items.map(i=>i[0]))).size,80);
 for(let i=0;i<bank.length;i++){
   const c=bank[i];await p.locator('#menu button').nth(i).click();assert.equal(await p.locator('#clinicTitle').innerText(),c.title);assert.equal(await p.locator('#intro').innerText(),c.lesson);
   for(let j=0;j<c.drills.length;j++){
     const d=c.drills[j];await p.locator('#drill').selectOption(String(j));assert.equal(await p.locator('#drillPrompt').innerText(),d[1]);assert.equal(await p.locator('#timer').innerText(),Math.floor(d[4]/60)+':'+String(d[4]%60).padStart(2,'0'));
     assert.ok(await p.locator('#model').isHidden());await p.locator('#modelDetails summary').click();assert.equal(await p.locator('#model').innerText(),d[3]);
     await p.locator('#draft').fill('Test draft '+i+' '+j);assert.equal(await p.locator('#wordCount').innerText(),'4 words');
     await p.locator('.reviewCheck').first().check();
   }
   for(let j=0;j<c.items.length;j++){
     const [q,opts,answer,why]=c.items[j];assert.equal(opts.length,3);assert.equal(new Set(opts).size,3);assert.ok(answer>=0&&answer<3&&why);assert.equal(await p.locator('#question').innerText(),q);
     const wrong=i===0&&j===0;const selected=wrong?(answer+1)%3:answer;
     assert.ok(await p.locator('#check').isDisabled());await p.locator('input[name="answer"][value="'+selected+'"]').check();await p.locator('#check').click();
     assert.match(await p.locator('#feedback').innerText(),wrong?/Not quite/:/Correct\./);assert.ok((await p.locator('#feedback').innerText()).includes(why));assert.equal(await p.locator('.option.correct').count(),1);await p.locator('#next').click();
   }
   assert.match(await p.locator('#result').innerText(),i===0?/9 \/ 10/:/10 \/ 10/);
 }
 assert.match(await p.locator('#overall').innerText(),/8 of 8/);await p.reload();assert.match(await p.locator('#overall').innerText(),/8 of 8/);
 for(let i=0;i<8;i++){await p.locator('#menu button').nth(i).click();for(let j=0;j<3;j++){await p.locator('#drill').selectOption(String(j));assert.equal(await p.locator('#draft').inputValue(),'Test draft '+i+' '+j);assert.ok(await p.locator('.reviewCheck').first().isChecked())}}
 await p.locator('#menu button').first().click();await p.locator('#drill').selectOption('0');
 const [download]=await Promise.all([p.waitForEvent('download'),p.locator('#saveDraft').click()]);assert.match(download.suggestedFilename(),/\.txt$/);await download.saveAs('/tmp/rc38-review/draft-test.txt');assert.match(fs.readFileSync('/tmp/rc38-review/draft-test.txt','utf8'),/Test draft 0 0/);
 await p.screenshot({path:'/tmp/rc38-review/desktop.png',fullPage:true});
 await p.setViewportSize({width:390,height:844});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.screenshot({path:'/tmp/rc38-review/mobile.png',fullPage:true});
 await p.setViewportSize({width:320,height:720});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await p.clock.install();await p.locator('#timerStart').click();await p.clock.fastForward(5000);assert.equal(await p.locator('#timer').innerText(),'2:55');await p.locator('#timerPause').click();await p.clock.fastForward(5000);assert.equal(await p.locator('#timer').innerText(),'2:55');await p.locator('#timerStart').click();await p.clock.fastForward(176000);assert.match(await p.locator('#timerStatus').innerText(),/Time is up/);await p.locator('#timerReset').click();assert.equal(await p.locator('#timer').innerText(),'3:00');
 p.once('dialog',d=>d.accept());await p.locator('#clearDraft').click();assert.equal(await p.locator('#draft').inputValue(),'');await p.locator('#drill').selectOption('1');assert.equal(await p.locator('#draft').inputValue(),'Test draft 0 1');
 p.once('dialog',d=>d.accept());await p.locator('#clearProgress').click();assert.match(await p.locator('#overall').innerText(),/0 of 8/);await p.reload();assert.equal(await p.locator('#draft').inputValue(),'');assert.match(await p.locator('#overall').innerText(),/0 of 8/);
 await p.getByRole('link',{name:'IELTS Practice Studio'}).click();await p.locator('#writing').waitFor({state:'visible'});
 assert.deepEqual(errors,[]);
 await browser.close();console.log('PASS: eight lessons, 80 scored questions, 24 drills/models, both feedback branches, saved results/drafts/reflections, word counts, download, clearing, timers, 320/390px layout and original Writing navigation.');
})().catch(e=>{console.error(e);process.exit(1)});
