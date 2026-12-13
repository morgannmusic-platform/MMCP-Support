from pathlib import Path
import re, difflib, unicodedata

root = Path(r'm:\MMP\MMCP Support')
files = sorted([p for p in root.rglob('*.html') if p.name != 'template.html'])
results = []
for p in files:
    text = p.read_text(encoding='utf-8', errors='replace')
    body = re.sub(r'<script.*?</script>', ' ', text, flags=re.I | re.S)
    body = re.sub(r'<style.*?</style>', ' ', body, flags=re.I | re.S)
    body = re.sub(r'<[^>]+>', ' ', body)
    body = body.lower().replace('&nbsp;', ' ')
    body = unicodedata.normalize('NFKD', body)
    body = ''.join(ch for ch in body if not unicodedata.combining(ch))
    body = re.sub(r'\s+', ' ', body).strip()
    results.append((p, body[:2000]))

for i in range(len(results)):
    for j in range(i + 1, len(results)):
        a = results[i][0]
        b = results[j][0]
        if a.parent != b.parent:
            continue
        sim = difflib.SequenceMatcher(None, results[i][1], results[j][1]).ratio()
        if sim > 0.8:
            print(f'{sim:.3f}  {a.relative_to(root)}  <->  {b.relative_to(root)}')
