const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.env.BYX_PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'test-results/project-zoom-edge');fs.mkdirSync(out,{recursive:true});
const source=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/window\.BYX_CONFIG\s*=\s*\{[\s\S]*?\};/,"window.BYX_CONFIG={url:'',key:'',bucket:'media'};").replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase[^>]+><\/script>/,'');
const server=http.createServer((q,r)=>{r.writeHead(200,{'Content-Type':'text/html;charset=utf-8'});r.end(source)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'}),errors=[];
try{for(const width of [1440,390,320]){
 const page=await browser.newPage({viewport:{width,height:900}});page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/#/project/2604');await page.waitForSelector('.project-gallery');
 await page.locator('.cover-surface').first().click();await page.waitForSelector('.project-zoom[open]');assert.equal(await page.evaluate(()=>document.body.style.overflow),'hidden');
 await page.mouse.move(width/2,450);await page.mouse.down();await page.mouse.move(width/2+30,480,{steps:5});await page.mouse.up();assert.notEqual(await page.locator('.project-zoom img').evaluate(el=>el.style.getPropertyValue('--zoom-x')),'0px');
 await page.locator('[data-zoom-in]').click();assert(+(await page.locator('.project-zoom').getAttribute('data-scale'))>1);await page.locator('[data-zoom-out]').click();assert.equal(+(await page.locator('.project-zoom').getAttribute('data-scale')),1);
 await page.screenshot({path:path.join(out,'zoom-'+width+'.png')});await page.mouse.click(5,100);await page.waitForSelector('.project-zoom',{state:'detached'});assert.equal(await page.evaluate(()=>document.body.style.overflow),'');
 await page.locator('.gal-track').focus();await page.keyboard.press('Enter');await page.mouse.move(width/2,450);await page.mouse.wheel(0,120);await page.mouse.wheel(0,120);await page.waitForSelector('.project-zoom',{state:'detached'});
 await page.locator('.gal-track').focus();await page.keyboard.press('Enter');await page.keyboard.press('Escape');await page.waitForSelector('.project-zoom',{state:'detached'});
 // Pinch using the browser's touch input pipeline.
 await page.locator('.gal-track').focus();await page.keyboard.press('Enter');const cdp=await page.context().newCDPSession(page);
 const touch=(type,dx)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:width/2-dx,y:450,id:1},{x:width/2+dx,y:450,id:2}]});
 await touch('touchStart',70);await touch('touchMove',95);assert(+(await page.locator('.project-zoom').getAttribute('data-scale'))>1.1);await touch('touchMove',25);await touch('touchEnd');await page.waitForSelector('.project-zoom',{state:'detached'});await cdp.detach();
 await page.locator('.gal-track').focus();await page.keyboard.press('Enter');await page.evaluate(()=>location.hash='#/');await page.waitForSelector('[data-works-results]');assert.equal(await page.locator('.project-zoom').count(),0);assert.equal(await page.evaluate(()=>document.body.style.overflow),'');
 for(const view of ['grid','index']){
  await page.evaluate(v=>{PV.view=v;PV.shown=999;render();scrollTo(0,0)},view);await page.mouse.move(width/2,300);await page.mouse.wheel(0,-220);await page.waitForTimeout(30);assert(await page.locator('[data-works-results]').evaluate(el=>parseFloat(getComputedStyle(el).translate.split(' ')[1])>0),'Top rebound '+view);
  await page.waitForTimeout(1200);assert.equal(await page.locator('[data-works-results]').evaluate(el=>el.style.translate),'');
  await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await page.mouse.wheel(0,220);await page.waitForTimeout(30);assert(await page.locator('[data-works-results]').evaluate(el=>parseFloat(getComputedStyle(el).translate.split(' ')[1])<0),'Bottom rebound '+view);await page.waitForTimeout(1200);
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.evaluate(()=>scrollTo(0,0));await page.mouse.wheel(0,-220);assert.equal(await page.locator('[data-works-results]').evaluate(el=>el.style.translate),'');
 await page.evaluate(()=>location.hash='#/about');await page.waitForSelector('.people');assert.equal(await page.evaluate(()=>document.documentElement.style.overscrollBehaviorY),'');await page.close();
}assert.deepEqual(errors,[]);console.log('PASS: 1440/390/320 zoom, wheel/pinch dismiss, backdrop, Escape, focus, route cleanup, grid/index edge springs and reduced motion');}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
