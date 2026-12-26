"""Run in the repository root with Python 3 after editing application files.
Regenerate the offline cache manifest. Commit sw.js with the changed files.
Use --check in pre-release tests. Do not add patient data or users.json.
"""
import json, base64, hashlib, sys
from pathlib import Path
p=Path('sw.js')
s=p.read_text()
raw=s.split('const shell=',1)[1].split(';',1)[0]
files=json.loads(raw)
hashes={}
for item in files:
    name=item[2:] if item.startswith('./') else item
    if not name:continue
    if '/' in name or name in ('users.json','sw.js') or not name.endswith(('.html','.js','.css','.png','.woff2','.webmanifest','.svg','.json')):raise ValueError(name)
    b=Path(name).read_bytes()
    if not b:raise ValueError('Empty asset '+name)
    hashes[name]='sha256-'+base64.b64encode(hashlib.sha256(b).digest()).decode()
data=json.dumps(hashes,sort_keys=True,separators=(',',':'))
prefix=s.split('prefix="',1)[1].split('"',1)[0]
body=s[s.index('// Only this application'):]
tag=hashlib.sha256((raw+data+body).encode()).hexdigest()[:20]
result=f'const prefix="{prefix}", version="{prefix}release-{tag}";\nconst shell={raw};\nconst integrity={data};\n'+body
if '--check' in sys.argv:
    if s!=result:sys.exit('Manifest is stale. Run python3 prepare_release.py')
else:p.write_text(result)
