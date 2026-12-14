#!/usr/bin/env python3
"""يبني ملفات JS مضغوطة للبيانات (تفاسير + أحاديث) في app_pkg/lib/."""
import json, glob, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
EX = os.path.join(HERE, 'extra')
OUT = os.path.join(HERE, 'app_pkg', 'lib')
os.makedirs(OUT, exist_ok=True)

def clean(t):
    t = re.sub(r'<[^>]+>', ' ', str(t or ''))
    t = t.replace('\u200b', '').replace('\ufeff', ' ')
    return re.sub(r'\s+', ' ', t).strip()

# ---------- التفاسير ----------
TAF = {}
for slug in ('muyassar', 'saadi', 'ibnkathir'):
    d = {}
    for f in sorted(glob.glob(os.path.join(EX, 'taf', slug + '-*.json'))):
        sura = int(re.search(r'-(\d{3})\.json$', f).group(1))
        for k, v in json.load(open(f, encoding='utf-8')).items():
            if isinstance(v, str) and v.strip():
                d['%d:%s' % (sura, k)] = clean(v)
    TAF[slug] = d
    print('taf', slug, len(d))

# ---------- الصحيحان ----------
HD = {}
for key, fn in (('bukhari', 'bukhari_c.json'), ('muslim', 'muslim_c.json')):
    d = json.load(open(os.path.join(EX, fn), encoding='utf-8'))
    HD[key] = {'books': [[b[0], clean(b[1]), b[2]] for b in d['books']],
               'hadiths': [{'n': h['n'], 'c': h['c'], 't': clean(h['t'])[:110], 'x': clean(h['x'])} for h in d['hadiths']]}
    print('hd', key, len(HD[key]['hadiths']))

ARB = [{'n': a['n'], 'x': clean(a['x']), 'src': clean(a['src'])}
       for a in json.load(open(os.path.join(EX, 'arbain_fixed.json'), encoding='utf-8'))]

raw = json.load(open(os.path.join(EX, 'hadith', 'hadeethenc.json'), encoding='utf-8'))
if isinstance(raw, dict): raw = list(raw.values())
SEER = {}
for i, h in enumerate(raw):
    if not isinstance(h, dict): continue
    SEER[str(h.get('id') or i)] = {'t': clean(h.get('title'))[:120], 'h': clean(h.get('hadeeth') or h.get('h')),
        'e': clean(h.get('explanation') or h.get('e')), 'r': clean(h.get('reference') or h.get('r'))[:400],
        'g': clean(h.get('grade') or h.get('g'))[:60]}
print('seerah', len(SEER))

MP = [open(f, encoding='utf-8').read().strip() for f in sorted(glob.glob(os.path.join(EX, 'manhaj', '*.txt')))]
IDX = []
ip = os.path.join(EX, 'manhaj_index.json')
if os.path.exists(ip):
    IDX = [[x['title'], x['page_id']] for x in json.load(open(ip, encoding='utf-8'))]
print('manhaj', len(MP), 'pages,', len(IDX), 'toc')

PARTS = {
  'tafdata':  {'TAF': TAF},
  'hadith':   {'HD': HD, 'ARB': ARB},
  'seerah':   {'SEER': SEER, 'MH': MP, 'MHX': IDX},
}

node = r'''
const fs=require('fs'),zlib=require('zlib');
const raw=fs.readFileSync(process.argv[2]);
const buf=Buffer.from(raw,'utf8');
const def=zlib.deflateRawSync(buf,{level:9});
fs.writeFileSync(process.argv[3], 'LIBZ["'+process.argv[4]+'"]="'+def.toString('base64')+'";\n');
console.log(process.argv[4], 'raw',(buf.length/1048576).toFixed(2)+'MB', 'b64',(def.toString('base64').length/1048576).toFixed(2)+'MB');
'''
zp = os.path.join(HERE, '_z.js'); open(zp, 'w').write(node)
for name, obj in PARTS.items():
    jp = os.path.join(EX, 'p_' + name + '.json')
    open(jp, 'w', encoding='utf-8').write(json.dumps(obj, ensure_ascii=False, separators=(',', ':')))
    r = subprocess.run(['node', zp, jp, os.path.join(OUT, name + '.js'), name], capture_output=True, text=True)
    print(r.stdout.strip() or r.stderr.strip())
    os.remove(jp)
os.remove(zp)
print('lib files:', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)) // 1024, 'KB')
