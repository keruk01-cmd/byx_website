const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.env.BYX_PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'test-results/admin-refinements');fs.mkdirSync(out,{recursive:true});
const source=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/window\.BYX_CONFIG\s*=\s*\{[\s\S]*?\};/,"window.BYX_CONFIG={url:'',key:'',bucket:'media'};").replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/[^\"]+"><\/script>/,'');
const server=http.createServer((req,res)=>{res.writeHead(200,{'Content-Type':'text/html;charset=utf-8'});res.end(source);});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'}),errors=[];
 try{for(const width of [1440,390,320]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://t1.kakaocdn.net/**',r=>r.fulfill({contentType:'text/javascript',body:`window.kakao={Postcode:class{constructor(options){this.options=options}embed(el){const b=document.createElement('button');b.textContent='테스트 주소 선택';b.onclick=()=>this.options.oncomplete({userSelectedType:'R',roadAddress:'서울특별시 세종대로 110'});el.append(b)}}}` }));
  await page.goto('http://127.0.0.1:'+server.address().port+'/#/admin');await page.waitForSelector('#lform');await page.locator('#lform .submit').click();await page.waitForSelector('[data-act=new]');
  assert((await page.locator('.admin-heading h1').evaluate(el=>getComputedStyle(el).fontFamily)).includes('BYX GRID'));
  await page.locator('[data-card-edit] .tt').first().click();await page.waitForSelector('[data-k=code]');await page.locator('[data-act=cancel]').click();
  await page.locator('[data-act=new]').click();const code=await page.locator('[data-k=code]').inputValue();assert(code.startsWith(String(new Date().getFullYear()).slice(-2)));
  assert(await page.evaluate(()=>!DB.projects.some(p=>p.code===AD.draft.code)));
  await page.locator('[data-k=name]').fill('새 프로젝트');await page.locator('[data-part-role="0"]').fill('Design');await page.locator('[data-part-name="0"]').fill('김철수');await page.locator('[data-project-person-add]').click();await page.locator('[data-part-role="1"]').fill('PM');await page.locator('[data-part-name="1"]').fill('박영희');await page.locator('[data-part-remove="0"]').click();
  assert.equal(await page.evaluate(()=>AD.draft.people),'PM | 박영희');
  await page.locator('[data-k=date_start_input]').fill('2024.02.29');await page.locator('[data-k=date_end_input]').fill('2026.12');assert.equal(await page.locator('[data-project-calendar=date_start_input]').inputValue(),'2024-02-29');
  await page.locator('[data-search-address]').click();await page.getByText('테스트 주소 선택').click();assert.equal(await page.locator('[data-k=loc]').inputValue(),'서울특별시 세종대로 110');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:path.join(out,'editor-'+width+'.png'),fullPage:true});
  await page.locator('[data-act=save]').click();await page.waitForSelector('[data-act=new]');const saved=await page.evaluate(c=>DB.projects.find(p=>p.code===c),code);assert.equal(saved.people,'PM | 박영희');assert.equal(saved.year,2024);assert.equal(saved.month,2);assert.equal(saved.date_end,'2026.12');
  await page.locator('[data-tab=posts]').click();await page.locator('[data-card-edit]').first().focus();await page.keyboard.press('Enter');await page.waitForSelector('[data-act=save]');await page.locator('[data-act=cancel]').click();
  await page.locator('[data-tab=about]').click();const columns=()=>page.locator('.pshots').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);assert.equal(await columns(),width===1440?4:1);await page.locator('[data-person-add]').click();assert.equal(await columns(),width===1440?4:1);await page.screenshot({path:path.join(out,'people-'+width+'.png'),fullPage:true});
  await page.evaluate(()=>{AD.draft=null;location.hash='#/about'});await page.locator('[data-person="0"]').click();assert.equal(await page.locator('.profile-photo img').evaluate(el=>getComputedStyle(el).objectFit),'contain');await page.screenshot({path:path.join(out,'profile-'+width+'.png')});await page.getByRole('button', {name:'직원 소개 닫기'}).click();
  await page.evaluate(()=>{const img=(w,h)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#444"/></svg>`);DB.projects[0].img=img(1600,400);DB.projects[0].shots=[img(1600,400),img(400,1000),img(800,800)];location.hash='#/project/'+DB.projects[0].code;});await page.waitForSelector('.cover-plane');await page.waitForFunction(()=>[...document.querySelectorAll('.cover-surface img')].every(i=>i.complete&&i.naturalWidth));
  await page.waitForFunction(()=>[...document.querySelectorAll('.cover-plane')].every(p=>Math.abs(p.offsetWidth/p.offsetHeight-p.querySelector('img').naturalWidth/p.querySelector('img').naturalHeight)<.04));const ratios=await page.locator('.cover-plane').evaluateAll(planes=>planes.map(p=>{const i=p.querySelector('img');return [p.offsetWidth/p.offsetHeight,i.naturalWidth/i.naturalHeight]}));ratios.forEach(([a,b])=>assert(Math.abs(a-b)<.04,`${a} != ${b}`));await page.screenshot({path:path.join(out,'gallery-'+width+'.png')});
  await page.locator('.gal-track').focus();await page.keyboard.press('End');assert.equal(await page.locator('.project-gallery').getAttribute('data-at-end'),'true');await page.close();
 }assert.deepEqual(errors,[]);console.log('PASS: 1440/390/320 admin inputs, save roundtrip, cards, people, image ratios, gallery keyboard; no page errors');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});



