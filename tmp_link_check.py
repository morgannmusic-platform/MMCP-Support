from pathlib import Path
import re
root = Path(r'm:\MMP\MMCP Support')
for p in sorted(root.rglob('*.html')):
    text = p.read_text(encoding='utf-8', errors='replace')
    refs = re.findall(r'href="([^"]+)"', text)
    bad = []
    for ref in refs:
        if ref.startswith(('http://', 'https://', '#', 'mailto:')):
            continue
        target = (p.parent / ref.lstrip('/')).resolve()
        if not target.exists():
            bad.append(ref)
    if bad:
        print(f'{p.relative_to(root)} -> {bad}')
