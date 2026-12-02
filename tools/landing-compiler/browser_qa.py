from playwright.sync_api import sync_playwright
from pathlib import Path
import json
P=Path(__file__).resolve().parent;site=P/'site';report=[];previews=P/'previews';previews.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'],timeout=12000)
 for width,height in [(1440,1000),(390,844)]:
  page=b.new_page(viewport={'width':width,'height':height},device_scale_factor=1);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  for file in sorted(site.glob('*.html')):
   errors.clear();page.goto(file.as_uri(),wait_until='domcontentloaded',timeout=7000)
   data=page.evaluate('''async()=>{await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{})}));return {overflow:document.documentElement.scrollWidth>innerWidth,images:document.images.length,broken:[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src),h1:document.querySelectorAll('h1').length,cta:[...document.querySelectorAll('footer button')].length}}''')
   if file.name in ['workwear-brand-v2.html','shared-studio.html','science-school.html','machining-service.html']:
    page.screenshot(path=str(previews/f'{file.stem}-{width}.png'),full_page=True,timeout=10000)
   if file.name=='software-studio.html':
    form=page.locator('form.scenario').first;form.locator('input[name=receipts]').fill('6000'); data['scenario_test']=form.locator('output[name=net]').inner_text();assert data['scenario_test']=='2,200'
   if file.name!='index.html':
    page.locator('footer button').click();data['contact_dialog']=page.locator('#contact').evaluate('e=>e.open');page.locator('#contact button').click()
   data['page_errors']=errors[:];data['file']=file.name;data['viewport']=width;report.append(data)
  page.close()
 b.close()
(P/'browser_qa.json').write_text(json.dumps(report,indent=2));print('checks',len(report),'overflow',[(r['file'],r['viewport']) for r in report if r['overflow']],'broken',sum(len(r['broken']) for r in report),'errors',sum(len(r['page_errors']) for r in report))
