from pathlib import Path
import hashlib, json, tempfile, contextlib, io
from artifact_tool import Blob,SpreadsheetFile
from publish import build,P
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
code_files=[P/'publish.py',P/'dignitas_layout_engine.py',P/'style.css']; before={p.name:sha(p) for p in code_files}; baseline=json.loads((P/'site/build_report.json').read_text()); original={p['file']:p['sha256'] for p in baseline['pages']}
with tempfile.TemporaryDirectory() as tmp:
 t=Path(tmp); x=P/'Commercial_Content_Inputs.xlsx';l=P/'Dignitas_Generation_Workbook.xlsx';
 with contextlib.redirect_stdout(io.StringIO()): same=build(str(x),str(l),t/'repeat')
 same_hashes={p['file']:p['sha256'] for p in same['pages']}; assert same_hashes==original
 wb=SpreadsheetFile.import_xlsx(Blob.load(str(x))); sh=wb.worksheets.get_item('Subjects'); old=sh.get_range('O4').values[0][0];sh.get_range('O4').values=[[3000]];modified=t/'changed.xlsx';SpreadsheetFile.export_xlsx(wb).save(str(modified))
 with contextlib.redirect_stdout(io.StringIO()): changed=build(str(modified),str(l),t/'changed')
 new_hashes={p['file']:p['sha256'] for p in changed['pages']};different=sorted(k for k,v in original.items() if new_hashes[k]!=v);assert different==['protected-growing-v2.html','protected-growing.html'],different
 assert before=={p.name:sha(p) for p in code_files};
 # A new row added AFTER freezing renderer, uses existing image tags but new offer and economics.
 sh=wb.worksheets.get_item('Subjects');sh.get_range('A12:Q12').values=[['commercial-greenhouse-service','Greenhouse management service','T05','analytical','agriculture|greenhouse','Growers operating protected plots','Managed crop operations','Growing expertise|Monitoring equipment|Buyer relationships','Assess growing area|Operate crop schedule|Grade harvest','Monthly management fees','Staff utilization and contract retention','Managed service~Training and equipment~Crop oversight~Client retention|Joint operation~Working capital~Shared responsibilities~Yield variability','Water quality|Scope of responsibility|Performance measures',6000,2200,1700,'food|property']]; expanded=t/'expanded.xlsx';SpreadsheetFile.export_xlsx(wb).save(str(expanded));
 with contextlib.redirect_stdout(io.StringIO()): ext=build(str(expanded),str(l),t/'expanded')
 new=[p for p in ext['pages'] if p['id']=='commercial-greenhouse-service'];assert len(new)==2 and all((t/'expanded'/p['file']).exists() for p in new);assert before=={p.name:sha(p) for p in code_files}
 result={'deterministic_html_rebuild':True,'baseline_pages':len(original),'changed_input':'Subjects!O4 monthly receipts USD','before':old,'after':3000,'changed_pages':different,'unchanged_pages':len(original)-len(different),'new_row_test':{'subject':'Greenhouse management service','new_pages':len(new),'total_pages':len(ext['pages']),'new_page_visual_gaps':sum(g['page_id']=='commercial-greenhouse-service' for g in ext['visual_gaps'])},'renderer_code_unchanged':True,'renderer_hashes':before}
 (P/'regeneration_test.json').write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))
