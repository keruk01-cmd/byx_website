// Isolated font/layout checks: no production connections or CMS writes.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.BYX_PLAYWRIGHT_MODULE||'playwright');
const out=path.resolve(__dirname,'../test-results/font-rollout');fs.mkdirSync(out,{recursive:true});
const source=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8').replace(/window\.BYX_CONFIG\s*=\s*\{[\s\S]*?\};/,"window.BYX_CONFIG={url:'',key:'',bucket:'media'};").replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase[^>]+><\/script>/,'');
const server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html;charset=utf-8');r.end(source);});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'}),errors=[],results=[];
 try{for(const width of [1440,1024,881,390,320]){
  const p=await browser.newPage({viewport:{width,height:900}});p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+server.address().port);await p.waitForFunction(()=>DB.ready);await p.evaluate(()=>document.fonts.ready);
  assert(await p.evaluate(()=>document.fonts.check('700 24px "BYX GRID Round"','ARCHITECTS 성수동')));
  await p.waitForFunction(()=>!spinning);
  const checkFont=async sel=>assert(await p.locator(sel).first().evaluate(el=>{const s=getComputedStyle(el);return s.fontFamily.startsWith('"BYX GRID Round"')&&s.fontWeight==='700';}),sel);
  await checkFont('#brand');await checkFont('.card .nm');
  const checkOverflow=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow '+width);
  await checkOverflow();
  if(width>880){await checkFont('#nav a');await checkFont('.nav-ink-word');assert(await p.evaluate(()=>document.querySelector('#brand').getBoundingClientRect().right<document.querySelector('#nav').getBoundingClientRect().left),'header overlap');}
  for(const word of ['ARCHITECTS','LANDSCAPE','COMMUNICATION','BYX']){
   await p.evaluate(w=>setStatic(w),word);
   assert(await p.evaluate(()=>{const a=slot.getBoundingClientRect(),b=reel.querySelector('.w').getBoundingClientRect();return b.left>=a.left-1&&b.right<=a.right+1&&b.top>=a.top-1&&b.bottom<=a.bottom+1;}),'slot clipping '+word+' '+width);
  }
  await p.evaluate(()=>setStatic('ARCHITECTS'));await p.screenshot({path:path.join(out,'grid-'+width+'.png')});
  await p.locator('#brand').click();await p.waitForTimeout(200);await p.locator('#brand').click();await p.waitForFunction(()=>!spinning);assert(await p.evaluate(()=>LANDING.includes(currentWord)));
  if(width<=880){await p.locator('#burger').click();await p.waitForFunction(()=>document.body.classList.contains('menu'));await p.waitForTimeout(500);await checkFont('#mobnav .links a');assert(await p.locator('#mobnav .links a').first().isVisible());await p.screenshot({path:path.join(out,'menu-'+width+'.png')});await p.locator('#burger').click();}
  await p.locator('[data-view="index"]').click();await checkFont('table.idx .c-name');await checkOverflow();
  await p.evaluate(()=>location.hash='#/project/2604');await p.waitForSelector('.pd-head');await checkFont('.pd-head h1');
  await p.locator('.pd-head h1').evaluate(e=>e.textContent='성수동 ARCHITECTURE LANDSCAPE COMMUNITY CENTER');await checkOverflow();
  await p.waitForTimeout(500);await p.screenshot({path:path.join(out,'detail-'+width+'.png')});
  await p.waitForFunction(()=>!spinning);await p.emulateMedia({reducedMotion:'reduce'});await p.locator('#brand').click();assert(await p.evaluate(()=>!spinning));
  results.push({width,font:true,slotFit:true,spinExtension:true,menu:true,gridAndIndex:true,longTitle:true,reducedMotion:true});await p.close();
 }assert.deepEqual(errors,[]);fs.writeFileSync(path.join(out,'font-results.json'),JSON.stringify({results,errors},null,2));console.log(JSON.stringify({results,errors}));
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
