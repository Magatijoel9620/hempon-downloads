#!/usr/bin/env python3
"""Static source QA for Hempon Downloads 3.0 (Python standard library only)."""
from pathlib import Path
from html.parser import HTMLParser
import re, sys
ROOT = Path(__file__).resolve().parents[1]
PAGES = [ROOT/'index.html'] + sorted((ROOT).glob('*/index.html'))
class Audit(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.ids=set(); self.duplicates=[]; self.links=[]; self.scripts=[]; self.styles=[]; self.doctypes=0
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if 'id' in a:
            if a['id'] in self.ids: self.duplicates.append(a['id'])
            self.ids.add(a['id'])
        if tag=='a' and a.get('href'): self.links.append(a['href'])
        if tag=='script' and a.get('src'): self.scripts.append(a['src'])
        if tag=='link' and a.get('rel')=='stylesheet' and a.get('href'): self.styles.append(a['href'])
errors=[]
for page in PAGES:
    source=page.read_text(encoding='utf-8')
    parser=Audit(); parser.feed(source)
    rel=page.relative_to(ROOT).as_posix()
    if len(re.findall(r'<!doctype\s+html',source,re.I)) != 1: errors.append(f'{rel}: expected exactly one HTML doctype')
    if parser.duplicates: errors.append(f'{rel}: duplicate IDs {parser.duplicates}')
    if '/assets/css/downloads-3.css' not in parser.styles: errors.append(f'{rel}: missing Downloads 3.0 stylesheet')
    if '/assets/js/shared.js' not in parser.scripts: errors.append(f'{rel}: missing shared.js')
    if '<title>' not in source.lower(): errors.append(f'{rel}: missing title')
    for href in parser.links:
        if href.startswith(('http://','https://')) and 'downloads.hempongroup.co.ke' in href and ' ' in href: errors.append(f'{rel}: malformed internal URL {href}')
    if 'target="_blank"' in source and 'noopener' not in source and 'shared.js' not in source: errors.append(f'{rel}: external target missing rel protection')
# Critical known destinations must remain present.
critical = {
 'index.html': ['https://downloads.hempongroup.co.ke/','/farmora/','/landlord-ledger/','/invoice-easy/','/finai/','/devpilot/','/website-creation/'],
 'farmora/index.html':['https://github.com/Magatijoel9620/farmora-downloads/releases/latest/download/farmora.apk','https://farmora.hempongroup.co.ke/'],
 'landlord-ledger/index.html':['https://github.com/Magatijoel9620/landlord-ledger-downloads/releases/latest/download/landlord-ledger.apk'],
 'invoice-easy/index.html':['https://github.com/Magatijoel9620/invoiceeasy-downloads/releases/latest/download/invoice-easy.apk'],
 'finai/index.html':['https://finai.hempongroup.co.ke/'],
 'devpilot/index.html':['https://devpilot.hempongroup.co.ke/'],
}
for file, values in critical.items():
    text=(ROOT/file).read_text(encoding='utf-8')
    for value in values:
        if value not in text: errors.append(f'{file}: critical destination missing: {value}')
if errors:
    print('FAIL'); print('\n'.join('- '+e for e in errors)); sys.exit(1)
print(f'PASS: {len(PAGES)} HTML pages parsed; one doctype, unique IDs, shared assets and critical destinations verified.')
