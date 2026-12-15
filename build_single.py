#!/usr/bin/env python3
"""يدمج ملفات المكتبة lib/*.js داخل index.html ليصبح ملفًا واحدًا (للمعاينة/الرفع السريع)."""
import re, os, glob
HTML = 'index.html'
s = open(HTML, encoding='utf-8').read()
if '/*__LIBINLINE__*/' in s or 'LIBINLINE-START' in s:
    print('مُدمج مسبقًا'); raise SystemExit
libs = [f for f in sorted(glob.glob('lib/*.js')) if not os.path.basename(f).startswith('taf_') or f == 'lib/tafdata.js']
scripts = []
for f in libs:
    code = open(f, encoding='utf-8').read()
    scripts.append('<script>/* ' + f + ' */ ' + code + '</script>')
block = ('<!-- LIBINLINE-START -->\n<script>window.LIBZ = window.LIBZ || {};</script>\n'
         + '\n'.join(scripts) + '\n<!-- LIBINLINE-END -->\n')
# ضعها بعد وسم <script> الأول المُعرِّف للبيانات — قبل قسم المكتبة
anchor = 'const LIBZ = window.LIBZ = {};'
assert anchor in s
k = s.index(anchor)
si = s.rindex('<script', 0, k)          # بداية الوسم الذي يحوي التعريف
s = s[:si] + block + s[si:]
s = s.replace(anchor, 'const LIBZ = window.LIBZ || {};')
# اجعل need() تستعمل ما هو مُدمج
s = s.replace("if (!LIBZ.tafdata) { await loadScript('lib/tafdata.js'); }", "if (!LIBZ.tafdata) { await loadScript('lib/tafdata.js'); }")
open('mushaf-single.html', 'w', encoding='utf-8').write(s)
print('mushaf-single.html', round(os.path.getsize('mushaf-single.html')/1048576, 2), 'MB')
