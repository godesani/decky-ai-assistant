"""Package only named plugin files. No user configuration or accounts."""
from zipfile import ZipFile, ZIP_DEFLATED
from pathlib import Path
root=Path('decky-ai-assistant')
with ZipFile('Decky-AI-Assistant.zip','w',ZIP_DEFLATED) as z:
    for name in ['LICENSE','LGPL-2.1.txt','NOTICE.txt','plugin.json','package.json','setup.sh','main.py','voice.py','phone.py','dist/index.js']:
        z.write(root/name)
with ZipFile('Decky-libraries.zip','w',ZIP_DEFLATED) as z:
    for lib in ['api','ui']:
        base=Path('node_modules/@decky')/lib
        for file in base.rglob('*'):
            if file.is_file() and not file.is_symlink() and 'node_modules' not in file.relative_to(base).parts:
                z.write(file,file.relative_to('node_modules'))
