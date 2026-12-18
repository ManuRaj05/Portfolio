from pathlib import Path
import json, subprocess, shutil, sys
from zipfile import ZipFile
from xml.dom import minidom

root = Path(__file__).parent
out = root/'public'
out.mkdir(exist_ok=True)
layout = root/'resume/layout'
doc = minidom.parse(str(layout/'word/document.xml'))
paras = list(doc.getElementsByTagName('w:p'))
def value(p):
    return ''.join(t.firstChild.data for t in p.getElementsByTagName('w:t') if t.firstChild)
def read(a,b):
    return list(map(value,paras[a:b]))
original = [dict(name=value(paras[a]),description=value(paras[a+1]),bullets=read(a+2,b),featured=a==20,includeInResume=True) for a,b in [(20,26),(26,32),(32,37)]]
if '--init' in sys.argv:
    for key,data in [('projects',original),('profile',dict(skills=read(6,14),certifications=value(paras[38]).split('•'),training=read(17,19)))]:
        with (root/(key+'.json')).open('x',encoding='utf8') as f:
            json.dump(data,f,ensure_ascii=False,indent=2)
items=[p for file in ['projects','bots'] for p in json.loads((root/(file+'.json')).read_text(encoding='utf8')) if p.get('includeInResume')]
def lines(p):
    return [p['name'],p['description'],*p['bullets']]
base=out/'Manu_Raj_DevOps_Resume'
if list(map(lines,items))==list(map(lines,original)):
    shutil.copyfile(root/'resume/template.pdf',base.with_suffix('.pdf'))
else:
    if '--check-only' in sys.argv:
        sys.exit(1)
    parent=paras[20].parentNode
    for item in items:
        for i,line in enumerate(lines(item)):
            p=paras[20+min(i,2)].cloneNode(True)
            for j,t in enumerate(p.getElementsByTagName('w:t')):
                while t.firstChild:
                    t.removeChild(t.firstChild)
                t.appendChild(doc.createTextNode(line if j==0 else ''))
            parent.insertBefore(p,paras[20])
    for p in paras[20:37]:
        parent.removeChild(p)
    import tempfile
    with tempfile.TemporaryDirectory() as tmp:
        draft=Path(tmp)/(base.name+'.docx')
        with ZipFile(draft,'w') as target:
            for entry in layout.rglob('*'):
                if entry.is_file():
                    name=entry.relative_to(layout).as_posix()
                    target.writestr(name,doc.toxml(encoding='utf-8') if name=='word/document.xml' else entry.read_bytes())
        subprocess.run(['soffice','--headless','--convert-to','pdf','--outdir',tmp,str(draft)],check=True)
        shutil.copyfile(draft.with_suffix('.pdf'),base.with_suffix('.pdf'))
