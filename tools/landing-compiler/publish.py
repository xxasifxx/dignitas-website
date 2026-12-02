"""Private deterministic workbook-driven publishing prototype. No network or publication.
Run: python publish.py --content Commercial_Content_Inputs.xlsx --layouts Dignitas_Generation_Workbook.xlsx --out site
"""
from pathlib import Path
import argparse, json, collections, html, re, math, hashlib, shutil, csv
from artifact_tool import Blob,SpreadsheetFile
from PIL import Image
from dignitas_layout_engine import read_book,compile_pages,split
P=Path(__file__).resolve().parent
E=lambda s:html.escape(str(s),quote=True)
BROAD={'product','manufacturing','workspace','studio','processing'}
def read_sheet(w,name,cols,limit):
 a=w.worksheets.get_item(name).get_range_by_indexes(0,0,limit,cols).values; keys=a[0];return [dict(zip(keys,r)) for r in a[1:] if r[0] not in ('',None)]
def load_inputs(path):
 w=SpreadsheetFile.import_xlsx(Blob.load(str(path))); return read_sheet(w,'Subjects',17,1001),read_sheet(w,'Visual catalogue',13,2001)
def tags(x):return set(split(x))
def topic_score(s,a):
 st=split(s['tags']); at=tags(a['tags']); specific=set(st)-BROAD
 if not st or not (specific&at or st[0] in at):return 0
 return 20*(st[0] in at)+5*len(specific&at)+len(set(st)&at)
def relation_score(s,t):return len(tags(s['related_tags'])&tags(t['tags']))*3+len((tags(s['tags'])-BROAD)&tags(t['tags']))
class Engine:
 def __init__(self,subjects,assets,out):
  self.subjects=subjects;self.assets=[a for a in assets if a['enabled']=='yes' and a['provenance']=='illustrative' and (P/a['path']).is_file()];self.out=out;self.used=collections.Counter();self.families=collections.Counter();self.current=[];self.gaps=[];self.page_id='';self.variant=1;self.section='';self.generated=collections.Counter();self.deliveries={}
 def pick(self,s,role,avoid=None):
  avoid=avoid or set(); candidates=[]
  for a in self.assets:
   if role not in tags(a['roles']) or a['family'] in avoid:continue
   n=topic_score(s,a)
   if not n:continue
   w,h=int(a['width']),int(a['height']); ratio=w/h
   fit=0
   if role in ('panoramic','architectural','hero'):fit=8*(ratio>=1.4)+4*(w>=1000)+3*(a['tone']=='dark')
   if role=='portrait':fit=7*(ratio<1.05)+2*(h>=450)
   if role=='object':fit=3*(ratio>=1)+2*(w>=550)
   if role=='technical':fit=5*(ratio>=0.8)
   if role in ('collection','thumbnail','sequence','multi-image'):fit=3*(w>=350)
   # Strong primary-topic match is non-compensatory; diversity only ranks suitable images.
   score=n*5+fit-5*self.used[a['asset_id']]-7*self.families[a['family']]
   candidates.append((score,a['asset_id'],a))
  if not candidates:return None
  a=sorted(candidates,key=lambda x:(-x[0],x[1]))[0][2];self.used[a['asset_id']]+=1;self.families[a['family']]+=1;return a
 def image(self,a,role,eager=False):
  if not a:return ''
  widths=[480,768,1440] if eager else [400,800]
  orig=P/a['path']; paths=[]
  for width in widths:
   im=Image.open(orig).convert('RGB');im.thumbnail((width,width*2),Image.Resampling.LANCZOS); actual=im.width
   if any(w==actual for w,_ in paths):continue
   dest=self.out/'assets'/f'{a["asset_id"]}-{actual}.webp';dest.parent.mkdir(exist_ok=True)
   budget=150000 if actual>1000 else 85000 if actual>500 else 35000
   if not dest.exists():
    for q in (78,70,62,54,46):
     im.save(dest,'WEBP',quality=q,method=4)
     if dest.stat().st_size<=budget:break
   paths.append((actual,dest.relative_to(self.out).as_posix()));self.deliveries[dest.name]=dest.stat().st_size
  w,path=paths[-1];self.current.append({'component':self.section,'asset_id':a['asset_id'],'family':a['family'],'role':role,'path':path,'width':w,'bytes':(self.out/path).stat().st_size,'topic_match_rule':'subject-tag overlap; asset role match'})
  srcset=', '.join(f'{p} {w}w' for w,p in paths);sizes='100vw' if eager else '(max-width: 760px) 88vw, 42vw'
  return f'<img src="{E(path)}" srcset="{E(srcset)}" sizes="{sizes}" width="{int(a["width"])}" height="{int(a["height"])}" alt="{E(a["alt"])}" style="object-position:{ {"left":"20%","right":"75%"}.get(a["focal"],"50%")} center" {"fetchpriority=high" if eager else "loading=lazy"} decoding="async">'
 def missing(self,role,s):self.gaps.append({'page_id':self.page_id,'variant':self.variant,'component':self.section,'role':role,'subject':s['title']})
 def photo(self,s,role,eager=False,avoid=None):
  a=self.pick(s,role,avoid)
  if not a:self.missing(role,s);return ''
  return self.image(a,role,eager)
 def section_title(self,eyebrow,title):return f'<div class="eyebrow">{E(eyebrow)}</div><h2>{E(title)}</h2>'
 def related(self,s):
  return sorted((t for t in self.subjects if t['id']!=s['id'] and relation_score(s,t)>0),key=lambda t:(-relation_score(s,t),t['id']))[:3]
 def related_cards(self,s,k):
  related=self.related(s); role='thumbnail' if k=='D_INDEX' else 'collection'; cards=[]
  for t in related:
   im='' if k=='D_BANDS' else self.photo(t,role)
   cards.append(f'<article><a href="{E(t["id"])}.html">{im}<div><h3>{E(t["title"])}</h3><p>{E(t["offer"])}</p><span class="editorial-link">Explore the model →</span></div></a></article>')
  if not cards:return ''
  return '<section class="wrap collection '+('index' if k=='D_INDEX' else 'bands' if k=='D_BANDS' else 'mosaic')+'">'+self.section_title('RELATED DIRECTIONS','Other ways to create value')+'<div class="tiles">'+''.join(cards)+'</div></section>'
 def intro(self,s):
  return f'{s["offer"]}. The customers are {s["buyer"].lower()}. The commercial model depends on {s["constraint"].lower()}.'
 def options(self,s):
  return [x.split('~') for x in split(s['options'])]
 def render(self,k,s):
  self.section=k; self.generated[k]+=1; title=s['title']; buyer=s['buyer'];offer=s['offer'];resources=split(s['resources']);steps=split(s['steps']); checks=split(s['checks']);opt=self.options(s);insight=f'{s["constraint"]}. That is the variable to resolve before committing capital.'; intro=self.intro(s); head={'T04':'Establish the operation','T05':'Understand the economics','T07':'Plan the enterprise','T10':'Develop the product','T11':'Specify the purchase','T12':'Put capital to work'}.get(s['intent'],'Explore the enterprise')
  if k.startswith('H_'):
   label=head.upper()+' / COMMERCIAL STUDY'; role={'H_IMM':'panoramic','H_ARCH':'architectural','H_FADE':'hero','H_EXHIBIT':'object'}.get(k); photo=self.photo(s,role,True) if role else '';cls={'H_IMM':'immersive','H_ARCH':'architectural','H_FADE':'fade','H_EXHIBIT':'exhibit','H_ANALYSIS':'analytic','H_DISC':'discover','H_DIRECT':'direct','H_TYPE':'type'}[k]
   if role and not photo:cls='type'
   sub=f'<p>{E(intro)}</p>'
   if k=='H_ANALYSIS' and s['capex_usd'] is not None:sub+=f'<div class="headline-number"><strong>${float(s["capex_usd"]):,.0f}</strong><span>Illustrative initial capital</span></div>'
   if k=='H_DISC':sub+='<p class="editorial-link">'+E(' · '.join(t['title'] for t in self.related(s)))+'</p>'
   return f'<section class="hero {cls}">{photo}<div class="hero-copy"><div class="eyebrow">{E(label)}</div><h1>{E(title)}</h1>{sub}</div></section>'
  if k=='F_QUOTE':return f'<section class="quote"><p>{E(insight)}</p></section>'
  if k in ('F_PORTRAIT','F_OBJECT','F_CUTAWAY','A_RESOURCE'):
   role={'F_PORTRAIT':'portrait','F_OBJECT':'object','F_CUTAWAY':'technical','A_RESOURCE':'object'}[k];photo=self.photo(s,role);cls='cutaway' if k=='F_CUTAWAY' else 'portrait' if k=='F_PORTRAIT' else 'object'
   ttl={'F_PORTRAIT':'The people and capability behind the enterprise','F_OBJECT':'The offer takes a tangible form','F_CUTAWAY':'What the operation needs','A_RESOURCE':'Resources to mobilize'}[k]
   return '<section class="wrap operations '+cls+(' no-photo' if not photo else '')+'"><div>'+self.section_title('OPERATING CAPABILITY',ttl)+f'<p class="lead">{E(offer)}. Revenue comes from {E(s["income"].lower())}.</p><dl>'+''.join(f'<div><dt>{i+1:02}</dt><dd>{E(t)}</dd></div>' for i,t in enumerate(resources))+'</dl></div>'+(f'<figure>{photo}'+('<figcaption>Conceptual illustration; not an existing facility or engineering plan.</figcaption>' if k=='F_CUTAWAY' else '')+'</figure>' if photo else '')+'</section>'
  if k in ('F_REL','F_DIAGONAL','F_SEQUENCE','A_MAP'):
   role='sequence' if k=='F_SEQUENCE' else 'multi-image';chosen=set();items=[]; seq=steps if k in ('F_SEQUENCE','F_DIAGONAL') else [f'Demand: {buyer}',f'Capability: {offer}',f'Commercial exchange: {s["income"]}']
   for i,step in enumerate(seq):
    a=None if k=='A_MAP' else self.pick(s,role,chosen)
    if a:chosen.add(a['family']);photo=self.image(a,role)
    else:photo='';self.missing(role,s) if k!='A_MAP' else None
    items.append(f'<article class="{"has-photo" if photo else "text-step"}">{photo}<div class="eyebrow">{i+1:02} / {"STAGE" if k=="F_SEQUENCE" else "RELATIONSHIP"}</div><h3>{E(step)}</h3></article>')
   cls={'F_REL':'relationship continuous','F_DIAGONAL':'relationship','F_SEQUENCE':'sequence','A_MAP':'flow-diagram'}[k]
   return f'<section class="wrap {cls}">'+self.section_title('HOW VALUE IS CREATED','From requirement to outcome')+'<div class="triptych">'+''.join(items)+'</div></section>'
  if k in ('D_MOSAIC','D_INDEX','D_BANDS'):return self.related_cards(s,k)
  if k in ('A_COMPARE','A_MATRIX'):
   cols=['Capital focus','Operating focus','Main tradeoff'];rows=''.join(f'<tr><th scope="row">{E(n)}</th>'+''.join(f'<td>{E(o[i])}</td>' for o in opt)+'</tr>' for i,n in enumerate(cols,1));heads=''.join(f'<th scope="col">{E(o[0])}</th>' for o in opt)
   return '<section class="compare wrap">'+self.section_title('COMMERCIAL ARRANGEMENTS','Compare the operating alternatives')+f'<div class="tablewrap"><table><thead><tr><th>Decision</th>{heads}</tr></thead><tbody>{rows}</tbody></table></div></section>'
  if k=='A_CHECK':return '<section class="check wrap">'+self.section_title('BEFORE COMMITTING','Qualification and acceptance')+'<div class="checks">'+''.join(f'<article><span>{i+1:02}</span><h3>{E(c)}</h3></article>' for i,c in enumerate(checks))+'</div></section>'
  if k in ('A_CURVE','A_INPUT','A_TOOL'):
   if s['capex_usd'] is None: return '<section class="wrap">'+self.section_title('PLANNING INPUTS','Establish the relevant assumptions')+'<p>'+E(s['constraint'])+'</p></section>'
   cap=float(s['capex_usd']); receipts=float(s['monthly_receipts_usd']); cost=float(s['monthly_cost_usd']);net=receipts-cost;pay=cap/net if net>0 else None; assumptions='Illustrative steady monthly cash receipts less operating cash costs; excludes tax, financing, residual value and working-capital changes. Not an observed return.'
   if k=='A_CURVE':
    months=max(36,math.ceil(pay/12)*12 if pay else 36); v=[-cap+net*m for m in range(0,months+1)];lo=min(v[0],v[-1],0);hi=max(v[0],v[-1],0);span=max(1,hi-lo);X=lambda m:78+630*m/months;Y=lambda x:225-175*(x-lo)/span;pts=' '.join(f'{X(m):.2f},{Y(x):.2f}' for m,x in enumerate(v));ticks=''.join(f'<text x="{X(m):.1f}" y="255" text-anchor="middle">{m}m</text>' for m in sorted({0,months//2,months}));yt=''.join(f'<text x="68" y="{Y(x)+4:.1f}" text-anchor="end">{x/1000:,.0f}k</text>' for x in sorted({lo,0,hi}));cross=f'<circle cx="{X(pay):.2f}" cy="{Y(0):.2f}" r="5" fill="#a47b3e"/>' if pay is not None and pay<=months else ''
    return '<section class="wrap analytic-panel">'+self.section_title('ILLUSTRATIVE SCENARIO','Cumulative net cash position')+f'<div class="chart-grid"><div><div class="headline-number"><strong>{f"{pay:.1f} months" if pay is not None else "No recovery"}</strong><span>Simple capital recovery</span></div><p class="lead">Initial outlay ${cap:,.0f}; monthly net operating cash ${net:,.0f}.</p></div><svg viewBox="0 0 760 280" role="img" aria-label="Illustrative cumulative cash position in USD over time"><g fill="#52645a" font-size="14"><text x="78" y="28">USD</text>{yt}{ticks}</g><line x1="78" x2="708" y1="{Y(0):.1f}" y2="{Y(0):.1f}" stroke="#aaa48f" stroke-dasharray="5 5"/><polyline points="{pts}" fill="none" stroke="#245b4a" stroke-width="4"/>{cross}</svg></div><p class="assumptions">{E(assumptions)}</p></section>'
   return '<section class="wrap analytic-panel">'+self.section_title('ILLUSTRATIVE SCENARIO','Change the assumptions')+f'<form class="scenario" oninput="let a=+this.cap.value,b=+this.receipts.value,c=+this.cost.value,n=b-c;this.net.value=n.toLocaleString(\'en-US\');this.recovery.value=n>0?(a/n).toFixed(1):\'No recovery\'">'+''.join(f'<label>{E(label)}<input type="number" name="{name}" min="0" value="{value:g}" step="100"></label>' for label,name,value in [('Initial capital (USD)','cap',cap),('Monthly cash receipts (USD)','receipts',receipts),('Monthly operating cash costs (USD)','cost',cost)])+f'<div class="outputs"><span>Monthly net cash (USD)</span><output name="net">{net:,.0f}</output><span>Recovery (months)</span><output name="recovery">{f"{pay:.1f}" if pay is not None else "No recovery"}</output></div></form><p class="assumptions">{E(assumptions)}</p></section>'
  if k=='CLOSE':return '<footer><div class="eyebrow">DIGNITAS / COMMERCIAL CONVERSATIONS</div><h2>What would you like to make possible?</h2><p>Work begins once scope and fee are agreed.</p><button type="button" onclick="document.getElementById(\'contact\').showModal()">Start a conversation</button><small>Private prototype · illustrative commercial scenarios and imagery</small></footer>'
  raise ValueError(f'No renderer for {k}')

def build(content,layouts,out):
 subjects,assets=load_inputs(content);ctrl=read_book(layouts);ids=[s['id'] for s in subjects];assert len(set(ids))==len(ids) and all(re.fullmatch('[a-z0-9-]+',i) for i in ids)
 for s in subjects:
  assert all(s[x] for x in ('title','intent','tags','buyer','offer','resources','steps','income','constraint','options','checks')),s['id']
  assert all(len(o.split('~'))==4 for o in split(s['options'])),s['id']
  assert (s['capex_usd'] is None)==(s['monthly_receipts_usd'] is None)==(s['monthly_cost_usd'] is None),s['id']
  if s['capex_usd'] is not None:assert all(float(s[f])>=0 for f in ('capex_usd','monthly_receipts_usd','monthly_cost_usd'))
 # Reuse original compiler and original workbook compositions/recipes, but with new input subject records.
 keys=['headline','feature','relationship','operations','insight','collection','alternatives'];ctrl['page_briefs']=[{'page_id':s['id'],'route':'/preview/'+s['id'],'title':s['title'],'intent':s['intent'],'source_type':'record','source_id':s['id'],'query':s['title'],'preferred_mode':s['mode'],'available_content':'|'.join(keys+(['model','instrument'] if s['capex_usd'] is not None else [])),'visual_direction':s['tags'],'enabled':'yes'} for s in subjects]
 seed={'records':[{'record_id':s['id'],'exclusion_reason':None} for s in subjects],'themes':[],'landing_briefs':[]};manifest=compile_pages(seed,ctrl);out.mkdir(parents=True,exist_ok=True);shutil.copyfile(P/'style.css',out/'style.css');engine=Engine(subjects,assets,out);byid={s['id']:s for s in subjects};reports=[]
 for m in manifest['pages']:
  s=byid[m['page_id']];v=m['variant'];engine.page_id=s['id'];engine.variant=v;engine.current=[];engine.used.clear();engine.families.clear(); parts=[]
  for k in m['sequence']:parts.append(engine.render(k,s))
  name=s['id']+('' if v==1 else '-v2')+'.html';other=s['id']+('-v2' if v==1 else '')+'.html';link=f'<a href="{E(other)}">Alternative layout</a>' if sum(x['page_id']==s['id'] for x in manifest['pages'])>1 else ''
  doc=f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>{E(s["title"])} | Dignitas</title><link rel="stylesheet" href="style.css"></head><body><header><a class="brand" href="index.html">DIGNITAS</a><nav>{link}</nav><a class="preview" href="index.html">Private preview</a></header><main>{"".join(parts)}</main><dialog id="contact"><h2>Start a conversation</h2><p>This private preview does not send messages or collect data.</p><button onclick="this.closest(\'dialog\').close()">Close</button></dialog></body></html>'
  (out/name).write_text(doc);reports.append({'file':name,'id':s['id'],'variant':v,'recipe':m['recipe_id'],'sequence':m['sequence'],'images':engine.current,'desktop_image_bytes':sum({a['path']:a['bytes'] for a in engine.current}.values()),'sha256':hashlib.sha256(doc.encode()).hexdigest()})
 index=''.join(f'<article><h3><a href="{E(s["id"])}.html">{E(s["title"])}</a></h3><p>{E(s["offer"])}</p><a class="editorial-link" href="{E(s["id"])}.html">Explore →</a></article>' for s in subjects)
 (out/'index.html').write_text(f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Dignitas | Private composition lab</title><link rel="stylesheet" href="style.css"></head><body><header><a class="brand" href="index.html">DIGNITAS</a><span class="preview">Private preview</span></header><main class="wrap"><div class="eyebrow">GENERATION LAB / WORKBOOK TEST</div><h1>Discover what could be built.</h1><p class="lead">{len(subjects)} independent commercial subjects, rendered directly from the input workbook. Each subject includes an alternative layout where eligible.</p><div class="subject-grid">{index}</div></main></body></html>')
 report={'manifest_qa':manifest['qa'],'pages':reports,'visual_gaps':engine.gaps,'rendered_components':dict(engine.generated),'optimized_asset_count':len(engine.deliveries),'max_desktop_image_bytes':max((x['desktop_image_bytes'] for x in reports),default=0),'all_private':True,'all_referenced_assets_exist':all((out/a['path']).is_file() for p in reports for a in p['images'])}
 (out/'build_report.json').write_text(json.dumps(report,indent=2));(out/'manifests.json').write_text(json.dumps(manifest,indent=2));print(json.dumps({k:v for k,v in report.items() if k not in ('pages','visual_gaps')},indent=2));print('visual gap count',len(engine.gaps));return report
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--content',default=str(P/'Commercial_Content_Inputs.xlsx'));p.add_argument('--layouts',default=str(P/'Dignitas_Generation_Workbook.xlsx'));p.add_argument('--out',default=str(P/'site'));a=p.parse_args();build(a.content,a.layouts,Path(a.out))
