"""Private prototype page-manifest compiler. No web rendering or publication.
Usage: python dignitas_layout_engine.py --seed dignitas_smeda_topic_seed_v2.json --controls dignitas_generation_controls.json --out page_manifests.json
Optional --workbook reads the editable control sheets instead of JSON (artifact_tool required).
"""
import json, argparse, collections, hashlib, itertools, pathlib

def read_book(path):
    from artifact_tool import Blob, SpreadsheetFile
    w=SpreadsheetFile.import_xlsx(Blob.load(str(path)))
    def read(name):
        a=w.worksheets.get_item(name).get_range('A1:Z500').values
        keys=[str(x) for x in a[0] if x is not None and x!='']
        return [dict(zip(keys,row[:len(keys)])) for row in a[1:] if row[0] not in (None,'')]
    return {'components':read('Compositions'),'recipes':read('Recipes'),'page_briefs':read('Page briefs'),'settings':read('Controls')}

def split(x): return [s.strip() for s in str(x or '').split('|') if s.strip()]
def compile_pages(seed, controls):
    settings={s['key']:s['value'] for s in controls.get('settings',[])}; max_variants=max(1,int(settings.get('max_variants',2))); cta=str(settings.get('cta','Start a conversation')); comp={x['component_id']:x for x in controls['components']}; briefs=controls['page_briefs']; recipes=controls['recipes']; records={r['record_id']:r for r in seed['records']}; themes={t['theme_id']:t for t in seed['themes']}; landing={l['landing_id']:l for l in seed['landing_briefs']}; output=[]; sigs=collections.Counter(); opening=collections.Counter(); pairs=collections.Counter()
    for b in briefs:
        if b.get('enabled')!='yes': continue
        page_id=b['page_id']; source_type=b['source_type']; source_id=b['source_id']; rids=[]
        if source_type=='landing': rids=landing[source_id]['record_ids']
        elif source_type=='theme': rids=themes[source_id]['record_ids']
        elif source_type=='record': rids=[source_id]
        rids=[x for x in rids if x in records and not records[x].get('exclusion_reason')]
        available=set(split(b['available_content'])); candidates=[]
        for rec in recipes:
            if rec['intent']!=b['intent'] or rec['enabled']!='yes': continue
            ids=split(rec['sequence']); missing=set(split(rec['requires']))-available
            if missing or len(ids)<3 or len(set(ids))!=len(ids) or ids[-1]!='CLOSE': continue
            if any(i not in comp for i in ids): continue
            if any(set(split(comp[i]['requires']))-available for i in ids): continue
            if any(comp[x]['density']=='high' and comp[y]['density']=='high' for x,y in zip(ids,ids[1:])): continue
            # Penalize repeated structure and adjacent compositions; never trade away semantic suitability.
            score=12*int(rec['fit'])+ (16 if rec['editorial_mode']==b['preferred_mode'] else 0) - 8*sigs[tuple(ids)] - 2*opening[ids[0]] - sum(pairs[p] for p in zip(ids,ids[1:]))
            candidates.append((score,rec,ids))
        if not candidates: raise ValueError(f'No eligible recipe for {page_id}: {available}')
        # Select distinct full-page alternative when possible, not arbitrary random shuffling.
        candidates.sort(key=lambda x:(-x[0],x[1]['recipe_id']))
        for v,(score,rec,ids) in enumerate(candidates[:max_variants],1):
            sigs[tuple(ids)]+=1; opening[ids[0]]+=1; pairs.update(zip(ids,ids[1:]))
            spreads=[]
            for i,cid in enumerate(ids):
                c=comp[cid]; req=split(c['requires']); asset=c['asset_role']
                spreads.append({'order':i+1,'component_id':cid,'role':c['narrative_role'],'desktop':c['desktop'],'mobile':c['mobile'],'density':c['density'],'tone':c['tone'],'content_fields':req,'asset_brief':None if asset=='none' else {'role':asset,'subject':b['title'],'direction':b['visual_direction'],'composition':c['asset_direction'],'provenance':'illustrative_pending_asset','mobile_crop_required':True},'content_status':'draft_required' if cid!='CLOSE' else 'shared_contact'})
            output.append({'page_id':page_id,'variant':v,'route':b['route'] if v==1 else b['route']+'?layout=2','title':b['title'],'intent':b['intent'],'query':b['query'],'recipe_id':rec['recipe_id'],'editorial_mode':rec['editorial_mode'],'record_ids':rids,'sequence':ids,'spreads':spreads,'publication_status':'private_prototype_only','indexable':False,'commercial_cta':cta,'evidence_status':'catalogue_precedent_only; commercial copy/models still to be authored'})
    test={'pages':len(briefs),'manifests':len(output),'unique_sequences':len(sigs),'distinct_openings':len(opening),'components_used':len({x for p in output for x in p['sequence']}),'all_private':all(not p['indexable'] for p in output),'one_cta':all(p['sequence'].count('CLOSE')==1 for p in output),'distinct_variants':all(len({tuple(p['sequence']) for p in output if p['page_id']==b['page_id']})==sum(p['page_id']==b['page_id'] for p in output) for b in briefs),'high_density_adjacencies':sum(comp[x]['density']=='high' and comp[y]['density']=='high' for p in output for x,y in zip(p['sequence'],p['sequence'][1:])),'opening_counts':dict(opening),'sequence_reuse_max':max(sigs.values(),default=0)}
    return {'description':'Private layout manifests; content slots and asset briefs, not rendered or publication-ready pages','qa':test,'pages':output}
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--seed',required=True);g=p.add_mutually_exclusive_group(required=True);g.add_argument('--controls');g.add_argument('--workbook');p.add_argument('--out',required=True);a=p.parse_args();s=json.load(open(a.seed));c=read_book(a.workbook) if a.workbook else json.load(open(a.controls));o=compile_pages(s,c);pathlib.Path(a.out).write_text(json.dumps(o,indent=2,ensure_ascii=False));print(json.dumps(o['qa'],indent=2))
