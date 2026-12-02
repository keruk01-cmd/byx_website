const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.BYX_PLAYWRIGHT_MODULE||'playwright');
const out=path.resolve(__dirname,'../test-results/title-loop');fs.mkdirSync(out,{recursive:true});
const source=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8').replace(/window\.BYX_CONFIG\s*=\s*\{[\s\S]*?\};/,"window.BYX_CONFIG={url:'',key:'',bucket:'media'};").replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase[^>]+><\/script>/,'');
const server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html;charset=utf-8');r.end(source);});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'}),errors=[],results=[];
try{for(const width of [1440,390,320]){
 const p=await browser.newPage({viewport:{width,height:900}});p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:'+server.address().port);await p.waitForFunction(()=>DB.ready);await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>{DB.projects[0].name='Seongsu architecture community center 성수동 복합문화공간';DB.projects[1].name='BYX';render();});
 async function check(sel){
  const e=p.locator(sel).first();await p.waitForFunction(s=>document.querySelector(s)?.classList.contains('is-overflowing'),sel);
  const data=await e.evaluate(el=>{const t=el.firstElementChild,a=t.getAnimations()[0],f=t.firstElementChild,c=t.lastElementChild;const duration=a.effect.getTiming().duration;a.pause();a.currentTime=0;const start=f.getBoundingClientRect().left;a.currentTime=duration*.5;const middle=f.getBoundingClientRect().left;a.currentTime=duration-.01;const end=c.getBoundingClientRect().left;return {start,middle,end,height:el.getBoundingClientRect().height,line:parseFloat(getComputedStyle(el).lineHeight),copies:[f.textContent,c.textContent],hidden:c.getAttribute('aria-hidden'),whiteSpace:getComputedStyle(el).whiteSpace};});
  assert(data.middle<data.start-10);assert(Math.abs(data.end-data.start)<.2,'loop continuity');assert(Math.abs(data.height-data.line)<1,'one line');assert.equal(data.hidden,'true');assert.equal(data.copies[0],data.copies[1]);assert.equal(data.whiteSpace,'nowrap');
  await e.evaluate(el=>{const a=el.firstElementChild.getAnimations()[0];a.currentTime=0;a.play();});
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow');return data;
 }
 const grid=await check('.card .project-title');assert.equal(await p.locator('.card').nth(1).locator('.is-overflowing').count(),0);
 await p.waitForFunction(()=>getComputedStyle(document.querySelector('.card .project-title-track')).animationPlayState==='running');const before=await p.locator('.card .project-title-track').first().evaluate(el=>el.getBoundingClientRect().x);await p.waitForTimeout(200);assert(await p.locator('.card .project-title-track').first().evaluate((el,x)=>el.getBoundingClientRect().x<x-2,before),'live leftward movement');
 await p.locator('.card .project-title').first().hover();assert.equal(await p.locator('.card .project-title-track').first().evaluate(el=>getComputedStyle(el).animationPlayState),'paused');await p.mouse.move(0,0);
 await p.evaluate(()=>refreshWorksResults());await p.waitForFunction(()=>document.querySelector('.card .project-title')?.classList.contains('is-overflowing'));
 await p.waitForTimeout(500);await p.screenshot({path:path.join(out,'grid-'+width+'.png')});
 await p.locator('[data-view="index"]').click();await check('.c-name .project-title');
 await p.evaluate(()=>location.hash='#/project/2604');await p.waitForSelector('.pd-head');await check('.pd-head .project-title');await p.waitForTimeout(500);await p.screenshot({path:path.join(out,'detail-'+width+'.png')});
 await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(100);assert.equal(await p.locator('.pd-head .project-title-track').evaluate(el=>el.getAnimations().length),0);
 assert(await p.locator('.pd-head .project-title').evaluate(el=>{el.scrollLeft=100;return el.scrollLeft===100;}),'reduced motion manual scroll');
 await p.setViewportSize({width:320,height:900});await p.waitForTimeout(100);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await p.evaluate(()=>{PV.view='grid';location.hash='#/';});await p.waitForSelector('.grid');await p.emulateMedia({reducedMotion:'no-preference'});
 await p.evaluate(()=>{DB.projects=Array.from({length:40},(_,i)=>({...DB.projects[0],id:'long-'+i,code:'L'+i}));PV.shown=BATCH;render();});
 await p.locator('#more').scrollIntoViewIfNeeded();await p.waitForFunction(()=>document.querySelectorAll('.card').length>BATCH);await p.waitForTimeout(100);
 assert(await p.locator('.card').last().locator('.project-title').evaluate(el=>el.classList.contains('is-overflowing')),'infinite title binding');
 await p.evaluate(()=>location.hash='#/admin');await p.waitForSelector('#lform');assert.equal(await p.locator('.project-title-track').count(),0);
 results.push({width,grid,loop:true,index:true,detail:true,reducedMotion:true,resize:true,infinite:true});await p.close();
}assert.deepEqual(errors,[]);fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({results,errors},null,2));console.log(JSON.stringify({results,errors}));
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
