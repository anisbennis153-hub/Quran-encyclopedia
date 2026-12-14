#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
نسخة "تعمل من أي مكان": ملف HTML واحد مكتفٍ ذاتيًا (بلا خادم، بلا إنترنت للقراءة)
- التخطيط: المصحف المدني 1405 — 604 صفحة × 15 سطرًا، وموضع كل كلمة (صفحة/سطر)
  مأخوذ من بيانات KFGQPC QCF v2 عبر واجهة Quran.com (نفس مصدر المصحف المدني).
- النص العثماني وعلامات الوقف: نفس المصدر (text_uthmani) — تُطبع كما هي.
- الخط: خط عثماني واحد مضمَّن (~80KB) بدل 604 خطوط.
"""
import json, os, base64, xml.etree.ElementTree as ET
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
OUT  = os.path.join(HERE, "Al-Quran-Light.html")

# ---------- 1) الكلمات: صفحة/سطر ----------
pages = defaultdict(lambda: defaultdict(list))   # page -> line -> [word entries]
ayah_words = defaultdict(list)                    # (s,a) -> [(word, page, line)]
for c in range(1, 115):
    d = json.load(open(os.path.join(HERE, "qapi", "c%d.json" % c), encoding="utf-8"))
    for v in d["verses"]:
        s, a = map(int, v["verse_key"].split(":"))
        for w in v["words"]:
            if w["char_type_name"] != "word":
                continue
            t = w["text_uthmani"].strip()
            ayah_words[(s, a)].append(t)
            pages[w["page_number"]][w["line_number"]].append([s, a, t])

# ---------- 2) تنظيم الصفحات: 15 سطرًا، شريط سورة + بسملة ----------
sura_names, sura_type, sura_ayas, sura_start, sura_order = {}, {}, {}, {}, {}
root = ET.parse(os.path.join(HERE, "quran", "data", "quran-data.xml")).getroot()
AYA = {}
raw = [l for l in open(os.path.join(HERE, "quran", "data", "quran-uthmani.txt"), encoding="utf-8").read().split("\n") if l.strip()]
k = 0
for s in root.find("suras"):
    n = int(s.get("index"))
    sura_names[n] = s.get("name"); sura_type[n] = s.get("type")
    sura_ayas[n] = int(s.get("ayas")); sura_order[n] = int(s.get("order"))
    for a in range(1, int(s.get("ayas")) + 1):
        _t = raw[k]
        AYA[(n, a)] = _t; k += 1

# أول صفحة تظهر فيها كل سورة (من موضع آيتها الأولى نفسها) + الصفحة التي يبدأ فيها السطر
first_aya_page = {}
for pg, lines in pages.items():
    for ln, ws in lines.items():
        for w in ws:
            if w[1] == 1:
                first_aya_page[w[0]] = min(first_aya_page.get(w[0], 9999), pg)

# أشرطة السور وخطوط البسملة من حزمة المصحف المدني
SURA_GLYPH = [None] * 115
BSM_GLYPH_DEFAULT = ''   # البسملة تُرسم من نصّها في خط المصحف نفسه
pkg_pages = json.load(open(os.path.join(HERE, "mushaf", "pkg", "quran_pages.json"), encoding="utf-8"))

# ربط شريط السورة بالسورة التي تبدأ في تلك الصفحة
for p in range(1, 605):
    starts = set()
    for ln, ws in pages[p].items():
        for w in ws:
            if w[1] == 1:
                starts.add(w[0])
    hs = [L for L in pkg_pages[p-1]["l"] if L["t"] == "s"]
    for src, L in zip(sorted(starts), hs):
        SURA_GLYPH[src] = L.get("n")

CENTER_LINES = {}
for p in range(1, 605):
    cs = set()
    for li, L in enumerate(pkg_pages[p-1]["l"], 1):
        if L["t"] == "a" and L.get("c"):
            cs.add(li)
    CENTER_LINES[p] = cs

# خريطة رسم البسملة لكل سورة: 0 = لا بسملة (الفاتحة بسملتها آية، والتوبة لا بسملة)
BSM_OF = {}
for _n in range(1, 115):
    BSM_OF[_n] = 0 if _n in (1, 9) else 'basmala'

DATA = []
for p in range(1, 605):
    out = []
    for ln in range(1, 16):
        ws = pages[p].get(ln)
        if not ws:
            continue
        out.append([ln, [[w[0], w[1], w[2]] for w in ws], 1 if ln in CENTER_LINES[p] else 0])
    # إدراج شريط السورة في موضعه الحقيقي بين الأسطر (كما في المصحف المطبوع)
    for li, L in enumerate(pkg_pages[p-1]["l"], 1):
        if L["t"] == "s":
            out.append([li, "S", L.get("n") or ""])
    out.sort(key=lambda r: r[0])
    DATA.append(out)

# تعليم آخر كلمة في كل آية (لموضع رقم الآية)
_last = {}
for _rows in DATA:
    for _row in _rows:
        if isinstance(_row[1], str):
            continue
        for _w in _row[1]:
            _last[(_w[0], _w[1])] = _w
for _w in _last.values():
    _w.append(1)

# السور التي تبدأ في كل صفحة: [sura, header glyph, basmala or 0]
PAGE_START_SURAS = {}
for n in range(1, 115):
    p = first_aya_page.get(n)
    if not p:
        continue
    PAGE_START_SURAS.setdefault(p, []).append([n, SURA_GLYPH[n] or '', BSM_OF[n]])

# رقم سطر شريط كل سورة داخل صفحتها (من تخطيط الحزمة) — لربط الشريط بسورته بدقة
HDR_LINE = {}
for _p in range(1, 605):
    _hs = [_li for _li, _L in enumerate(pkg_pages[_p-1]["l"], 1) if _L["t"] == "s"]
    _ss = sorted(PAGE_START_SURAS.get(_p, []), key=lambda z: z[0])
    for _li, _st in zip(_hs, _ss):
        HDR_LINE.setdefault(_p, {})[_st[0]] = _li

# ---------- 3) الخط ----------
def b64(path):
    return base64.b64encode(open(path, "rb").read()).decode()

FONTS = b64(os.path.join(HERE, "mushaf", "hafs-text.woff2"))
HDR   = b64(os.path.join(HERE, "mushaf", "pkg", "fonts", "surah-header.woff2"))
BSM   = b64(os.path.join(HERE, "mushaf", "pkg", "fonts", "bismillah.woff2"))

QURRA = [
 {"id":"husary","n":"محمود خليل الحصري","g":"ترتيل","f":"Husary_64kbps","cdn":True},
 {"id":"abdulbasit","n":"عبد الباسط عبد الصمد","g":"ترتيل","f":"Abdul_Basit_Murattal_64kbps"},
 {"id":"minshawy","n":"محمد صديق المنشاوي","g":"ترتيل","f":"Minshawy_Murattal_128kbps"},
 {"id":"alafasy","n":"مشاري راشد العفاسي","g":"ترتيل","f":"Alafasy_64kbps"},
 {"id":"shaatree","n":"أبو بكر الشاطري","g":"ترتيل","f":"Abu_Bakr_Ash-Shaatree_64kbps"},
 {"id":"hudhaify","n":"علي الحذيفي","g":"ترتيل","f":"Hudhaify_64kbps"},
 {"id":"maher","n":"ماهر المعيقلي","g":"ترتيل","f":"Maher_AlMuaiqly_64kbps"},
 {"id":"sudais","n":"عبد الرحمن السديس","g":"ترتيل","f":"Abdurrahmaan_As-Sudais_64kbps"},
 {"id":"shuraym","n":"سعود الشريم","g":"ترتيل","f":"Saood_ash-Shuraym_64kbps"},
 {"id":"ayyoub","n":"محمد أيوب","g":"ترتيل","f":"Muhammad_Ayyoub_64kbps"},
 {"id":"rifai","n":"هاني الرفاعي","g":"ترتيل","f":"Hani_Rifai_64kbps"},
 {"id":"basfar","n":"عبد الله بصفر","g":"ترتيل","f":"Abdullah_Basfar_64kbps"},
 {"id":"husary_muj","n":"محمود خليل الحصري","g":"تجويد","f":"Husary_Mujawwad_64kbps"},
 {"id":"abdulbasit_muj","n":"عبد الباسط عبد الصمد","g":"تجويد","f":"Abdul_Basit_Mujawwad_128kbps"},
 {"id":"minshawy_muj","n":"محمد صديق المنشاوي","g":"تجويد","f":"Minshawy_Mujawwad_64kbps"},
 {"id":"dussary","n":"ياسر الدوسري","g":"تجويد","f":"Yasser_Ad-Dussary_128kbps"},
 {"id":"qatami","n":"ناصر القطامي","g":"تجويد","f":"Nasser_Alqatami_128kbps"},
]

SURAS = [[n, sura_names[n], sura_ayas[n], "مكية" if sura_type[n]=="Meccan" else "مدنية",
          sura_order[n], first_aya_page.get(n, 1)] for n in range(1,115)]

# الأجزاء والأحزاب
juzs = []
for j in root.find("juzs"):
    s_, a_ = int(j.get("sura")), int(j.get("aya"))
    pg = 1
    for p, lines in pages.items():
        for ln, ws in lines.items():
            if any(w[0]==s_ and w[1]==a_ for w in ws):
                pg = p; break
        else:
            continue
        break
    juzs.append([int(j.get("index")), s_, a_, pg])

aya_starts = []
tot = 0
for n in range(1,115):
    aya_starts.append(tot + 1)
    tot += sura_ayas[n]

# نصّ الآيات للبحث: بلا بسملة مكرّرة في أوّل السور
BSM = "\u0628\u0650\u0633\u0652\u0645\u0650 \u0671\u0644\u0644\u064e\u0651\u0647\u0650 \u0671\u0644\u0631\u064e\u0651\u062d\u0652\u0645\u064e\u0670\u0646\u0650 \u0671\u0644\u0631\u064e\u0651\u062d\u0650\u064a\u0645\u0650"
_ayatext = {}
for (s_, a_), t_ in AYA.items():
    if a_ == 1 and s_ != 1 and t_.startswith(BSM):
        t_ = t_[len(BSM):].strip()
    _ayatext["%d:%d" % (s_, a_)] = t_

TPL = open(os.path.join(HERE, "light_template.html"), encoding="utf-8").read()
html = (TPL
    .replace("/*__FONT__*/", FONTS)
    .replace("/*__HDR__*/", HDR)
    .replace("/*__BSM__*/", BSM)
    .replace("/*__PAGES__*/", json.dumps(DATA, ensure_ascii=False, separators=(",",":")))
    .replace("/*__HDRLINE__*/", json.dumps(HDR_LINE, separators=(",",":")))
    .replace("/*__PSTART__*/", json.dumps(PAGE_START_SURAS, separators=(",",":")))
    .replace("/*__SURAS__*/", json.dumps(SURAS, ensure_ascii=False, separators=(",",":")))
    .replace("/*__JUZ__*/", json.dumps(juzs, ensure_ascii=False, separators=(",",":")))
    .replace("/*__AYASTARTS__*/", json.dumps(aya_starts, separators=(",",":")))
    .replace("/*__AYATEXT__*/", json.dumps(_ayatext, ensure_ascii=False, separators=(",",":")))
    .replace("/*__QURRA__*/", json.dumps(QURRA, ensure_ascii=False, separators=(",",":"))))
open(OUT, "w", encoding="utf-8").write(html)
print("تم:", OUT, "%.2f MB" % (os.path.getsize(OUT)/1048576))
print("pages", len(DATA), "words", sum(len(w) for p in pages.values() for w in p.values()))
