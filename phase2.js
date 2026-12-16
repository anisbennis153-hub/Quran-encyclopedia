/* ===== Phase 2 — منصة التعلم الإسلامية (بنية تحتية + توجيه) ===== */
window.p2 = (function () {
  'use strict';
  const $p = (s, el) => (el || document).querySelector(s);
  const $$p = (s, el) => [...(el || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toArN = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const today = () => new Date().toISOString().slice(0, 10);
  const p2store = {
    get(k, d) { try { const v = localStorage.getItem('p2.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('p2.' + k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem('p2.' + k); } catch (e) {} }
  };

  /* ---------- CSS ---------- */
  const CSS = `
:root{--p2e:#0d5c46;--p2e2:#0a4737;--p2iv:#f7f1e3;--p2w:#fffdf7;--p2g:#c9a24b;--p2g2:#a8842f;
--p2ink:#22312b;--p2ink2:#5f6f68;--p2bd:#e2d9c4;--p2ok:#2e7d5b;--p2no:#b4552e;--p2sh:0 10px 30px rgba(13,60,48,.12)}
.p2nav{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:14px 0 2px}
.p2nav button{background:rgba(255,255,255,.14);color:#f6efdd;border:1px solid rgba(255,255,255,.28);
border-radius:12px;padding:9px 14px;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit;transition:var(--tr,.2s)}
.p2nav button:hover{background:rgba(255,255,255,.26)}
.p2view{position:fixed;inset:0;z-index:2100;background:linear-gradient(180deg,var(--p2iv),#efe7d2);
overflow:auto;display:none;flex-direction:column}
.p2view.open{display:flex}
.p2top{position:sticky;top:0;z-index:5;background:var(--p2e);color:#f6efdd;display:flex;align-items:center;
gap:10px;padding:12px 16px;box-shadow:var(--p2sh)}
.p2top b{font-size:15px}
.p2back{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);color:#f6efdd;border-radius:10px;
padding:7px 12px;cursor:pointer;font-family:inherit;font-size:13px}
.p2tabs{display:flex;gap:6px;overflow:auto;padding:10px 12px;background:var(--p2e2);position:sticky;top:52px;z-index:5}
.p2tab{background:rgba(255,255,255,.12);color:#f2ead6;border:1px solid rgba(255,255,255,.22);border-radius:999px;
padding:8px 14px;font-size:12.5px;cursor:pointer;white-space:nowrap;font-family:inherit;font-weight:700}
.p2tab.on{background:var(--p2g);color:#241c08;border-color:var(--p2g2)}
.p2wrap{max-width:1020px;width:100%;margin:0 auto;padding:18px 16px 90px}
.p2card{background:var(--p2w);border:1px solid var(--p2bd);border-radius:16px;padding:16px;box-shadow:var(--p2sh)}
.p2grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(270px,1fr))}
.p2chip{display:inline-block;background:#eef3ee;color:var(--p2e2);border:1px solid #d4e0d5;border-radius:999px;
padding:3px 10px;font-size:11px;margin:2px 0 2px 4px;white-space:nowrap}
.p2chip.g{background:#f6ecd2;color:#7a5c14;border-color:#e6d5a8}
.p2chip.r{background:#f9e8de;color:#8c4526;border-color:#eccdb9}
.p2btn{display:inline-block;background:var(--p2e);color:#f6efdd;border:none;border-radius:12px;padding:10px 16px;
font-size:13px;font-weight:800;cursor:pointer;font-family:inherit;transition:var(--tr,.2s)}
.p2btn:hover{background:var(--p2e2)}
.p2btn.gold{background:var(--p2g);color:#241c08}
.p2btn.gold:hover{background:var(--p2g2)}
.p2btn.ghost{background:transparent;color:var(--p2e2);border:1.5px solid var(--p2bd)}
.p2btn.sm{padding:7px 11px;font-size:11.5px;border-radius:10px}
.p2btn.danger{background:#9c4a2c}
.p2row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.p2prog{height:10px;background:#e7ddc5;border-radius:999px;overflow:hidden}
.p2prog i{display:block;height:100%;background:linear-gradient(90deg,var(--p2e),var(--p2g));border-radius:999px;transition:width .4s}
.p2secT{font-size:16px;font-weight:900;color:var(--p2e2);margin:22px 2px 10px}
.p2empty{text-align:center;color:var(--p2ink2);padding:28px 12px;font-size:13px;line-height:2}
.p2skel{background:linear-gradient(90deg,#eee 25%,#f7f2e4 50%,#eee 75%);background-size:200% 100%;
animation:p2sk 1.2s infinite;border-radius:12px;height:64px;margin:8px 0}
@keyframes p2sk{0%{background-position:200% 0}100%{background-position:-200% 0}}
.p2input,select.p2input{width:100%;box-sizing:border-box;border:1.5px solid var(--p2bd);border-radius:12px;
padding:11px 13px;font-size:13px;font-family:inherit;background:#fff;color:var(--p2ink)}
.p2label{font-size:12px;font-weight:800;color:var(--p2ink2);margin:10px 2px 5px;display:block}
.p2lesson{display:flex;gap:10px;align-items:center;background:var(--p2w);border:1px solid var(--p2bd);
border-radius:12px;padding:11px 13px;cursor:pointer;transition:var(--tr,.15s)}
.p2lesson:hover{border-color:var(--p2g)}
.p2lesson .go{width:34px;height:34px;flex:0 0 34px;border-radius:50%;background:#eef3ee;color:var(--p2e2);
display:flex;align-items:center;justify-content:center;font-size:13px}
.p2lesson.done .go{background:var(--p2ok);color:#fff}
.p2lesson .n{flex:1;font-size:13px;line-height:1.7}
.p2opt{display:block;width:100%;text-align:right;background:#fff;border:2px solid var(--p2bd);border-radius:12px;
padding:12px 14px;font-size:13.5px;margin:7px 0;cursor:pointer;font-family:inherit;line-height:1.8;color:var(--p2ink)}
.p2opt:hover{border-color:var(--p2g)}
.p2opt.sel{border-color:var(--p2e);background:#eef5f0}
.p2opt.ok{border-color:var(--p2ok);background:#e7f4ec}
.p2opt.bad{border-color:var(--p2no);background:#f9e9e0}
.p2entry{background:var(--p2w);border:1px solid var(--p2bd);border-radius:14px;padding:15px;margin:10px 0;line-height:2.15}
.p2entry .src{font-size:11px;color:var(--p2ink2);margin-top:8px;border-top:1px dashed var(--p2bd);padding-top:7px}
.p2entry.hl{background:#fdf6df;border-color:var(--p2g)}
.p2toast{position:fixed;bottom:22px;right:50%;transform:translateX(50%);background:var(--p2e2);color:#f6efdd;
padding:12px 20px;border-radius:14px;font-size:13px;z-index:4000;box-shadow:var(--p2sh);opacity:0;
pointer-events:none;transition:opacity .3s}
.p2toast.on{opacity:1}
#p2reader{position:fixed;inset:0;z-index:2200;display:none;flex-direction:column;overflow:auto}
#p2reader.open{display:flex}
#p2reader .rhead{position:sticky;top:0;background:var(--p2e);color:#f6efdd;padding:12px 14px;display:flex;
gap:10px;align-items:center;z-index:5;flex-wrap:wrap}
#p2reader .rbody{flex:1;padding:16px 14px 90px;max-width:900px;width:100%;margin:0 auto}
#p2reader.r-ivory{background:var(--p2iv);color:var(--p2ink)}
#p2reader.r-sepia{background:#f3e8cf;color:#43361c}
#p2reader.r-night{background:#17211d;color:#d8e3dc}
#p2reader.r-night .p2entry{background:#1e2b26;border-color:#31423a}
#p2reader.r-night .p2btn.ghost{color:#d8e3dc;border-color:#41544b}
#p2reader.r-night .p2input{background:#22302a;color:#d8e3dc;border-color:#41544b}
.p2banner{background:#f6ecd2;border:1px solid var(--p2g);color:#6d5210;border-radius:14px;padding:12px 16px;
margin:12px 0;font-size:12.5px;line-height:1.9}
.p2cert{background:linear-gradient(135deg,#fdf8ea,#f4e9c9);border:2.5px solid var(--p2g2);border-radius:18px;
padding:30px 22px;text-align:center;line-height:2.2;margin:18px 0}
.p2cert h2{color:var(--p2e2);margin:6px 0}
.p2cert .dis{font-size:11px;color:#8a6c22;margin-top:12px;border-top:1px dashed var(--p2g2);padding-top:10px}
.p2stat{background:var(--p2w);border:1px solid var(--p2bd);border-radius:14px;padding:13px;text-align:center}
.p2stat b{display:block;font-size:21px;color:var(--p2e2);margin-bottom:3px}
.p2stat span{font-size:11px;color:var(--p2ink2)}
@media (max-width:640px){.p2grid{grid-template-columns:1fr}.p2top b{font-size:13.5px}.p2wrap{padding:14px 11px 90px}}
#p2rotate{position:fixed;inset:0;z-index:6000;background:var(--p2e2);color:#f6efdd;display:none;
align-items:center;justify-content:center;text-align:center;padding:24px;font-size:15px;line-height:2.2}
@media (orientation:landscape) and (max-height:560px){#p2rotate{display:flex}}
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
`;
  const st = document.createElement('style'); st.id = 'p2css'; st.textContent = CSS; document.head.appendChild(st);

  /* ---------- عناصر الواجهة العامة ---------- */
  let view, body, curTab = 'hifz', curArg = null;
  /* أعد courses:true مستقبلًا لإعادة قسم الدورات (الأكاديمية) — الكود محفوظ كاملًا */
  const FEATURES = { courses: false };

  function buildShell() {
    if (view) return;
    view = document.createElement('div');
    view.id = 'p2view'; view.className = 'p2view';
    view.setAttribute('role', 'dialog'); view.setAttribute('aria-label', 'المنصة التعليمية');
    view.innerHTML = `
      <div class="p2top">
        <button class="p2back" id="p2close" aria-label="رجوع">⬅ رجوع</button>
        <b id="p2title">الأكاديمية</b>
        <div style="flex:1"></div>
        <button class="p2back" id="p2toMushaf">📖 المصحف</button>
        <button class="p2back" id="p2toHome">⌂ الرئيسية</button>
      </div>
      <div class="p2tabs" id="p2tabs"></div>
      <div class="p2wrap" id="p2body"></div>`;
    document.body.appendChild(view);
    body = $p('#p2body');
    $p('#p2close').onclick = p2close;
    $p('#p2toMushaf').onclick = () => { p2close(); hideCover(); showUI(); scheduleLayout(); };
    $p('#p2toHome').onclick = () => { p2close(); showHome(); };
    const tabs = [['courses', 'الدورات'], ['scholars', 'العلماء والدروس'], ['hifz', 'حفظ القرآن'], ['quiz', 'الاختبارات'], ['azkar', 'الأذكار'], ['profile', 'حسابي']]
      .filter(([k]) => k !== 'courses' || FEATURES.courses);
    $p('#p2tabs').innerHTML = tabs.map(([k, n]) => `<button class="p2tab" data-t="${k}">${n}</button>`).join('');
    $p('#p2tabs').onclick = e => { const b = e.target.closest('.p2tab'); if (b) p2open(b.dataset.t, null); };
  }

  function toast(msg) {
    let t = $p('#p2toast');
    if (!t) { t = document.createElement('div'); t.id = 'p2toast'; t.className = 'p2toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._tm); t._tm = setTimeout(() => t.classList.remove('on'), 2600);
  }

  /* ---------- التوجيه ---------- */
  const RENDERERS = {};
  function p2open(tab, arg) {
    buildShell();
    curTab = tab || (FEATURES.courses ? 'courses' : 'hifz'); curArg = arg;
    if (curTab === 'courses' && !FEATURES.courses) { toast('قسم الدورات معطّل حاليًا'); curTab = 'hifz'; }
    view.classList.add('open');
    $p('#p2title').textContent = ({ courses: 'الأكاديمية — الدورات', scholars: 'العلماء والدروس', hifz: 'مركز الحفظ والمراجعة', quiz: 'الاختبارات والتقييم', azkar: 'الأذكار والعبادات اليومية', profile: 'حسابي', admin: 'لوحة الإدارة المحلية' })[curTab] || 'منصة التعلم';
    $p('#p2tabs').style.display = (curTab === 'admin') ? 'none' : '';
    $p('#p2body').scrollTop = 0;
    $p('#p2tabs').querySelectorAll('.p2tab').forEach(b => b.classList.toggle('on', b.dataset.t === curTab));
    const r = RENDERERS[curTab];
    if (r) { body.innerHTML = '<div class="p2skel"></div><div class="p2skel"></div>'; Promise.resolve(r(body, curArg)).catch(e => { body.innerHTML = '<div class="p2empty">تعذّر تحميل القسم: ' + esc(e.message) + '</div>'; }); }
  }
  function p2close() { if (view) view.classList.remove('open'); }

  /* ---------- حقن التنقل في الرئيسية والقائمة ---------- */
  function injectNav() {
    const hero = $p('.homeHero');
    if (hero && !$p('.p2nav')) {
      hero.insertAdjacentHTML('beforeend', `<nav class="p2nav" aria-label="التنقل الرئيسي">
        <button data-p2="mushaf">📖 القرآن الكريم</button>
        ${FEATURES.courses ? '<button data-p2="courses">🎓 الأكاديمية</button>' : ''}
        <button data-p2="scholars">🕌 العلماء والدروس</button>
        <button data-p2="hifz">💚 حفظ القرآن</button>
        <button data-p2="quiz">📝 الاختبارات</button>
        <button data-p2="azkar">📿 الأذكار</button>
        <button data-p2="profile">👤 حسابي</button>
      </nav>`);
      $p('.p2nav').onclick = e => {
        const b = e.target.closest('button[data-p2]'); if (!b) return;
        const v = b.dataset.p2;
        if (v === 'mushaf') { hideCover(); showUI(); scheduleLayout(); } else p2open(v);
      };
    }
    const qg = $p('#quickGrid');
    if (qg && !qg.dataset.p2) {
      qg.dataset.p2 = '1';
      qg.insertAdjacentHTML('beforeend', `
        ${FEATURES.courses ? '<button class="hBtn" onclick="p2.open(\'courses\')">🎓 الدورات</button>' : ''}
        <button class="hBtn" onclick="p2.open('hifz')">💚 الحفظ</button>
        <button class="hBtn" onclick="p2.open('quiz')">📝 الاختبارات</button>
        <button class="hBtn" onclick="p2.open('profile')">👤 حسابي</button>`);
    }
    const sheetBody = $p('#sheet .panel-body');
    if (sheetBody && !sheetBody.dataset.p2) {
      sheetBody.dataset.p2 = '1';
      sheetBody.insertAdjacentHTML('beforeend', `<div class="sec"><b>المنصة التعليمية</b>
        <div class="row" style="margin-top:8px">
          ${FEATURES.courses ? '<button class="btn" onclick="p2.open(\'courses\');sheet.classList.remove(\'open\');scrim.classList.remove(\'on\')">الأكاديمية</button>' : ''}
          <button class="btn" onclick="p2.open('hifz');sheet.classList.remove('open');scrim.classList.remove('on')">حفظ القرآن</button>
          <button class="btn" onclick="p2.open('azkar');sheet.classList.remove('open');scrim.classList.remove('on')">الأذكار</button>
          <button class="btn" onclick="p2.open('profile');sheet.classList.remove('open');scrim.classList.remove('on')">حسابي</button>
        </div></div>`);
    }
  }

  return { $p, $$p, esc, toArN, today, p2store, toast, open: p2open, close: p2close, shell: buildShell, RENDERERS, injectNav, FEATURES, get tab() { return curTab; }, get arg() { return curArg; } };
})();
/* ===== Phase 2 — الأكاديمية + العلماء والدروس ===== */
(function (P) {
  'use strict';
  const { $p, $$p, esc, toArN, p2store, toast } = P;

  /* ---------- فئات الدورات ---------- */
  const CATS = { quran: 'القرآن', tafsir: 'التفسير', hadith: 'الحديث', seerah: 'السيرة', aqidah: 'العقيدة', fiqh: 'الفقه', manners: 'الآداب', general: 'دراسات إسلامية' };
  const LEVELS = ['تمهيدي', 'متوسط', 'متقدم'];

  /* ---------- بناء الدورات من بيانات المنصة (لا محتوى مخترع) ---------- */
  async function scholarCourses() {
    try { await need('audio'); } catch (e) { return []; }
    const A = typeof LIB !== 'undefined' && LIB._audio;
    if (!A) return [];
    const out = [];
    A.scholars.forEach(s => (s.series || []).forEach(ser => {
      if (!ser.eps || !ser.eps.length) return;
      out.push({
        id: 's_' + s.id + '_' + ser.id, kind: 'audio', cat: 'general', catn: 'دروس صوتية',
        title: ser.t, teacher: s.n, region: s.r,
        desc: `سلسلة دروس صوتية لل${s.n} — ${ser.eps.length} حلقة، من محتوى المنصة الصوتي الموثّق (روابط الحلقات محفوظة في بيانات المنصة).`,
        level: 'متوسط', price: 'مجاني', src: 'المكتبة الصوتية للمنصة — المصدر الأصلي لكل حلقة مذكور في بياناتها',
        lessons: ser.eps.map((e, i) => ({ id: ser.id + '_' + i, kind: 'audio', title: e.t, url: e.u, idx: i })),
        modules: [{ t: 'الحلقات', ids: ser.eps.map((e, i) => ser.id + '_' + i) }]
      });
    }));
    return out;
  }

  async function textCourses() {
    const out = [];
    /* الأربعون النووية */
    try {
      await need('hadith');
      const arb = (LIB.HD && LIB.HD.ARB) || LIB.ARB || [];
      if (arb.length) {
        out.push({
          id: 'nawawi42', kind: 'text', cat: 'hadith', catn: 'الحديث',
          title: 'الأربعون النووية', teacher: 'الإمام يحيى بن شرف النووي',
          desc: `الأحاديث النووية كما وردت في بيانات المنصة (${arb.length} حديثًا) بنصوصها ومصادرها — مسار تعليمي متدرّج.`,
          level: 'تمهيدي', price: 'مجاني', src: 'بيانات المنصة: الأربعون النووية (مرفوعة بنصوصها الأصلية)',
          lessons: arb.map((h, i) => ({ id: 'arb_' + i, kind: 'text', title: 'الحديث ' + toArN(h.n || i + 1), html: `<div class="p2entry">${esc(h.x || h.t || '')}<div class="src">المصدر: ${esc(h.src || 'الأربعون النووية — بيانات المنصة')}</div></div>` })),
          modules: [{ t: 'الأحاديث', ids: arb.map((h, i) => 'arb_' + i) }]
        });
      }
    } catch (e) { }
    /* رياض الصالحين — مسار الكتب */
    try {
      await need('riyad');
      const RY = LIB.RY;
      if (RY && RY.C && RY.H) {
        const books = RY.B || [];
        const mods = [];
        const lessons = [];
        books.forEach((b, bi) => {
          const chaps = RY.C.filter(c => c[0] === bi);
          const ids = [];
          chaps.forEach((c, ci) => {
            const hid = 'ry_' + bi + '_' + ci;
            ids.push(hid);
            const hs = RY.H.filter(h => h.c === RY.C.indexOf(c)).slice(0, 6);
            lessons.push({
              id: hid, kind: 'text', title: c[1],
              html: `<div class="p2entry"><b>باب: ${esc(c[1])}</b>${hs.map(h => `<div style="margin-top:10px">${esc((h.x || h.t || '').slice(0, 420))}…</div><div class="src">المصدر: ${esc(h.s || 'رياض الصالحين — بيانات المنصة')}</div>`).join('')}</div>`
            });
          });
          if (ids.length) mods.push({ t: b[0], ids });
        });
        out.push({
          id: 'riyad_path', kind: 'text', cat: 'hadith', catn: 'الحديث',
          title: 'رياض الصالحين — المسار الكامل', teacher: 'الإمام يحيى النووي',
          desc: `مسار تعليمي على كتب رياض الصالحين (${books.length} كتابًا، ${RY.C.length} بابًا) كما هي في بيانات المنصة.`,
          level: 'متوسط', price: 'مجاني', src: 'بيانات المنصة: رياض الصالحين (نص الكتاب كما رُفع)',
          lessons, modules: mods
        });
      }
    } catch (e) { }
    /* السيرة */
    try {
      await need('seerah');
      const SE = LIB.SEER || {};
      const keys = Object.keys(SE);
      if (keys.length) {
        const lessons = keys.slice(0, 60).map((k, i) => {
          const e = SE[k];
          return {
            id: 'seer_' + k, kind: 'text', title: e.t || 'موقف ' + toArN(i + 1),
            html: `<div class="p2entry"><b>${esc(e.t || '')}</b>${e.h ? `<div style="margin-top:8px;white-space:pre-line">${esc(String(e.h).slice(0, 600))}</div>` : ''}${e.e ? `<div style="margin-top:8px;white-space:pre-line">${esc(String(e.e).slice(0, 600))}</div>` : ''}<div class="src">المصدر: ${esc(e.r || 'السيرة — بيانات المنصة')}${e.g ? ' · ' + esc(e.g) : ''}</div></div>`
          };
        });
        const mods = [];
        for (let i = 0; i < lessons.length; i += 10) mods.push({ t: 'الوحدة ' + toArN(mods.length + 1), ids: lessons.slice(i, i + 10).map(l => l.id) });
        out.push({
          id: 'seerah_path', kind: 'text', cat: 'seerah', catn: 'السيرة',
          title: 'السيرة النبوية — مواقف مختارة', teacher: '—',
          desc: `مواقف من السيرة كما هي موثّقة في بيانات المنصة (${keys.length} موقفًا، يُعرض ${lessons.length} في هذا المسار).`,
          level: 'تمهيدي', price: 'مجاني', src: 'بيانات المنصة: قصص السيرة (مرفوعة بمصادرها)',
          lessons, modules: mods
        });
      }
    } catch (e) { }
    /* الكتب النصية */
    for (const [pid, cat, catn, title, teacher] of [
      ['daw', 'manners', 'الآداب', 'الداء والدواء', 'ابن قيم الجوزية']
    ]) {
      try {
        await need(pid);
        const D = LIB['_' + pid];
        if (D && D.P && D.P.length) {
          const chunks = [];
          for (let i = 0; i < D.P.length; i += 8) chunks.push(D.P.slice(i, i + 8));
          const lessons = chunks.map((ch, i) => ({
            id: pid + '_' + i, kind: 'text', title: 'المقطع ' + toArN(i + 1),
            html: `<div class="p2entry">${ch.map(p => `<p style="margin:8px 0">${esc(String(p).slice(0, 500))}</p>`).join('')}<div class="src">المصدر: ${esc(D.t || title)} — ${esc(D.a || teacher)} — بيانات المنصة</div></div>`
          }));
          out.push({
            id: pid + '_path', kind: 'text', cat, catn, title: D.t || title, teacher: D.a || teacher,
            desc: `كتاب ${D.t || title} كاملًا كما هو متوفر في بيانات المنصة (${D.P.length} مقطعًا نصيًا).`,
            level: 'متقدم', price: 'مجاني', src: 'بيانات المنصة: نص الكتاب كما رُفع',
            lessons, modules: [{ t: 'المقاطع', ids: lessons.map(l => l.id) }]
          });
        }
      } catch (e) { }
    }
    return out;
  }

  let CACHE_COURSES = null;
  async function allCourses() {
    if (CACHE_COURSES) return CACHE_COURSES;
    const t = await textCourses();
    CACHE_COURSES = t.concat(await scholarCourses());
    return CACHE_COURSES;
  }

  /* ---------- التسجيل والتقدّم ---------- */
  function enrollData() { return p2store.get('enroll', {}); }
  function saveEnroll(d) { p2store.set('enroll', d); }
  function ensureEnroll(id) {
    const d = enrollData();
    if (!d[id]) { d[id] = { at: Date.now(), done: [], last: null }; saveEnroll(d); }
    return d[id];
  }
  function markDone(cid, lid, on) {
    const d = enrollData();
    if (!d[cid]) d[cid] = { at: Date.now(), done: [], last: null };
    const e = d[cid];
    const i = e.done.indexOf(lid);
    if (on === undefined) on = i < 0;
    if (on && i < 0) e.done.push(lid);
    if (!on && i >= 0) e.done.splice(i, 1);
    saveEnroll(d);
  }
  function progressOf(c) {
    const e = enrollData()[c.id];
    if (!e || !c.lessons.length) return 0;
    return Math.round(e.done.length / c.lessons.length * 100);
  }

  /* ---------- شاشة الدورات ---------- */
  P.RENDERERS.courses = async function (body) {
    const all = await allCourses();
    const teachers = [...new Set(all.map(c => c.teacher).filter(t => t && t !== '—'))];
    body.innerHTML = `
      <div class="p2card">
        <b style="font-size:15px">🎓 الأكاديمية الإسلامية</b>
        <div class="mini" style="color:var(--p2ink2);margin-top:6px;line-height:2">
          مسارات تعليمية مبنية على المحتوى الموثّق في المنصة — لا محتوى مخترع.
          كل درس يشير إلى مصدره. جميع الدورات مجانية حاليًا (لا مدفوعات في المنصة).
        </div>
      </div>
      <div class="p2card" style="margin-top:14px">
        <div class="p2row">
          <input class="p2input" id="p2cSearch" placeholder="ابحث في الدورات…" style="flex:2;min-width:180px">
          <select class="p2input" id="p2cCat" style="flex:1;min-width:130px"><option value="">كل الفئات</option>${Object.entries(CATS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
          <select class="p2input" id="p2cTeacher" style="flex:1;min-width:130px"><option value="">كل المعلمين</option>${teachers.map(t => `<option>${esc(t)}</option>`).join('')}</select>
          <select class="p2input" id="p2cLevel" style="flex:1;min-width:110px"><option value="">كل المستويات</option>${LEVELS.map(l => `<option>${l}</option>`).join('')}</select>
        </div>
      </div>
      <div class="p2grid" id="p2cGrid" style="margin-top:14px"></div>`;
    const draw = () => {
      const q = P.$p('#p2cSearch').value.trim();
      const cat = P.$p('#p2cCat').value, th = P.$p('#p2cTeacher').value, lv = P.$p('#p2cLevel').value;
      const list = all.filter(c =>
        (!cat || c.cat === cat) && (!th || c.teacher === th) && (!lv || c.level === lv) &&
        (!q || (c.title + ' ' + c.teacher + ' ' + c.desc).includes(q)));
      P.$p('#p2cGrid').innerHTML = list.length ? list.map(c => `
        <div class="p2card p2cCard" data-c="${c.id}" style="cursor:pointer">
          <div class="p2row"><span class="p2chip">${esc(CATS[c.cat] || c.catn)}</span><span class="p2chip g">${esc(c.level)}</span><span class="p2chip">${esc(c.price)}</span></div>
          <h3 style="margin:9px 0 5px;font-size:15.5px;color:var(--p2e2)">${esc(c.title)}</h3>
          <div class="mini" style="color:var(--p2ink2);font-size:11.5px">المعلّم: ${esc(c.teacher || '—')} · ${c.lessons.length} درسًا</div>
          <div class="mini" style="margin:8px 0;line-height:1.9;color:var(--p2ink2)">${esc(c.desc.slice(0, 110))}…</div>
          <div class="p2prog"><i style="width:${progressOf(c)}%"></i></div>
          <div class="mini" style="margin-top:6px">التقدّم: ${toArN(progressOf(c))}٪</div>
        </div>`).join('') : '<div class="p2empty">لا توجد دورات مطابقة — جرّب تغيير عوامل التصفية.</div>';
      $p('#p2cGrid').querySelectorAll('[data-c]').forEach(el => el.onclick = () => courseDetail(el.dataset.c));
    };
    ['#p2cSearch', '#p2cCat', '#p2cTeacher', '#p2cLevel'].forEach(s => { P.$p(s).oninput = draw; P.$p(s).onchange = draw; });
    draw();
  };

  /* ---------- تفاصيل الدورس ---------- */
  async function courseDetail(cid) {
    const all = await allCourses();
    const c = all.find(x => x.id === cid);
    if (!c) return;
    const e = enrollData()[c.id];
    const body = P.$p('#p2body');
    body.innerHTML = `
      <button class="p2btn ghost sm" id="p2cBack">⬅ كل الدورات</button>
      <div class="p2card" style="margin-top:12px">
        <div class="p2row"><span class="p2chip">${esc(CATS[c.cat] || c.catn)}</span><span class="p2chip g">${esc(c.level)}</span><span class="p2chip">${esc(c.price)}</span>${c.kind === 'audio' ? '<span class="p2chip r">صوتي</span>' : '<span class="p2chip r">نصي</span>'}</div>
        <h2 style="margin:10px 0 4px;color:var(--p2e2)">${esc(c.title)}</h2>
        <div class="mini" style="color:var(--p2ink2)">المعلّم: ${esc(c.teacher || '—')}${c.region ? ' · ' + esc(c.region) : ''}</div>
        <p style="line-height:2;font-size:13px;margin:10px 0">${esc(c.desc)}</p>
        <div class="mini" style="color:var(--p2ink2);border-top:1px dashed var(--p2bd);padding-top:8px">المصدر وحقوق المحتوى: ${esc(c.src)}</div>
        <div class="p2prog" style="margin-top:12px"><i style="width:${progressOf(c)}%"></i></div>
        <div class="p2row" style="margin-top:12px">
          <button class="p2btn gold" id="p2cEnroll">${e ? '✓ مسجَّل — ابدأ/تابع' : 'التسجيل في الدورة (مجاني)'}</button>
          <button class="p2btn ghost" id="p2cResume" style="display:${e && e.last ? '' : 'none'}">↩ متابعة آخر درس</button>
        </div>
      </div>
      ${c.modules.map(m => `
        <div class="p2secT">${esc(m.t)} <span style="font-size:11px;color:var(--p2ink2)">(${m.ids.length} درسًا)</span></div>
        ${m.ids.map(id => {
      const l = c.lessons.find(x => x.id === id); if (!l) return '';
      const done = e && e.done.includes(l.id);
      return `<div class="p2lesson ${done ? 'done' : ''}" data-l="${l.id}" style="margin:8px 0">
            <div class="go">${done ? '✓' : (l.kind === 'audio' ? '🎧' : '📄')}</div>
            <div class="n">${esc(l.title)}</div>
            <span class="p2chip">${l.kind === 'audio' ? 'حلقة صوتية' : 'درس نصي'}</span>
          </div>`;
    }).join('')}`).join('')}`;
    P.$p('#p2cBack').onclick = () => P.open('courses');
    P.$p('#p2cEnroll').onclick = () => { ensureEnroll(c.id); toast('تم التسجيل في الدورة ✓'); courseDetail(cid); };
    if (e && e.last) P.$p('#p2cResume').onclick = () => lessonView(c.id, e.last);
    body.querySelectorAll('[data-l]').forEach(el => el.onclick = () => lessonView(c.id, el.dataset.l));
  }

  /* ---------- شاشة الدرس ---------- */
  async function lessonView(cid, lid) {
    const all = await allCourses();
    const c = all.find(x => x.id === cid);
    if (!c) return;
    const i = c.lessons.findIndex(l => l.id === lid);
    const l = c.lessons[i];
    const ed = enrollData();
    if (!ed[cid]) ed[cid] = { at: Date.now(), done: [], last: null };
    const e = ed[cid];
    e.last = lid; saveEnroll(ed);
    const done = e.done.includes(lid);
    const body = P.$p('#p2body');
    body.innerHTML = `
      <button class="p2btn ghost sm" id="p2lBack">⬅ ${esc(c.title)}</button>
      <div class="p2card" style="margin-top:12px">
        <div class="mini" style="color:var(--p2ink2)">${esc(c.title)} — الدرس ${toArN(i + 1)} من ${toArN(c.lessons.length)}</div>
        <h2 style="margin:8px 0;color:var(--p2e2);font-size:17px">${esc(l.title)}</h2>
        ${l.kind === 'audio' ? `
          <div class="p2row" style="margin:12px 0">
            <button class="p2btn gold" id="p2lPlay">▶ تشغيل الحلقة</button>
            <span class="p2chip r">صوت أصلي من مصدر الحلقة</span>
          </div>
          <div class="mini" style="color:var(--p2ink2)">رابط المصدر: <span style="direction:ltr;display:inline-block">${esc(l.url)}</span></div>
        ` : `<div style="margin-top:12px">${l.html}</div>`}
        <div class="p2row" style="margin-top:16px;border-top:1px dashed var(--p2bd);padding-top:13px">
          <button class="p2btn ${done ? 'ghost' : 'gold'}" id="p2lDone">${done ? '✓ مُنجَز — إلغاء الإنجاز' : 'وضع علامة: أنهيت هذا الدرس'}</button>
          <button class="p2btn ghost" id="p2lPrev" ${i <= 0 ? 'disabled' : ''}>‹ السابق</button>
          <button class="p2btn ghost" id="p2lNext" ${i >= c.lessons.length - 1 ? 'disabled' : ''}>التالي ›</button>
        </div>
        <div class="mini" style="margin-top:10px;color:var(--p2ink2);line-height:1.9">
          يُرجَّع إنجاز الدروس يدويًا فقط (لا علامات تلقائية). مصدر المحتوى: ${esc(c.src)}
        </div>
      </div>`;
    P.$p('#p2lBack').onclick = () => courseDetail(cid);
    if (l.kind === 'audio') P.$p('#p2lPlay').onclick = () => {
      apPlayList(c.lessons.map(x => ({ t: x.title, u: x.url })), i, `${c.teacher} — ${c.title}`);
      try { lpos = { t: c.teacher, sub: c.title, u: l.url, time: 0, at: Date.now() }; } catch (err) { }
    };
    P.$p('#p2lDone').onclick = () => { markDone(cid, lid); toast('تم تحديث حالة الدرس ✓'); lessonView(cid, lid); };
    P.$p('#p2lPrev').onclick = () => { if (i > 0) lessonView(cid, c.lessons[i - 1].id); };
    P.$p('#p2lNext').onclick = () => { if (i < c.lessons.length - 1) lessonView(cid, c.lessons[i + 1].id); };
    /* حفظ موضع الاستماع الحالي تلقائيًا */
    try {
      if (l.kind === 'audio' && typeof aAudio !== 'undefined') {
        aAudio.ontimeupdate = (function (prev) {
          return function () {
            if (prev) prev.apply(this, arguments);
            if (aAudio.src) { const d = enrollData(); if (d[cid]) { d[cid].last = lid; saveEnroll(d); } }
          };
        })(aAudio.ontimeupdate);
      }
    } catch (err) { }
  }

  /* ---------- العلماء والدروس ---------- */
  P.RENDERERS.scholars = async function (body) {
    try { await need('audio'); } catch (e) { body.innerHTML = '<div class="p2empty">تعذّر تحميل بيانات المكتبة الصوتية.</div>'; return; }
    const A = LIB._audio;
    if (!A) { body.innerHTML = '<div class="p2empty">لا توجد بيانات.</div>'; return; }
    const favs = p2store.get('favs', {});
    const hist = p2store.get('hist', { lessons: [] });
    body.innerHTML = `
      <div class="p2card">
        <b style="font-size:15px">🕌 العلماء والدروس المسجّلة</b>
        <div class="mini" style="color:var(--p2ink2);margin-top:6px;line-height:2">
          ${A.scholars.length} علماء/دعاة · ${A.scholars.reduce((a, s) => a + s.series.reduce((b, x) => b + x.eps.length, 0), 0)} حلقة صوتية.
          كل حلقة تشير إلى مصدرها الأصلي. لا تُملأ سير مهملة — المعروض فقط ما هو في بيانات المنصة.
        </div>
        <div class="p2row" style="margin-top:10px">
          <input class="p2input" id="p2sSearch" placeholder="ابحث عن شيخ أو سلسلة أو حلقة…" style="flex:2;min-width:190px">
          <button class="p2btn ghost" id="p2sHist">🕘 سجل الاستماع</button>
          <button class="p2btn ghost" id="p2sFav">⭐ المفضلة</button>
        </div>
      </div>
      <div class="p2grid" id="p2sGrid" style="margin-top:14px"></div>`;
    const draw = (q) => {
      const list = A.scholars.filter(s => !q || (s.n + ' ' + s.b + ' ' + s.series.map(x => x.t + ' ' + x.eps.map(e => e.t).join(' ')).join(' ')).includes(q));
      P.$p('#p2sGrid').innerHTML = list.map(s => `
        <div class="p2card" data-s="${s.id}" style="cursor:pointer">
          <div class="p2row"><span class="p2chip g">${esc(s.r)}</span><span class="p2chip">${s.series.length} سلاسل</span><span class="p2chip">${s.series.reduce((a, x) => a + x.eps.length, 0)} حلقة</span>
          ${favs['sc_' + s.id] ? '<span class="p2chip r">⭐ مفضّل</span>' : ''}</div>
          <h3 style="margin:9px 0 5px;font-size:15px;color:var(--p2e2)">${esc(s.n)}</h3>
          <div class="mini" style="color:var(--p2ink2);line-height:1.9">${esc(s.b)}</div>
        </div>`).join('') || '<div class="p2empty">لا نتائج.</div>';
      $p('#p2sGrid').querySelectorAll('[data-s]').forEach(el => el.onclick = () => scholarProfile(el.dataset.s));
    };
    P.$p('#p2sSearch').oninput = e => draw(e.target.value.trim());
    P.$p('#p2sHist').onclick = () => {
      P.$p('#p2sGrid').innerHTML = (hist.lessons.length ? hist.lessons.slice(0, 25).map(h => `
        <div class="p2entry" style="cursor:pointer" data-hu="${esc(h.u)}"><b>${esc(h.t)}</b><div class="mini" style="color:var(--p2ink2)">${esc(h.sub || '')}</div>
        <div class="src">${new Date(h.at).toLocaleString('ar-EG')}</div></div>`).join('') : '<div class="p2empty">لا يوجد سجل استماع بعد.</div>');
      $p('#p2sGrid').querySelectorAll('[data-hu]').forEach(el => el.onclick = () => {
        const h = hist.lessons.find(x => x.u === el.dataset.hu);
        if (h) apPlayList(hist.lessons.map(x => ({ t: x.t, u: x.u })), hist.lessons.indexOf(h), h.sub || 'استئناف');
      });
    };
    P.$p('#p2sFav').onclick = () => {
      const ids = Object.keys(favs).filter(k => k.startsWith('sc_')).map(k => k.slice(3));
      P.$p('#p2sGrid').innerHTML = ids.length ? ids.map(id => {
        const s = A.scholars.find(x => x.id === id);
        return s ? `<div class="p2card" data-s="${s.id}" style="cursor:pointer"><h3>${esc(s.n)}</h3><div class="mini" style="color:var(--p2ink2)">${esc(s.b)}</div></div>` : '';
      }).join('') : '<div class="p2empty">لا مفضلات بعد — افتح شيخًا واضغط ⭐.</div>';
      $p('#p2sGrid').querySelectorAll('[data-s]').forEach(el => el.onclick = () => scholarProfile(el.dataset.s));
    };
    draw('');
  };

  function scholarProfile(id) {
    const A = LIB._audio;
    const s = A.scholars.find(x => x.id === id);
    if (!s) return;
    const favs = p2store.get('favs', {});
    const body = P.$p('#p2body');
    body.innerHTML = `
      <button class="p2btn ghost sm" id="p2spBack">⬅ العلماء والدروس</button>
      <div class="p2card" style="margin-top:12px">
        <div class="p2row"><span class="p2chip g">${esc(s.r)}</span>
          <button class="p2btn sm ${favs['sc_' + s.id] ? 'gold' : 'ghost'}" id="p2spFav">${favs['sc_' + s.id] ? '⭐ في المفضلة' : '☆ أضف للمفضلة'}</button></div>
        <h2 style="margin:10px 0 6px;color:var(--p2e2)">${esc(s.n)}</h2>
        <p style="line-height:2;font-size:13px">${esc(s.b)}</p>
        <div class="mini" style="color:var(--p2ink2);border-top:1px dashed var(--p2bd);padding-top:8px">
          السيرة المعروضة مأخوذة حرفيًا من بيانات المنصة. لا تُضاف تفاصيل غير موثّقة.
          حقوق التسجيلات لأصحابها؛ الروابط الأصلية محفوظة لكل حلقة.
        </div>
      </div>
      ${s.series.map(ser => `
        <div class="p2secT">${esc(ser.t)} <span style="font-size:11px;color:var(--p2ink2)">(${ser.eps.length} حلقة)</span></div>
        ${ser.eps.map((e, i) => `
          <div class="p2lesson" data-ser="${ser.id}" data-i="${i}" style="margin:7px 0">
            <div class="go">▶</div><div class="n">${esc(e.t)}</div>
            <button class="p2btn sm ghost" data-fav="${ser.id}_${i}">☆</button>
          </div>`).join('')}`).join('')}`;
    P.$p('#p2spBack').onclick = () => P.open('scholars');
    P.$p('#p2spFav').onclick = () => {
      const f = p2store.get('favs', {});
      if (f['sc_' + s.id]) delete f['sc_' + s.id]; else f['sc_' + s.id] = true;
      p2store.set('favs', f); toast('تم تحديث المفضلة ✓'); scholarProfile(id);
    };
    body.querySelectorAll('[data-ser]').forEach(el => el.onclick = ev => {
      if (ev.target.closest('[data-fav]')) return;
      const ser = s.series.find(x => x.id === el.dataset.ser);
      const idx = +el.dataset.i;
      apPlayList(ser.eps.map(e => ({ t: e.t, u: e.u })), idx, `${s.n} — ${ser.t}`);
      const h = p2store.get('hist', { lessons: [] });
      h.lessons = h.lessons.filter(x => x.u !== ser.eps[idx].u);
      h.lessons.unshift({ t: ser.eps[idx].t, sub: `${s.n} — ${ser.t}`, u: ser.eps[idx].u, at: Date.now() });
      h.lessons = h.lessons.slice(0, 60);
      p2store.set('hist', h);
    });
    body.querySelectorAll('[data-fav]').forEach(el => el.onclick = ev => {
      ev.stopPropagation();
      const f = p2store.get('favs', {});
      const k = 'ep_' + el.dataset.fav;
      if (f[k]) { delete f[k]; el.textContent = '☆'; el.classList.remove('gold'); }
      else { f[k] = true; el.textContent = '⭐'; el.classList.add('gold'); }
      p2store.set('favs', f); toast('تم تحديث المفضلة ✓');
    });
  }
})(window.p2);
/* ===== Phase 2 — مركز الحفظ والمراجعة + الاختبارات ===== */
(function (P) {
  'use strict';
  const { $p, $$p, esc, toArN, p2store, toast } = P;

  /* ================= الحفظ والمراجعة ================= */
  function hifz() { return p2store.get('hifz', { plans: [], marks: {}, rev: {}, log: [], streak: { d: '', n: 0 }, goals: { dailyAyahs: 3, weeklyPages: 10 } }); }
  function saveH(h) { p2store.set('hifz', h); }

  function touchStreak(h) {
    const t = P.today();
    if (h.streak.d === t) return;
    const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    h.streak = { d: t, n: h.streak.d === y ? (h.streak.n || 0) + 1 : 1 };
  }
  function logHifz(h, type, ref) {
    h.log.unshift({ at: Date.now(), type, ref });
    h.log = h.log.slice(0, 200);
    touchStreak(h);
  }

  /* نطاق الخطة → أزواج [سورة، آية] */
  function planAyahs(pl) {
    const out = [];
    const pushRange = (s1, a1, s2, a2) => {
      for (let s = s1; s <= s2; s++) {
        const from = (s === s1) ? a1 : 1;
        const to = (s === s2) ? a2 : SURAS[s - 1][2];
        for (let a = from; a <= to; a++) out.push([s, a]);
      }
    };
    if (pl.type === 'surah') pushRange(pl.s, 1, pl.s, SURAS[pl.s - 1][2]);
    else if (pl.type === 'range') pushRange(pl.s, pl.a1, pl.s2 || pl.s, pl.a2);
    else if (pl.type === 'juz') {
      const J = JUZ[pl.juz - 1], JN = JUZ[pl.juz];
      const s1 = J[1], a1 = J[2];
      const s2 = JN ? JN[1] : 114, a2 = JN ? JN[2] - 1 : SURAS[113][2];
      if (JN) pushRange(s1, a1, s2, a2 > 0 ? a2 : (s2 > 1 ? (pushRange(s1, a1, s2 - 1, SURAS[s2 - 2][2]), 0) : 0) || 1);
      else pushRange(s1, a1, 114, 6);
    } else if (pl.type === 'page') {
      for (let p = pl.page1; p <= (pl.page2 || pl.page1); p++) {
        const seen = new Set();
        for (const L of PAGES[p - 1]) {
          if (typeof L[1] === 'string') continue;
          for (const [s2, a2] of L[1]) { const k = s2 + ':' + a2; if (!seen.has(k)) { seen.add(k); out.push([s2, a2]); } }
        }
      }
    }
    return out;
  }
  /* juz-النطاق: نهاية الجزء = بداية التالي − 1 */
  function juzRange(j) {
    const J = JUZ[j - 1];
    const s1 = J[1], a1 = J[2];
    const JN = JUZ[j];
    if (!JN) return { s1, a1, s2: 114, a2: SURAS[113][2] };
    let s2 = JN[1], a2 = JN[2] - 1;
    if (a2 < 1) { s2 = s2 - 1; a2 = SURAS[s2 - 1][2]; }
    return { s1, a1, s2, a2 };
  }

  function pctMemoIn(ayahs, marks) {
    if (!ayahs.length) return 0;
    const m = ayahs.filter(([s, a]) => marks[s + ':' + a] === 'memo').length;
    return Math.round(m / ayahs.length * 100);
  }

  P.RENDERERS.hifz = async function (body) {
    const h = hifz();
    const marks = h.marks;
    const totalAyahs = 6236;
    const memoN = Object.values(marks).filter(v => v === 'memo').length;
    const revN = Object.values(marks).filter(v => v === 'rev').length;
    const due = Object.entries(h.rev).filter(([k, v]) => v.due <= P.today() && marks[k] === 'memo');
    body.innerHTML = `
      <div class="p2card">
        <b style="font-size:15px">💚 مركز الحفظ والمراجعة</b>
        <div class="mini" style="color:var(--p2ink2);margin-top:6px;line-height:2">
          خطة حفظك الشخصية — تُحدَّد بيديك وتُعدَّل في أي وقت. لا تُعلَّم الآيات محفوظة إلا بتأكيدك أنت.
          الأصوات المُستخدمة تلاوات موثّقة من مشغّل المنصة.
        </div>
      </div>
      <div class="p2grid" style="margin-top:14px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">
        <div class="p2stat"><b>${toArN(memoN)}</b><span>آية معلَّمة محفوظة</span></div>
        <div class="p2stat"><b>${toArN(revN)}</b><span>آية تحتاج مراجعة</span></div>
        <div class="p2stat"><b>${toArN(Math.round(memoN / totalAyahs * 100))}٪</b><span>من القرآن</span></div>
        <div class="p2stat"><b>${toArN(h.streak.n || 0)}</b><span>أيام متتالية (تقدّم شخصي)</span></div>
        <div class="p2stat"><b>${toArN(due.length)}</b><span>مراجعة مستحقة اليوم</span></div>
      </div>
      <div class="p2secT">📋 خططي</div>
      <div class="p2row">
        <select class="p2input" id="p2hType" style="flex:1;min-width:120px">
          <option value="surah">سورة كاملة</option><option value="range">نطاق آيات</option>
          <option value="page">صفحات</option><option value="juz">جزء</option>
        </select>
        <select class="p2input" id="p2hSura" style="flex:1;min-width:150px"></select>
        <input class="p2input" id="p2hS" type="number" min="1" placeholder="رقم" style="flex:1;min-width:100px;display:none">
        <input class="p2input" id="p2hA1" type="number" min="1" placeholder="من آية" style="flex:1;min-width:100px">
        <input class="p2input" id="p2hA2" type="number" min="1" placeholder="إلى آية" style="flex:1;min-width:100px">
        <input class="p2input" id="p2hDaily" type="number" min="1" value="3" placeholder="هدف يومي (آيات)" style="flex:1;min-width:120px">
        <button class="p2btn gold" id="p2hAdd">+ إنشاء خطة</button>
      </div>
      <div class="p2card" id="p2hPlans" style="margin-top:12px"></div>
      <div class="p2secT">🔁 المراجعة المستحقة اليوم</div>
      <div class="p2row" style="margin-bottom:8px"><button class="p2btn gold" id="p2hPlayDue">▶ تشغيل المراجعة المستحقة تباعًا</button></div>
      <div class="p2card" id="p2hDue"></div>
      <div class="p2secT">🧠 تقنيات التحفيظ</div>
      <div class="p2card" id="p2hTech">
        <div class="mini" style="color:var(--p2ink2);line-height:2">أدوات حفظ فعّالة على نطاق خطتك أو مراجعتك أو نطاق مخصص — كل جولة تُسجَّل في سجل الحفظ.</div>
        <div class="p2row" style="margin-top:10px;flex-wrap:wrap">
          <button class="p2btn gold" data-tech="cards">🃏 بطاقات الحفظ</button>
          <button class="p2btn gold" data-tech="around">🔗 السابق واللاحق</button>
          <button class="p2btn gold" data-tech="order">🧩 ترتيب الآيات</button>
          <button class="p2btn gold" data-tech="complete">✍️ إكمال الآية</button>
          <button class="p2btn ghost" data-tech="listen">🎧 الاستماع المركّز</button>
        </div>
      </div>
      <div class="p2secT">📊 إنجازي حسب السور (أول 12 سورة بنشاط)</div>
      <div class="p2card" id="p2hSuras"></div>
      <div class="p2secT">🕘 سجل الحفظ</div>
      <div class="p2card" id="p2hLog"></div>`;

    const playPlanRange = (pl) => {
      const ayahs = planAyahs(pl);
      if (!ayahs.length) return toast('الخطة فارغة');
      const [s1, a1] = ayahs[0], [s2, a2] = ayahs[ayahs.length - 1];
      recRange = { s1, a1, s2, a2 }; rangeSync();
      setRepeat(2);
      playAyah(s1, a1);
      toast('▶ تشغيل نطاق الخطة — كل آية مرتين ثم التالي تلقائيًا');
    };
    const drawPlans = () => {
      const d = enrollPlans();
      $p('#p2hPlans').innerHTML = h.plans.length ? h.plans.map(pl => {
        const ayahs = planAyahs(pl);
        const pct = pctMemoIn(ayahs, marks);
        return `<div class="p2lesson" data-plan="${pl.id}" style="margin:8px 0">
          <div class="go">🎯</div>
          <div class="n"><b>${esc(pl.title)}</b><div class="mini" style="color:var(--p2ink2)">${ayahs.length} آية · الهدف اليومي ${toArN(pl.daily || 3)} آيات</div>
          <div class="p2prog" style="margin-top:6px"><i style="width:${pct}%"></i></div></div>
          <span class="p2chip g">${toArN(pct)}٪</span>
          <button class="p2btn sm gold" data-playplan="${pl.id}">▶ استماع</button>
          <button class="p2btn sm danger" data-delplan="${pl.id}">حذف</button>
        </div>`;
      }).join('') : '<div class="p2empty">لا خطط بعد — أنشئ خطتك الأولى بالأعلى (سورة/نطاق/صفحات/جزء).</div>';
      $p('#p2hPlans').querySelectorAll('[data-plan]').forEach(el => el.onclick = e => {
        if (e.target.closest('[data-delplan]')) return;
        planView(el.dataset.plan);
      });
      $p('#p2hPlans').querySelectorAll('[data-delplan]').forEach(el => el.onclick = e => {
        e.stopPropagation();
        if (!confirm('حذف الخطة؟ (لن تُحذف علامات الحفظ المسجّلة)')) return;
        const hh = hifz(); hh.plans = hh.plans.filter(x => x.id !== el.dataset.delplan); saveH(hh); P.open('hifz');
      });
      $p('#p2hPlans').querySelectorAll('[data-playplan]').forEach(el => el.onclick = e => {
        e.stopPropagation();
        const pl = hifz().plans.find(x => x.id === el.dataset.playplan);
        if (pl) playPlanRange(pl);
      });
    };
    const enrollPlans = () => h;

    const drawDue = () => {
      $p('#p2hDue').innerHTML = due.length ? due.map(([k, v]) => {
        const [s, a] = k.split(':').map(Number);
        return `<div class="p2row" style="border-bottom:1px dashed var(--p2bd);padding:9px 0">
          <b style="flex:1">سورة ${esc(SURAS[s - 1][1])} — الآية ${toArN(a)}</b>
          <button class="p2btn sm gold" data-listen="${k}">▶ استمع</button>
          <button class="p2btn sm gold" data-revok="${k}">راجعتها بسهولة</button>
          <button class="p2btn sm danger" data-revhard="${k}">تحتاج جهدًا</button>
        </div>`;
      }).join('') : '<div class="p2empty">لا مراجعات مستحقة اليوم — بارك الله فيك.</div>';
      $p('#p2hDue').querySelectorAll('[data-revok]').forEach(el => el.onclick = () => {
        const hh = hifz(); const k = el.dataset.revok;
        const cur = hh.rev[k] || { iv: 1 };
        hh.rev[k] = { due: new Date(Date.now() + Math.max(1, (cur.iv || 1) * 2) * 86400000).toISOString().slice(0, 10), iv: Math.max(1, (cur.iv || 1) * 2), last: P.today() };
        logHifz(hh, 'مراجعة ناجحة', k); saveH(hh); toast('تمت المراجعة ✓'); P.open('hifz');
      });
      $p('#p2hDue').querySelectorAll('[data-revhard]').forEach(el => el.onclick = () => {
        const hh = hifz(); const k = el.dataset.revhard;
        hh.rev[k] = { due: P.today(), iv: 1, last: P.today() };
        hh.marks[k] = 'rev';
        logHifz(hh, 'تحتاج مراجعة', k); saveH(hh); toast('أُعيدت إلى المراجعة — بالتوفيق'); P.open('hifz');
      });
      $p('#p2hDue').querySelectorAll('[data-listen]').forEach(el => el.onclick = () => {
        const [s, a] = el.dataset.listen.split(':').map(Number);
        playAyah(s, a);
      });
    };

    const drawSuras = () => {
      const rows = SURAS.map((sr, i) => {
        const s = i + 1;
        const total = sr[2];
        const m = Array.from({ length: total }, (_, j) => marks[s + ':' + (j + 1)] === 'memo').filter(Boolean).length;
        return { s, name: sr[1], total, m };
      }).filter(r => r.m > 0).slice(0, 12);
      $p('#p2hSuras').innerHTML = rows.length ? rows.map(r => `
        <div style="margin:8px 0">
          <div class="p2row" style="justify-content:space-between"><b style="font-size:12.5px">سورة ${esc(r.name)}</b><span class="mini">${toArN(r.m)} / ${toArN(r.total)}</span></div>
          <div class="p2prog"><i style="width:${Math.round(r.m / r.total * 100)}%"></i></div>
        </div>`).join('') : '<div class="p2empty">ابدأ بوضع علامات الحفظ من خططك لتظهر الإحصاءات هنا.</div>';
    };

    const drawLog = () => {
      $p('#p2hLog').innerHTML = h.log.length ? h.log.slice(0, 15).map(l => `
        <div class="mini" style="padding:6px 0;border-bottom:1px dashed var(--p2bd)">
          <b>${esc(l.type)}</b> — ${esc(l.ref)} · ${new Date(l.at).toLocaleString('ar-EG')}
        </div>`).join('') : '<div class="p2empty">لا سجل بعد.</div>';
    };

    drawPlans(); drawDue(); drawSuras(); drawLog();

    $p('#p2hPlayDue').onclick = () => {
      if (!due.length) return toast('لا مراجعات مستحقة اليوم');
      playAyaList(due.map(([k]) => k));
      toast('▶ تشغيل المراجعة المستحقة تباعًا — الانتقال تلقائي');
    };

    $p('#p2hTech').querySelectorAll('[data-tech]').forEach(el => el.onclick = () => techView(el.dataset.tech));

    /* اختيار السورة بالاسم (قائمة منسدلة) */
    $p('#p2hSura').innerHTML = SURAS.map((sr, i) => `<option value="${i + 1}">${esc(sr[1])}</option>`).join('');
    const syncHFields = () => {
      const t = $p('#p2hType').value;
      const isS = (t === 'surah' || t === 'range');
      $p('#p2hSura').style.display = isS ? '' : 'none';
      $p('#p2hS').style.display = isS ? 'none' : '';
      $p('#p2hS').placeholder = (t === 'page') ? 'من صفحة' : 'رقم الجزء';
      $p('#p2hA1').style.display = (t === 'surah' || t === 'juz') ? 'none' : '';
      $p('#p2hA1').placeholder = (t === 'page') ? 'إلى صفحة (اختياري)' : 'من آية';
      $p('#p2hA2').style.display = (t === 'range') ? '' : 'none';
    };
    $p('#p2hType').onchange = syncHFields;
    syncHFields();

    $p('#p2hAdd').onclick = () => {
      const type = $p('#p2hType').value;
      const isS = (type === 'surah' || type === 'range');
      const s = isS ? +$p('#p2hSura').value : +$p('#p2hS').value;
      const a1 = +$p('#p2hA1').value, a2 = +$p('#p2hA2').value;
      const daily = Math.max(1, +$p('#p2hDaily').value || 3);
      let title = '', pl = { id: 'pl' + Date.now(), type, daily, at: Date.now() };
      if (type === 'surah') {
        if (!(s >= 1 && s <= 114)) return toast('اختر السورة من القائمة');
        pl.s = s; title = 'سورة ' + SURAS[s - 1][1] + ' كاملة';
      } else if (type === 'range') {
        if (!(s >= 1 && s <= 114 && a1 >= 1 && a2 >= a1)) return toast('اختر السورة وحدد نطاقًا صحيحًا (من آية، إلى آية)');
        pl.s = s; pl.a1 = a1; pl.a2 = Math.min(a2, SURAS[s - 1][2]);
        title = `سورة ${SURAS[s - 1][1]} — من ${toArN(a1)} إلى ${toArN(pl.a2)}`;
      } else if (type === 'page') {
        if (!(s >= 1 && s <= 604)) return toast('أدخل رقم صفحة صحيح (1–604)');
        pl.page1 = s; pl.page2 = a1 >= 1 && a1 >= s ? Math.min(a1, 604) : s;
        title = `صفحة ${toArN(pl.page1)}${pl.page2 !== pl.page1 ? ' إلى ' + toArN(pl.page2) : ''}`;
      } else if (type === 'juz') {
        if (!(s >= 1 && s <= 30)) return toast('أدخل رقم جزء صحيح (1–30)');
        pl.juz = s; title = 'الجزء ' + toArN(s);
      }
      const hh = hifz();
      hh.plans.push(Object.assign(pl, { title }));
      logHifz(hh, 'إنشاء خطة', title);
      saveH(hh); toast('أُنشئت الخطة ✓'); P.open('hifz');
    };
  };


  /* ================= تقنيات التحفيظ ================= */
  const TECH_NAMES = { cards: '🃏 بطاقات الحفظ', around: '🔗 السابق واللاحق', order: '🧩 ترتيب الآيات', complete: '✍️ إكمال الآية', listen: '🎧 الاستماع المركّز' };

  function techLog(type, ref) {
    const hh = hifz(); logHifz(hh, type, ref); saveH(hh);
  }

  function techView(id) {
    const h = hifz();
    const body = P.$p('#p2body');
    body.innerHTML = `
      <button class="p2btn ghost sm" id="p2tBack">⬅ مركز الحفظ</button>
      <div class="p2card" style="margin-top:12px">
        <h2 style="margin:4px 0;color:var(--p2e2);font-size:16px">${TECH_NAMES[id] || 'تقنية'}</h2>
        <div class="mini" style="color:var(--p2ink2);line-height:2">اختر مصدر الآيات ثم ابدأ.</div>
        <div class="p2row" style="margin-top:10px">
          <select class="p2input" id="p2tSrc" style="flex:1;min-width:170px">
            <option value="due">المراجعة المستحقة اليوم</option>
            ${h.plans.map(pl => `<option value="${pl.id}">خطة: ${esc(pl.title)}</option>`).join('')}
            <option value="custom">نطاق مخصص…</option>
          </select>
          <select class="p2input" id="p2tSura" style="flex:1;min-width:150px;display:none"></select>
          <input class="p2input" id="p2tA1" type="number" min="1" placeholder="من آية" style="flex:1;min-width:100px;display:none">
          <input class="p2input" id="p2tA2" type="number" min="1" placeholder="إلى آية" style="flex:1;min-width:100px;display:none">
          <button class="p2btn gold" id="p2tGo">▶ ابدأ</button>
        </div>
      </div>
      <div class="p2card" id="p2tStage" style="margin-top:12px"></div>`;
    $p('#p2tBack').onclick = () => P.open('hifz');
    const sel = $p('#p2tSrc');
    $p('#p2tSura').innerHTML = SURAS.map((sr, i) => `<option value="${i + 1}">${esc(sr[1])}</option>`).join('');
    const toggleCustom = () => {
      const c = sel.value === 'custom';
      ['#p2tSura', '#p2tA1', '#p2tA2'].forEach(k => { $p(k).style.display = c ? '' : 'none'; });
    };
    sel.onchange = toggleCustom;
    toggleCustom();
    $p('#p2tGo').onclick = () => {
      let ayahs = [];
      if (sel.value === 'due') {
        const hh = hifz();
        ayahs = Object.entries(hh.rev).filter(([k, v]) => v.due <= P.today() && hh.marks[k] === 'memo')
          .map(([k]) => k.split(':').map(Number));
      } else if (sel.value === 'custom') {
        const s2 = +$p('#p2tSura').value, a1 = +$p('#p2tA1').value, a2 = +$p('#p2tA2').value;
        if (!(s2 >= 1 && s2 <= 114 && a1 >= 1 && a2 >= a1)) return toast('اختر السورة وحدد نطاقًا صحيحًا (من آية، إلى آية)');
        const end = Math.min(a2, SURAS[s2 - 1][2], a1 + 59);
        for (let a = a1; a <= end; a++) ayahs.push([s2, a]);
      } else {
        const pl = hifz().plans.find(x => x.id === sel.value);
        if (pl) ayahs = planAyahs(pl);
      }
      if (!ayahs.length) return toast('لا آيات في المصدر المختار');
      ayahs = ayahs.slice().sort((x, y) => (x[0] * 1000 + x[1]) - (y[0] * 1000 + y[1]));
      const stage = $p('#p2tStage');
      if (id === 'listen') return techListen(stage, ayahs);
      if (id === 'cards') return techCards(stage, ayahs);
      if (id === 'complete') return techComplete(stage, ayahs);
      if (id === 'around') return techAround(stage, ayahs);
      if (id === 'order') return techOrder(stage, ayahs);
    };
  }

  function techCards(stage, ayahs) {
    let i = 0, revealed = false, ok = 0, again = 0;
    const draw = () => {
      if (i >= ayahs.length) {
        techLog('تقنية: بطاقات الحفظ', toArN(ayahs.length) + ' آية — ثقة ' + toArN(ok) + ' وإعادة ' + toArN(again));
        stage.innerHTML = `<div class="p2empty">🎉 اكتملت الجولة: ${toArN(ok)} بثقة · ${toArN(again)} بإعادة.</div>
          <div class="p2row" style="margin-top:10px"><button class="p2btn gold" id="p2tAgain">↻ جولة أخرى</button></div>`;
        $p('#p2tAgain').onclick = () => { i = 0; revealed = false; ok = 0; again = 0; draw(); };
        return;
      }
      const [s, a] = ayahs[i];
      stage.innerHTML = `
        <div class="p2row" style="justify-content:space-between"><b>البطاقة ${toArN(i + 1)} / ${toArN(ayahs.length)}</b><span class="p2chip">${esc(SURAS[s - 1][1])} · ${toArN(a)}</span></div>
        <div class="ayaText" style="margin:12px 0;${revealed ? '' : 'filter:blur(7px);user-select:none;cursor:pointer'}">${esc(ayaLine(s, a))}</div>
        <div class="p2row">
          ${revealed
            ? '<button class="p2btn gold" id="p2tOk">✅ حفظتها</button><button class="p2btn ghost" id="p2tRep">↻ أعيدها لاحقًا</button>'
            : '<button class="p2btn gold" id="p2tShow">👁 إظهار النص</button>'}
        </div>`;
      if (revealed) {
        $p('#p2tOk').onclick = () => { ok++; i++; revealed = false; draw(); };
        $p('#p2tRep').onclick = () => { again++; i++; revealed = false; draw(); };
      } else {
        const show = () => { revealed = true; draw(); };
        $p('#p2tShow').onclick = show;
        stage.querySelector('.ayaText').onclick = show;
      }
    };
    draw();
  }

  function techComplete(stage, ayahs) {
    let i = 0, revealed = false, ok = 0, again = 0;
    const half = t => {
      const w = t.split(/\s+/);
      if (w.length < 6) return { head: t, tail: '' };
      const cut = Math.ceil(w.length / 2);
      return { head: w.slice(0, cut).join(' ') + ' …', tail: w.slice(cut).join(' ') };
    };
    const draw = () => {
      if (i >= ayahs.length) {
        techLog('تقنية: إكمال الآية', toArN(ayahs.length) + ' آية — ثقة ' + toArN(ok));
        stage.innerHTML = `<div class="p2empty">🎉 اكتملت الجولة: ${toArN(ok)} أكملتها · ${toArN(again)} تحتاج مراجعة.</div>
          <div class="p2row" style="margin-top:10px"><button class="p2btn gold" id="p2tAgain">↻ جولة أخرى</button></div>`;
        $p('#p2tAgain').onclick = () => { i = 0; revealed = false; ok = 0; again = 0; draw(); };
        return;
      }
      const [s, a] = ayahs[i];
      const t = ayaLine(s, a), hp = half(t);
      stage.innerHTML = `
        <div class="p2row" style="justify-content:space-between"><b>أكمل الآية ${toArN(i + 1)} / ${toArN(ayahs.length)}</b><span class="p2chip">${esc(SURAS[s - 1][1])} · ${toArN(a)}</span></div>
        <div class="ayaText" style="margin:12px 0">${esc(hp.head)}${revealed ? esc(hp.tail) : ''}</div>
        <div class="p2row">
          ${revealed
            ? '<button class="p2btn gold" id="p2tOk">✅ أكملتها</button><button class="p2btn ghost" id="p2tRep">↻ تحتاج مراجعة</button>'
            : '<button class="p2btn gold" id="p2tShow">👁 إظهار الباقي</button>'}
        </div>`;
      if (revealed) {
        $p('#p2tOk').onclick = () => { ok++; i++; revealed = false; draw(); };
        $p('#p2tRep').onclick = () => { again++; i++; revealed = false; draw(); };
      } else {
        $p('#p2tShow').onclick = () => { revealed = true; draw(); };
      }
    };
    draw();
  }

  function techAround(stage, ayahs) {
    let qi = 0, score = 0, q = null;
    const N = Math.min(6, Math.max(3, ayahs.length));
    const words = (s, a, n) => ((AYATEXT[s + ':' + a] || '').split(/\s+/).slice(0, n).join(' ')) + '…';
    const makeQ = () => {
      const cands = ayahs.filter(([s, a]) => {
        const up = AYATEXT[s + ':' + (a + 1)] || '', dn = AYATEXT[s + ':' + (a - 1)] || '';
        return (a < SURAS[s - 1][2] && up) || (a > 1 && dn);
      });
      const pool = cands.length ? cands : ayahs;
      const [s, a] = pool[Math.floor(Math.random() * pool.length)];
      const hasUp = a < SURAS[s - 1][2] && (AYATEXT[s + ':' + (a + 1)] || '');
      const hasDn = a > 1 && (AYATEXT[s + ':' + (a - 1)] || '');
      const dir = hasUp && hasDn ? (Math.random() < .5 ? 1 : -1) : (hasUp ? 1 : -1);
      const correct = [s, a + dir];
      const wrong = [];
      const seen = new Set([a, a + dir]);
      while (wrong.length < 3) {
        const ra = 1 + Math.floor(Math.random() * SURAS[s - 1][2]);
        if (seen.has(ra)) continue;
        seen.add(ra);
        if (AYATEXT[s + ':' + ra]) wrong.push([s, ra]);
      }
      const opts = [correct, ...wrong].map(x => ({ x, ok: x[1] === correct[1] })).sort(() => Math.random() - .5);
      q = { s, a, dir, opts };
    };
    const draw = () => {
      if (qi >= N) {
        techLog('تقنية: السابق واللاحق', 'جولة ' + toArN(score) + '/' + toArN(N));
        stage.innerHTML = `<div class="p2empty">🏁 النتيجة: ${toArN(score)} / ${toArN(N)}</div>
          <div class="p2row" style="margin-top:10px"><button class="p2btn gold" id="p2tAgain">↻ جولة أخرى</button></div>`;
        $p('#p2tAgain').onclick = () => { qi = 0; score = 0; makeQ(); draw(); };
        return;
      }
      if (!q) makeQ();
      stage.innerHTML = `
        <div class="p2row" style="justify-content:space-between"><b>سؤال ${toArN(qi + 1)} / ${toArN(N)} · النقاط ${toArN(score)}</b><span class="p2chip">${q.dir > 0 ? 'ما الآية التالية؟' : 'ما الآية السابقة؟'}</span></div>
        <div class="ayaText" style="margin:12px 0">${esc(words(q.s, q.a, 8))}</div>
        <div class="p2grid" style="grid-template-columns:1fr">
          ${q.opts.map((o, idx) => `<button class="p2btn ghost" data-opt="${idx}" style="text-align:right;white-space:normal;line-height:1.9">${esc(words(o.x[0], o.x[1], 8))}</button>`).join('')}
        </div>`;
      stage.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => {
        const o = q.opts[+b.dataset.opt];
        if (o.ok) { score++; toast('إجابة صحيحة ✓'); }
        else {
          const c = q.opts.find(x => x.ok);
          toast('الصحيح يبدأ: ' + words(c.x[0], c.x[1], 5));
        }
        qi++; q = null;
        setTimeout(draw, 400);
      });
    };
    draw();
  }

  function techOrder(stage, ayahs) {
    const n = Math.min(5, ayahs.length);
    const start = Math.floor(Math.random() * Math.max(1, ayahs.length - n + 1));
    const seq = ayahs.slice(start, start + n);
    const cards = seq.map((x, i) => ({ x, i, done: false })).sort(() => Math.random() - .5);
    let placed = 0, mistakes = 0;
    const draw = () => {
      if (placed >= n) {
        techLog('تقنية: ترتيب الآيات', toArN(n) + ' آيات — أخطاء ' + toArN(mistakes));
        stage.innerHTML = `<div class="p2empty">🎉 رتّبت ${toArN(n)} آيات — عدد الأخطاء ${toArN(mistakes)}.</div>
          <div class="p2row" style="margin-top:10px"><button class="p2btn gold" id="p2tAgain">↻ جولة أخرى</button></div>`;
        $p('#p2tAgain').onclick = () => techOrder(stage, ayahs);
        return;
      }
      stage.innerHTML = `
        <div class="p2row" style="justify-content:space-between"><b>رتّب الآيات كما في المصحف (اضغط بالترتيب)</b><span class="p2chip">${toArN(placed)} / ${toArN(n)}</span></div>
        <div class="p2grid" style="margin-top:10px">
          ${cards.filter(c => !c.done).map(c => `<button class="p2btn ghost" data-ord="${c.i}" style="text-align:right;white-space:normal;line-height:1.9">${esc((AYATEXT[c.x[0] + ':' + c.x[1]] || '').split(/\s+/).slice(0, 5).join(' '))}…</button>`).join('')}
        </div>`;
      stage.querySelectorAll('[data-ord]').forEach(b => b.onclick = () => {
        const idx = +b.dataset.ord;
        if (idx === placed) {
          cards.find(c => c.i === idx).done = true;
          placed++;
          draw();
        } else {
          mistakes++;
          b.classList.add('danger');
          setTimeout(() => b.classList.remove('danger'), 450);
        }
      });
    };
    draw();
  }

  function techListen(stage, ayahs) {
    const [s1, a1] = ayahs[0], [s2, a2] = ayahs[ayahs.length - 1];
    stage.innerHTML = `
      <div class="mini" style="color:var(--p2ink2);line-height:2">استماع مركّز على ${toArN(ayahs.length)} آية: كل آية تُكرَّر ثم ينتقل تلقائيًا.</div>
      <div class="p2row" style="margin-top:10px">
        <select class="p2input" id="p2tRep" style="flex:1;min-width:130px">
          <option value="1">مرة واحدة</option><option value="2" selected>مرتان</option><option value="3">3 مرات</option><option value="4">4 مرات</option>
        </select>
        <button class="p2btn gold" id="p2tPlay">▶ ابدأ الاستماع</button>
      </div>`;
    $p('#p2tPlay').onclick = () => {
      const n = Math.max(1, Math.min(4, +$p('#p2tRep').value || 1));
      recRange = { s1, a1, s2, a2 }; rangeSync();
      setRepeat(n);
      playAyah(s1, a1);
      techLog('تقنية: الاستماع المركّز', toArN(ayahs.length) + ' آية × ' + toArN(n));
      toast('▶ تكرار كل آية ' + toArN(n) + ' ثم التالي');
    };
  }

  /* ---------- شاشة الخطة: علامات + اختبار ذاتي + صوت ---------- */
  function planView(pid) {
    const h = hifz();
    const pl = h.plans.find(x => x.id === pid);
    if (!pl) return;
    const ayahs = planAyahs(pl);
    const body = P.$p('#p2body');
    const state = { hidden: true };
    const draw = () => {
      body.innerHTML = `
        <button class="p2btn ghost sm" id="p2pBack">⬅ مركز الحفظ</button>
        <div class="p2card" style="margin-top:12px">
          <h2 style="margin:4px 0;color:var(--p2e2);font-size:16px">${esc(pl.title)}</h2>
          <div class="mini" style="color:var(--p2ink2)">${ayahs.length} آية · التقدّم ${toArN(pctMemoIn(ayahs, h.marks))}٪ (بعلاماتك أنت)</div>
          <div class="p2row" style="margin-top:10px">
            <button class="p2btn gold" id="p2pAudio">▶ تشغيل نطاق الخطة (تكرار ثم التالي)</button>
            <button class="p2btn ghost" id="p2pHide">${state.hidden ? '👁 إظهار النصوص (اختبار ذاتي)' : '🙈 إخفاء النصوص'}</button>
            <button class="p2btn ghost" id="p2pAllMemo">✓ علامة "محفوظة" للنطاق</button>
            <button class="p2btn ghost" id="p2pAllRev">↻ علامة "تحتاج مراجعة" للنطاق</button>
          </div>
          <div class="mini" style="color:var(--p2ink2);margin-top:8px">العلامات تُطبَّق بعد تأكيدك — لا شيء يُعلَّم آليًا.</div>
        </div>
        ${ayahs.map(([s, a], i) => {
        const k = s + ':' + a, st = h.marks[k] || 'new';
        return `<div class="p2entry ${st === 'memo' ? 'hl' : ''}" data-k="${k}">
            <div class="p2row" style="justify-content:space-between">
              <b>${esc(SURAS[s - 1][1])} · ${toArN(a)}</b>
              <span class="p2chip ${st === 'memo' ? 'g' : (st === 'rev' ? 'r' : '')}">${st === 'memo' ? 'محفوظة' : (st === 'rev' ? 'تحتاج مراجعة' : 'جديدة')}</span>
            </div>
            <div class="ayaText" style="${state.hidden ? 'filter:blur(5px);user-select:none;cursor:pointer' : ''}">${esc(ayaLine(s, a))}</div>
            <div class="p2row" style="margin-top:8px">
              <button class="p2btn sm ghost" data-ls="${k}">▶</button>
              <button class="p2btn sm ${st === 'memo' ? 'gold' : 'ghost'}" data-m="memo" data-k2="${k}">محفوظة</button>
              <button class="p2btn sm ${st === 'rev' ? 'danger' : 'ghost'}" data-m="rev" data-k2="${k}">تحتاج مراجعة</button>
              <button class="p2btn sm ghost" data-m="new" data-k2="${k}">لم تُحفظ</button>
            </div>
          </div>`;
      }).join('')}`;
      $p('#p2pBack').onclick = () => P.open('hifz');
      $p('#p2pAudio').onclick = () => {
        const [s1, a1] = ayahs[0], [s2, a2] = ayahs[ayahs.length - 1];
        recRange = { s1, a1, s2, a2 }; rangeSync();
        setRepeat(2);
        playAyah(s1, a1);
        toast('التكرار: كل آية مرتين ثم التالي — النطاق مفعّل');
      };
      $p('#p2pHide').onclick = () => { state.hidden = !state.hidden; draw(); };
      $p('#p2pAllMemo').onclick = () => {
        if (!confirm(`تأكيد: تعليم ${ayahs.length} آية كـ«محفوظة»؟ (تأكيدك اليدوي مطلوب دائمًا)`)) return;
        const hh = hifz();
        ayahs.forEach(([s, a]) => { hh.marks[s + ':' + a] = 'memo'; hh.rev[s + ':' + a] = { due: new Date(Date.now() + 86400000).toISOString().slice(0, 10), iv: 1, last: P.today() }; });
        logHifz(hh, 'تعليم نطاق محفوظًا', pl.title); saveH(hh); toast('تم ✓'); planView(pid);
      };
      $p('#p2pAllRev').onclick = () => {
        const hh = hifz();
        ayahs.forEach(([s, a]) => { hh.marks[s + ':' + a] = 'rev'; });
        logHifz(hh, 'نطاق يحتاج مراجعة', pl.title); saveH(hh); toast('تم ✓'); planView(pid);
      };
      body.querySelectorAll('.ayaText').forEach(el => el.onclick = () => { if (state.hidden) { state.hidden = false; draw(); } });
      body.querySelectorAll('[data-ls]').forEach(el => el.onclick = () => { const [s, a] = el.dataset.ls.split(':').map(Number); playAyah(s, a); });
      body.querySelectorAll('[data-k2]').forEach(el => el.onclick = () => {
        const hh = hifz(); const k = el.dataset.k2, m = el.dataset.m;
        hh.marks[k] = m;
        if (m === 'memo') hh.rev[k] = { due: new Date(Date.now() + 86400000).toISOString().slice(0, 10), iv: 1, last: P.today() };
        logHifz(hh, 'علامة: ' + m, k); saveH(hh); planView(pid);
      });
    };
    draw();
  }

  function ayaLine(s, a) {
    try {
      /* استخراج نص الآية من AYATEXT إن وُجد */
      if (typeof AYATEXT !== 'undefined' && AYATEXT[s + ':' + a]) return String(AYATEXT[s + ':' + a]).slice(0, 220);
    } catch (e) { }
    return '…';
  }

  /* ================= الاختبارات ================= */
  const QCATS = { quran: 'القرآن', tafsir: 'التفسير', hadith: 'الحديث', seerah: 'السيرة', aqidah: 'العقيدة', fiqh: 'الفقه', history: 'التاريخ الإسلامي', arabic: 'العربية' };
  const REVIEW_NOTE = 'مُراجَعة تحريرية: مُولَّدة آليًا من بيانات المنصة — بانتظار مراجعة علمية قبل اعتبارها مرجعًا تعليميًا معتمدًا.';
  const SRC_TABLE = 'جدول البيانات في المنصة (مصدر موثوق للإجابة)';

  let BANK = null;
  async function buildBank() {
    if (BANK) return BANK;
    const Q = [];
    let uid = 0;
    const add = q => Q.push(Object.assign({ id: 'q' + (++uid), review: REVIEW_NOTE }, q));

    /* أسئلة السور (من جدول السور) */
    for (const idx of [0, 1, 17, 35, 54, 66, 111, 112, 113]) {
      const sr = SURAS[idx];
      const wrong = SURAS.filter((x, i) => i !== idx).sort(() => Math.random() - .5).slice(0, 3).map(x => x[2]);
      const opts = [sr[2], ...wrong].sort(() => Math.random() - .5);
      add({
        cat: 'quran', level: 'تمهيدي', type: 'mcq',
        q: `كم عدد آيات سورة ${sr[1]}؟`,
        opts: opts.map(String), a: opts.indexOf(sr[2]),
        explain: `سورة ${sr[1]} عدد آياتها ${sr[2]} وفق جدول سور المصحف في المنصة.`,
        src: SRC_TABLE + ' — سور المصحف'
      });
    }
    for (const idx of [111, 112, 113, 0, 1]) {
      const sr = SURAS[idx];
      add({
        cat: 'quran', level: 'تمهيدي', type: 'tf',
        q: `سورة ${sr[1]} ${sr[3]} (حسب جدول المصحف).`,
        a: true, explain: `نوع السورة في الجدول: ${sr[3]}.`, src: SRC_TABLE + ' — سور المصحف'
      });
    }
    add({ cat: 'quran', level: 'متوسط', type: 'mcq', q: 'كم عدد سور القرآن الكريم وفق جدول المصحف في المنصة؟', opts: ['114', '112', '116', '110'], a: 0, explain: 'الجدول يحوي 114 سورة.', src: SRC_TABLE });

    /* أسئلة الكتب (من بيانات الكتب نفسها) */
    const booksMeta = [
      { id: 'abudawud', part: 'abudawud', cat: 'hadith' },
      { id: 'nasai', part: 'nasai', cat: 'hadith' },
      { id: 'tirmidhi', part: 'tirmidhi', cat: 'hadith' },
      { id: 'ibnmajah', part: 'ibnmajah', cat: 'hadith' },
      { id: 'malik', part: 'malik', cat: 'hadith' },
      { id: 'shamail', part: 'shamail', cat: 'seerah' },
      { id: 'hisn', part: 'hisn', cat: 'aqidah' },
      { id: 'daw', part: 'daw', cat: 'aqidah' }
    ];
    const loaded = [];
    for (const bm of booksMeta) {
      try {
        await need(bm.part);
        const D = LIB['_' + bm.part];
        if (D && D.t) loaded.push({ t: D.t, a: D.a || '', cat: bm.cat, n: (D.H || D.P || []).length, u: D.u || 'مقطعًا' });
      } catch (e) { }
    }
    loaded.forEach(b => {
      if (b.a) {
        const others = loaded.filter(x => x.a && x.a !== b.a).map(x => x.a);
        if (others.length >= 2) {
          const opts = [b.a, ...others.slice(0, 3)].sort(() => Math.random() - .5);
          add({
            cat: b.cat, level: 'متوسط', type: 'mcq',
            q: `من مؤلف «${b.t}» وفق بيانات النسخة المتوفرة؟`,
            opts, a: opts.indexOf(b.a),
            explain: `بيانات الكتاب «${b.t}» تسند تأليفه إلى: ${b.a}.`,
            src: `بيانات الكتاب «${b.t}» في المنصة`
          });
        }
        add({
          cat: b.cat, level: 'تمهيدي', type: 'tf',
          q: `«${b.t}» من تأليف: ${b.a} (وفق بيانات النسخة).`,
          a: true, explain: 'الإسناد مأخوذ من حقل المؤلف في بيانات الكتاب.', src: `بيانات الكتاب «${b.t}»`
        });
      }
      add({
        cat: b.cat, level: 'تمهيدي', type: 'mcq',
        q: `كم عدد ${b.u} في «${b.t}» بهذه النسخة المتوفرة؟`,
        opts: [String(b.n), String(Math.max(1, b.n - 3)), String(b.n + 5), String(Math.max(1, Math.round(b.n / 2)))].sort(() => Math.random() - .5),
        a: 0, explain: `النسخة المتوفرة تحوي ${b.n} ${b.u}.`, src: `بيانات الكتاب «${b.t}»`
      });
    });

    /* الربط الخاطئ (خيارات حقيقية من جدول آخر) */
    if (loaded.length >= 3) {
      const b1 = loaded[0], b2 = loaded.find(x => x.a && x.a !== b1.a);
      if (b1.a && b2) add({
        cat: b1.cat, level: 'متوسط', type: 'tf',
        q: `«${b1.t}» من تأليف: ${b2.a}.`,
        a: false, explain: `الصواب: «${b1.t}» لـ${b1.a}، و«${b2.t}» لـ${b2.a}.`,
        src: 'حقول المؤلفين في بيانات الكتابين'
      });
    }

    /* التفاسير */
    const TAFQ = [
      { n: 'الميسّر', a: 'إعداد مجمع الملك فهد' },
      { n: 'السعدي', a: 'الشيخ عبد الرحمن السعدي' },
      { n: 'ابن كثير', a: 'الحافظ ابن كثير' },
      { n: 'الطبري', a: 'الإمام أبو جعفر الطبري' },
      { n: 'القرطبي', a: 'الإمام القرطبي' }
    ];
    TAFQ.forEach(t => {
      const others = TAFQ.filter(x => x.a !== t.a).map(x => x.a);
      const opts = [t.a, ...others.slice(0, 3)].sort(() => Math.random() - .5);
      add({
        cat: 'tafsir', level: 'متوسط', type: 'mcq',
        q: `إلى من يُنسب تفسير «${t.n}» المتوفر في المنصة؟`,
        opts, a: opts.indexOf(t.a),
        explain: `لوحة المصادر تنص على: ${t.n} — ${t.a}.`,
        src: 'لوحة المصادر ونسب المحتوى في المنصة'
      });
    });
    add({
      cat: 'tafsir', level: 'تمهيدي', type: 'mcq',
      q: 'أي التفاسير التالية متوفرة في المنصة؟',
      opts: ['الميسّر والسعدي وابن كثير والطبري والقرطبي', 'تفسير واحد فقط', 'تفاسير لا تُنسب لمصادرها', 'لا تفسير متوفر'],
      a: 0, explain: 'المنصة تعرض خمسة تفاسير منسوبة لمصادرها.', src: 'لوحة المصادر في المنصة'
    });

    /* الأربعون النووية والشيوخ (من بيانات audio/hadith) */
    try {
      await need('hadith');
      const arb = (LIB.HD && LIB.HD.ARB) || LIB.ARB || [];
      if (arb.length) {
        add({ cat: 'hadith', level: 'تمهيدي', type: 'mcq', q: `كم عدد أحاديث «الأربعون النووية» في هذه النسخة؟`, opts: [String(arb.length), '20', '50', '100'], a: 0, explain: `النسخة تحوي ${arb.length} حديثًا.`, src: 'بيانات الأربعون النووية في المنصة' });
      }
    } catch (e) { }
    try {
      await need('audio');
      const A = LIB._audio;
      if (A && A.scholars.length) {
        const s = A.scholars[0];
        const others = A.scholars.slice(1).map(x => x.n);
        if (others.length >= 2) {
          const opts = [s.n, ...others.slice(0, 3)].sort(() => Math.random() - .5);
          add({
            cat: 'history', level: 'تمهيدي', type: 'mcq',
            q: `«${s.b.slice(0, 40)}…» — إلى أي شيخ/داعية تُنسب هذه السيرة في المنصة؟`,
            opts, a: opts.indexOf(s.n),
            explain: `السيرة في بيانات المكتبة الصوتية تعود إلى ${s.n} (${s.r}).`,
            src: 'بيانات المكتبة الصوتية في المنصة'
          });
        }
      }
    } catch (e) { }
    BANK = Q;
    return Q;
  }

  const quizState = { list: [], i: 0, answers: [], started: 0, timer: null, left: 0, timed: false };

  P.RENDERERS.quiz = async function (body) {
    const hist = p2store.get('quizHist', []);
    body.innerHTML = `
      <div class="p2card">
        <b style="font-size:15px">📝 الاختبارات والتقييم</b>
        <div class="mini" style="color:var(--p2ink2);margin-top:6px;line-height:2">
          بنك أسئلة مُشتقّ من بيانات المنصة الموثوقة — لكل سؤال مصدره وحالة مراجعته التحريرية.
          لا تُولَّد أسئلة دينية بلا مصدر. (${REVIEW_NOTE})
        </div>
      </div>
      <div class="p2card" style="margin-top:14px">
        <div class="p2row">
          <select class="p2input" id="p2qCat" style="flex:1;min-width:130px"><option value="">كل الفئات</option>${Object.entries(QCATS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
          <select class="p2input" id="p2qLevel" style="flex:1;min-width:110px"><option value="">كل المستويات</option><option>تمهيدي</option><option>متوسط</option><option>متقدم</option></select>
          <select class="p2input" id="p2qN" style="flex:1;min-width:100px"><option value="5">5 أسئلة</option><option value="10">10 أسئلة</option></select>
          <select class="p2input" id="p2qTimed" style="flex:1;min-width:120px"><option value="">بلا وقت</option><option value="60">دقيقة لكل سؤال</option><option value="30">نصف دقيقة</option></select>
          <button class="p2btn gold" id="p2qStart">ابدأ الاختبار</button>
        </div>
        <div class="mini" style="color:var(--p2ink2);margin-top:8px">اختيار عشوائي من بنك الأسئلة المُعتمد (المصدر + حالة المراجعة مذكوران مع كل سؤال).</div>
      </div>
      <div class="p2secT">🕘 سجل الاختبارات</div>
      <div class="p2card" id="p2qHist"></div>`;
    $p('#p2qHist').innerHTML = hist.length ? hist.slice(0, 12).map(hh => `
      <div class="mini" style="padding:7px 0;border-bottom:1px dashed var(--p2bd)">
        <b>${esc(hh.catn)}</b> — ${toArN(hh.score)}/${toArN(hh.total)} (${toArN(Math.round(hh.score / hh.total * 100))}٪) · ${new Date(hh.at).toLocaleString('ar-EG')}
      </div>`).join('') : '<div class="p2empty">لا اختبارات بعد.</div>';
    $p('#p2qStart').onclick = async () => {
      $p('#p2qStart').textContent = 'جارٍ تحضير الأسئلة…';
      const bank = await buildBank();
      const custom = p2store.get('quizCustom', []).filter(q => q.status === 'published' || q.status === 'approved');
      const all = bank.concat(custom);
      const cat = $p('#p2qCat').value, lv = $p('#p2qLevel').value, n = +$p('#p2qN').value;
      let list = all.filter(q => (!cat || q.cat === cat) && (!lv || q.level === lv));
      list = list.sort(() => Math.random() - .5).slice(0, n);
      if (!list.length) { toast('لا توجد أسئلة مطابقة'); $p('#p2qStart').textContent = 'ابدأ الاختبار'; return; }
      quizState.list = list; quizState.i = 0; quizState.answers = []; quizState.started = Date.now();
      quizState.timed = !!$p('#p2qTimed').value; quizState.per = +($p('#p2qTimed').value || 0);
      runQuiz();
    };
  };

  function runQuiz() {
    const body = P.$p('#p2body');
    clearInterval(quizState.timer);
    const draw = () => {
      const q = quizState.list[quizState.i];
      const sel = quizState.answers[quizState.i];
      body.innerHTML = `
        <div class="p2card">
          <div class="p2row" style="justify-content:space-between">
            <b>السؤال ${toArN(quizState.i + 1)} / ${toArN(quizState.list.length)}</b>
            <span class="p2chip ${q.level === 'تمهيدي' ? '' : 'g'}">${esc(q.level)}</span>
            <span class="p2chip">${esc(QCATS[q.cat] || q.cat)}</span>
            ${quizState.timed ? `<span class="p2chip r" id="p2qClock">⏱ ${toArN(quizState.left)}ث</span>` : ''}
          </div>
          <div class="p2prog" style="margin:10px 0"><i style="width:${Math.round(quizState.i / quizState.list.length * 100)}%"></i></div>
          <h3 style="line-height:2;font-size:15px;margin:8px 0">${esc(q.q)}</h3>
          <div id="p2qOpts">
            ${q.type === 'tf'
          ? `<button class="p2opt ${sel === true ? 'sel' : ''}" data-v="1">صح</button><button class="p2opt ${sel === false ? 'sel' : ''}" data-v="0">خطأ</button>`
          : q.opts.map((o, i) => `<button class="p2opt ${sel === i ? 'sel' : ''}" data-v="${i}">${esc(o)}</button>`).join('')}
          </div>
          <div class="mini" style="color:var(--p2ink2);margin-top:10px;border-top:1px dashed var(--p2bd);padding-top:9px">
            <b>المصدر:</b> ${esc(q.src)}<br><b>حالة المراجعة:</b> ${esc(q.review || REVIEW_NOTE)}
          </div>
          <div class="p2row" style="margin-top:12px">
            <button class="p2btn ghost" id="p2qPrev" ${quizState.i === 0 ? 'disabled' : ''}>‹ السابق</button>
            <button class="p2btn gold" id="p2qNext">${quizState.i === quizState.list.length - 1 ? 'إنهاء وتصحيح' : 'التالي ›'}</button>
          </div>
        </div>`;
      $p('#p2qOpts').onclick = e => {
        const b = e.target.closest('.p2opt'); if (!b) return;
        const v = b.dataset.v;
        quizState.answers[quizState.i] = q.type === 'tf' ? (v === '1') : +v;
        draw();
      };
      $p('#p2qPrev').onclick = () => { if (quizState.i > 0) { quizState.i--; draw(); } };
      $p('#p2qNext').onclick = () => {
        if (quizState.i < quizState.list.length - 1) { quizState.i++; startClock(); draw(); }
        else finishQuiz();
      };
    };
    const startClock = () => {
      clearInterval(quizState.timer);
      if (!quizState.timed) return;
      quizState.left = quizState.per;
      quizState.timer = setInterval(() => {
        quizState.left--;
        const c = $p('#p2qClock');
        if (c) c.textContent = '⏱ ' + toArN(Math.max(0, quizState.left)) + 'ث';
        if (quizState.left <= 0) {
          clearInterval(quizState.timer);
          if (quizState.i < quizState.list.length - 1) { quizState.answers[quizState.i] = quizState.answers[quizState.i] ?? -1; quizState.i++; startClock(); draw(); }
          else finishQuiz();
        }
      }, 1000);
    };
    draw(); startClock();
  }

  function finishQuiz() {
    clearInterval(quizState.timer);
    const body = P.$p('#p2body');
    const list = quizState.list, ans = quizState.answers;
    let score = 0;
    const topic = {};
    list.forEach((q, i) => {
      const right = q.type === 'tf' ? ans[i] === q.a : ans[i] === q.a;
      topic[q.cat] = topic[q.cat] || { ok: 0, n: 0 };
      topic[q.cat].n++;
      if (right) { score++; topic[q.cat].ok++; }
    });
    const pct = Math.round(score / list.length * 100);
    const hist = p2store.get('quizHist', []);
    hist.unshift({ at: Date.now(), score, total: list.length, catn: list.length ? (QCATS[list[0].cat] || 'متنوع') : 'متنوع', topics: topic });
    p2store.set('quizHist', hist.slice(0, 50));
    const weak = Object.entries(topic).filter(([k, v]) => v.ok / v.n < .6).map(([k]) => QCATS[k] || k);
    body.innerHTML = `
      <div class="p2card" style="text-align:center">
        <h2 style="color:var(--p2e2)">نتيجتك: ${toArN(score)} من ${toArN(list.length)} (${toArN(pct)}٪)</h2>
        <div class="p2row" style="justify-content:center;margin:10px 0">
          ${Object.entries(topic).map(([k, v]) => `<span class="p2chip">${esc(QCATS[k] || k)}: ${toArN(v.ok)}/${toArN(v.n)}</span>`).join('')}
        </div>
        ${weak.length ? `<div class="p2banner">توصيات التعلّم: تحتاج تعزيزًا في: ${esc(weak.join('، '))} — راجع الدورات المرتبطة في الأكاديمية والمكتبة.</div>` : '<div class="mini">أداء جيد في جميع المحاور — بارك الله فيك.</div>'}
        ${pct >= 80 ? `
        <div class="p2cert">
          <div style="font-size:12px;color:#8a6c22">شهادة إتمام مسار تعليمي</div>
          <h2>موسوسة المصحف — منصة التعلم</h2>
          <div style="font-size:13.5px">تشهد المنصة بأن المستخدم/ة <b>${esc((p2store.get('profile', {}) || {}).name || 'زائر/ة')}</b> أتم/ت هذا التقييم بنسبة ${toArN(pct)}٪ في ${new Date().toLocaleDateString('ar-EG')}</div>
          <div class="dis">هذه شهادة إتمام صادرة من المنصة نفسها لنشاط المستخدم داخلها — ليست إجازة علمية ولا شهادة تأهيل شرعي، ولا تُغني عن دراسة أهل العلم.</div>
        </div>` : ''}
        <div class="p2row" style="justify-content:center;margin-top:12px">
          <button class="p2btn gold" id="p2qAgain">اختبار جديد</button>
          <button class="p2btn ghost" id="p2qReview">مراجعة الإجابات</button>
        </div>
      </div>
      <div id="p2qRev" style="margin-top:14px"></div>`;
    $p('#p2qAgain').onclick = () => P.open('quiz');
    $p('#p2qReview').onclick = () => {
      $p('#p2qRev').innerHTML = list.map((q, i) => {
        const right = q.type === 'tf' ? ans[i] === q.a : ans[i] === q.a;
        return `<div class="p2entry ${right ? 'hl' : ''}">
          <div class="p2row" style="justify-content:space-between"><b>${right ? '✅' : '❌'} س${toArN(i + 1)}: ${esc(q.q)}</b></div>
          <div class="mini" style="margin-top:6px">إجابتك: ${esc(String(q.type === 'tf' ? (ans[i] === true ? 'صح' : ans[i] === false ? 'خطأ' : '—') : (ans[i] != null && ans[i] >= 0 ? q.opts[ans[i]] : '—')))}
          · الصحيح: ${esc(String(q.type === 'tf' ? (q.a ? 'صح' : 'خطأ') : q.opts[q.a]))}</div>
          <div class="mini" style="margin-top:5px;line-height:1.9">${esc(q.explain || '')}</div>
          <div class="src">المصدر: ${esc(q.src)}</div>
        </div>`;
      }).join('');
    };
  }
})(window.p2);
/* ===== Phase 2 — الأذكار + القارئ + الحساب + التنبيهات + الإدارة ===== */
(function (P) {
  'use strict';
  const { $p, $$p, esc, toArN, p2store, toast } = P;

  /* ================= الأذكار ================= */
  function azkarState() { return p2store.get('azkar', { checks: {}, tasbih: { n: 0, date: '', goal: 33 } }); }
  function saveAz(a) { p2store.set('azkar', a); }

  const AZ_TABS = [
    { k: 'morning', n: '🌤 أذكار الصباح', m: ['الصباح'] },
    { k: 'evening', n: '🌙 أذكار المساء', m: ['المساء'] },
    { k: 'prayer', n: '🕌 بعد الصلاة', m: ['الصلاة', 'السلام'] },
    { k: 'sleep', n: '🛏 النوم والاستيقاظ', m: ['النوم', 'الاستيقاظ', 'الرقاد', 'المنام'] },
    { k: 'nawawi', n: '📿 الأربعون النووية', m: [] },
    { k: 'all', n: '📖 كل الأبواب', m: [] }
  ];

  P.RENDERERS.azkar = async function (body, arg) {
    body.innerHTML = '<div class="p2skel"></div><div class="p2skel"></div>';
    try { await need('hisn'); await need('hadith'); } catch (e) { body.innerHTML = '<div class="p2empty">تعذّر تحميل بيانات الأذكار.</div>'; return; }
    const HS = typeof LIB !== 'undefined' && LIB._hisn;
    const ARB = (LIB.HD && LIB.HD.ARB) || LIB.ARB || [];
    if (!HS) { body.innerHTML = '<div class="p2empty">لا توجد بيانات.</div>'; return; }
    let tab = arg || 'morning';

    const draw = () => {
      const az = azkarState();
      const tabDef = AZ_TABS.find(t => t.k === tab);
      let items = [];
      if (tab === 'nawawi') {
        items = ARB.map((h, i) => ({ text: h.x || h.t || '', count: 1, src: h.src || 'الأربعون النووية', grade: '', key: 'nawawi_' + i }));
      } else if (tab === 'all') {
        items = HS.H.map((h, i) => ({ text: h.x || h.t || '', count: (HS.B[h.c] && HS.B[h.c][1]) || 1, src: h.s || 'حصن المسلم', grade: h.g, chap: HS.B[h.c] ? HS.B[h.c][0] : '', key: 'h_' + i }));
      } else {
        const chapIdx = [];
        HS.B.forEach((b, i) => { if (tabDef.m.some(m => b[0].includes(m))) chapIdx.push(i); });
        items = HS.H.filter(h => chapIdx.includes(h.c)).map((h, i) => ({
          text: h.x || h.t || '', count: (HS.B[h.c] && HS.B[h.c][1]) || 1,
          src: h.s || 'حصن المسلم — الشيخ سعيد بن علي بن وهف القحطاني', grade: h.g,
          chap: HS.B[h.c] ? HS.B[h.c][0] : '', key: tab + '_' + i
        }));
      }
      body.innerHTML = `
        <div class="p2card">
          <b style="font-size:15px">📿 الأذكار والعبادات اليومية</b>
          <div class="mini" style="color:var(--p2ink2);margin-top:6px;line-height:2">
            النصوص من «${esc(HS.t)}» — ${esc(HS.a)} بنصّها الأصلي ومصادره المذكورة مع كل ذكر.
            لا تُضاف أذكار أو أسانيد غير موجودة في البيانات.
          </div>
          <div class="p2row" style="margin-top:10px">
            <button class="p2btn ghost" id="p2tasbihCard">🔢 السبحة الإلكترونية</button>
            <button class="p2btn ghost" id="p2azCheck">✅ قائمة عبادات اليوم</button>
            <button class="p2btn ghost" id="p2azNotif">🔔 تذكير يومي</button>
          </div>
        </div>
        <div class="p2tabs" style="position:static;background:transparent;padding:12px 0;flex-wrap:wrap">
          ${AZ_TABS.map(t => `<button class="p2tab ${t.k === tab ? 'on' : ''}" data-az="${t.k}" style="color:${t.k === tab ? '#241c08' : 'var(--p2e2)'};background:${t.k === tab ? 'var(--p2g)' : '#eef3ee'};border-color:#d4e0d5">${t.n}</button>`).join('')}
        </div>
        ${items.length ? items.map(it => `
          <div class="p2entry">
            ${it.chap ? `<div class="p2chip">${esc(it.chap)}</div>` : ''}
            <div style="white-space:pre-line;font-size:14px">${esc(it.text)}</div>
            <div class="p2row" style="margin-top:10px">
              <button class="p2btn sm gold" data-count="${it.key}">التكرار: <b>${toArN(az.checks[it.key + '_n'] || 0)}</b> / ${toArN(it.count)}</button>
              <button class="p2btn sm ${az.checks[P.today() + it.key] ? 'gold' : 'ghost'}" data-check="${it.key}">${az.checks[P.today() + it.key] ? '✓ تم اليوم' : 'وضع علامة إتمام اليوم'}</button>
            </div>
            <div class="src">المصدر: ${esc(it.src)}${it.grade ? ' · الدرجة: ' + esc(it.grade) : ''}</div>
          </div>`).join('') : '<div class="p2empty">لا مواد في هذا القسم من البيانات المتوفرة.</div>'}`;

      body.querySelectorAll('[data-az]').forEach(el => el.onclick = () => { tab = el.dataset.az; draw(); });
      body.querySelectorAll('[data-count]').forEach(el => el.onclick = () => {
        const az2 = azkarState();
        const k = el.dataset.count + '_n';
        az2.checks[k] = (az2.checks[k] || 0) + 1;
        saveAz(az2); draw();
      });
      body.querySelectorAll('[data-check]').forEach(el => el.onclick = () => {
        const az2 = azkarState();
        const k = P.today() + el.dataset.check;
        if (az2.checks[k]) delete az2.checks[k]; else az2.checks[k] = true;
        saveAz(az2); draw();
      });
      $p('#p2tasbihCard').onclick = tasbihView;
      $p('#p2azCheck').onclick = checklistView;
      $p('#p2azNotif').onclick = () => { P.open('profile'); setTimeout(() => { const el = $p('#p2notifArea'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 250); };
    };
    draw();
  };

  function tasbihView() {
    const body = P.$p('#p2body');
    const draw = () => {
      const az = azkarState();
      if (az.tasbih.date !== P.today()) az.tasbih = { n: 0, date: P.today(), goal: az.tasbih.goal || 33 };
      body.innerHTML = `
        <button class="p2btn ghost sm" id="p2tBack">⬅ الأذكار</button>
        <div class="p2card" style="margin-top:12px;text-align:center">
          <h2 style="color:var(--p2e2)">🔢 السبحة الإلكترونية</h2>
          <div class="mini" style="color:var(--p2ink2)">عداد شخصي يُحفظ على جهازك — لا يُرسل لأي خادم.</div>
          <div style="font-size:52px;font-weight:900;color:var(--p2e);margin:18px 0" id="p2tN">${toArN(az.tasbih.n)}</div>
          <div class="p2prog" style="max-width:320px;margin:0 auto"><i style="width:${Math.min(100, Math.round(az.tasbih.n / (az.tasbih.goal || 33) * 100))}%"></i></div>
          <div class="mini" style="margin:8px">الهدف: ${toArN(az.tasbih.goal || 33)}</div>
          <button class="p2btn gold" id="p2tPlus" style="font-size:18px;padding:16px 34px;border-radius:20px">سَبِّح (+1)</button>
          <div class="p2row" style="justify-content:center;margin-top:14px">
            <button class="p2btn ghost sm" data-goal="33">٣٣</button>
            <button class="p2btn ghost sm" data-goal="100">١٠٠</button>
            <button class="p2btn ghost sm" data-goal="1000">١٠٠٠</button>
            <button class="p2btn ghost sm" id="p2tReset">تصفير العداد</button>
          </div>
        </div>`;
      $p('#p2tBack').onclick = () => P.open('azkar');
      $p('#p2tPlus').onclick = () => {
        const az2 = azkarState();
        if (az2.tasbih.date !== P.today()) az2.tasbih = { n: 0, date: P.today(), goal: az2.tasbih.goal || 33 };
        az2.tasbih.n++;
        saveAz(az2);
        $p('#p2tN').textContent = toArN(az2.tasbih.n);
        $p('.p2prog i').style.width = Math.min(100, Math.round(az2.tasbih.n / (az2.tasbih.goal || 33) * 100)) + '%';
      };
      $p('#p2tReset').onclick = () => {
        const az2 = azkarState(); az2.tasbih.n = 0; az2.tasbih.date = P.today(); saveAz(az2); draw();
      };
      body.querySelectorAll('[data-goal]').forEach(el => el.onclick = () => {
        const az2 = azkarState(); az2.tasbih.goal = +el.dataset.goal; saveAz(az2); draw();
      });
    };
    draw();
  }

  function checklistView() {
    const body = P.$p('#p2body');
    const az = azkarState();
    const items = [
      { k: 'fajr', n: 'صلاة الفجر في وقتها' },
      { k: 'quran', n: 'ورد القرآن اليومي' },
      { k: 'morning', n: 'أذكار الصباح' },
      { k: 'evening', n: 'أذكار المساء' },
      { k: 'hifz', n: 'جلسة الحفظ/المراجعة' },
      { k: 'wird', n: 'الورد من الأذكار' },
      { k: 'salawat', n: 'الصلاة على النبي ﷺ' }
    ];
    body.innerHTML = `
      <button class="p2btn ghost sm" id="p2cBack">⬅ الأذكار</button>
      <div class="p2card" style="margin-top:12px">
        <h2 style="color:var(--p2e2);font-size:16px">✅ قائمة عبادات اليوم — ${esc(new Date().toLocaleDateString('ar-EG'))}</h2>
        <div class="mini" style="color:var(--p2ink2);margin:8px 0">قائمة شخصية تُحفظ على جهازك — تذكير لطيف بلا مراقبة ولا ضغط.</div>
        ${items.map(it => `
          <label class="p2lesson" style="margin:8px 0;cursor:pointer">
            <input type="checkbox" data-cl="${it.k}" ${az.checks['cl_' + P.today() + '_' + it.k] ? 'checked' : ''} style="width:20px;height:20px">
            <div class="n">${it.n}</div>
          </label>`).join('')}
      </div>`;
    $p('#p2cBack').onclick = () => P.open('azkar');
    body.querySelectorAll('[data-cl]').forEach(el => el.onchange = () => {
      const az2 = azkarState();
      const k = 'cl_' + P.today() + '_' + el.dataset.cl;
      if (el.checked) az2.checks[k] = true; else delete az2.checks[k];
      saveAz(az2);
    });
  }

  /* ================= القارئ الرقمي ================= */
  const P2_BOOKS = [
    { id: 'bukhari', label: 'صحيح البخاري', cat: 'hadith' },
    { id: 'muslim', label: 'صحيح مسلم', cat: 'hadith' },
    { id: 'abudawud', label: 'سنن أبي داود', cat: 'hadith' },
    { id: 'nasai', label: 'سنن النسائي', cat: 'hadith' },
    { id: 'tirmidhi', label: 'جامع الترمذي', cat: 'hadith' },
    { id: 'ibnmajah', label: 'سنن ابن ماجه', cat: 'hadith' },
    { id: 'malik', label: 'الموطأ', cat: 'hadith' },
    { id: 'riyad', label: 'رياض الصالحين', cat: 'hadith' },
    { id: 'shamail', label: 'الشمائل المحمدية', cat: 'seerah' },
    { id: 'hisn', label: 'حصن المسلم', cat: 'manners' },
    { id: 'daw', label: 'الداء والدواء', cat: 'manners' }
  ];
  const BCATS = { hadith: 'الحديث', seerah: 'السيرة والشمائل', manners: 'الآداب والأذكار', aqidah: 'العقيدة', tafsir: 'التفسير' };

  async function bookData(id) {
    const meta = P2_BOOKS.find(b => b.id === id);
    if (id === 'bukhari' || id === 'muslim') {
      await need('hadith');
      const B = LIB.HD[id];
      return {
        id, label: meta.label, cat: meta.cat, author: 'غير مذكور في بيانات هذه النسخة (انسجامًا مع عدم الإضافة)',
        chaps: B.books.map(b => b[1]),
        entries: B.hadiths.map(h => ({ n: h.n, ci: B.books.findIndex(b => b[0] === h.c), text: h.x || h.t || '', extra: h.t || '', src: meta.label, grade: h.g || '' }))
      };
    }
    if (id === 'riyad') {
      await need('riyad');
      const RY = LIB.RY;
      return {
        id, label: 'رياض الصالحين', cat: meta.cat, author: 'الإمام يحيى النووي (كما هو مثبت على غلاف النسخة في المنصة)',
        chaps: RY.C.map(c => c[1]),
        entries: RY.H.map(h => ({ n: h.n, ci: h.c, text: h.x || h.t || '', extra: h.t || '', src: h.s || 'رياض الصالحين', grade: h.g || '' }))
      };
    }
    await need(id);
    const D = LIB['_' + id];
    if (!D) return null;
    if (D.H) {
      return {
        id, label: D.t || meta.label, cat: meta.cat, author: D.a || 'غير مذكور في بيانات هذه النسخة',
        chaps: D.B.map(b => b[0]),
        entries: D.H.map(h => ({ n: h.n, ci: h.c, text: h.x || h.t || '', extra: h.t || '', src: h.s || D.t || meta.label, grade: h.g || '' }))
      };
    }
    if (D.P) {
      return {
        id, label: D.t || meta.label, cat: meta.cat, author: D.a || 'غير مذكور في بيانات هذه النسخة',
        chaps: ['نص الكتاب'],
        entries: D.P.map((p, i) => ({ n: i + 1, ci: 0, text: String(p), extra: '', src: D.t || meta.label, grade: '' }))
      };
    }
    return null;
  }

  let RSTATE = { id: null, data: null, font: 17, theme: 'ivory', q: '', only: '' };

  function p2openReader(id) {
    const rd = document.createElement('div');
    rd.id = 'p2reader';
    rd.setAttribute('role', 'dialog'); rd.setAttribute('aria-label', 'قارئ الكتاب');
    document.body.appendChild(rd);
    RSTATE.id = id;
    RSTATE.font = p2store.get('rfont', 17);
    RSTATE.theme = p2store.get('rtheme', 'ivory');
    RSTATE.q = '';
    rd.className = 'r-' + RSTATE.theme;
    rd.innerHTML = `<div class="rhead"><b>جارٍ تحميل الكتاب…</b></div><div class="rbody"><div class="p2skel"></div><div class="p2skel"></div></div>`;
    rd.classList.add('open');
    drawReader();
  }

  async function drawReader() {
    const rd = $p('#p2reader');
    if (!rd) return;
    if (!RSTATE.data || RSTATE.data.id !== RSTATE.id) {
      try { RSTATE.data = await bookData(RSTATE.id); } catch (e) { rd.innerHTML = '<div class="rhead"><b>تعذّر تحميل الكتاب</b></div><div class="rbody"><div class="p2empty">' + esc(e.message) + '</div></div>'; return; }
    }
    const D = RSTATE.data;
    if (!D) { rd.querySelector('.rbody').innerHTML = '<div class="p2empty">لا تتوفر بيانات هذا الكتاب.</div>'; return; }
    const marks = p2store.get('marks', {});
    const bm = marks[D.id] || [];
    const read = p2store.get('read', {});
    rd.className = 'r-' + RSTATE.theme + ' open';
    const norm = s => (typeof normalizeAr === 'function' ? normalizeAr(s) : s);
    const q = RSTATE.q.trim();
    let list = D.entries;
    if (RSTATE.only !== '') list = list.filter(e => String(e.ci) === RSTATE.only);
    if (q) list = list.filter(e => norm(e.text).includes(norm(q)) || norm(D.chaps[e.ci] || '').includes(norm(q)));
    const shown = list.slice(0, 40);
    rd.innerHTML = `
      <div class="rhead">
        <button class="p2back" id="rdClose">✕ إغلاق</button>
        <b>${esc(D.label)}</b>
        <div style="flex:1"></div>
        <button class="p2back" id="rdFontM">A−</button>
        <button class="p2back" id="rdFontP">A+</button>
        <button class="p2back" id="rdTheme">🌙</button>
        <button class="p2back" id="rdToc">☰ الفهرس</button>
      </div>
      <div class="rbody">
        <div class="p2card">
          <div class="p2row"><span class="p2chip">${esc(BCATS[D.cat] || D.cat)}</span><span class="p2chip g">${D.entries.length} مدخلًا</span>${bm.length ? `<span class="p2chip r">${bm.length} علامة</span>` : ''}</div>
          <h2 style="margin:8px 0 3px;color:var(--p2e2)">${esc(D.label)}</h2>
          <div class="mini" style="color:var(--p2ink2)">المؤلف: ${esc(D.author)}</div>
          <div class="p2row" style="margin-top:9px">
            <input class="p2input" id="rdQ" placeholder="ابحث داخل الكتاب…" value="${esc(q)}" style="flex:2;min-width:170px">
            <select class="p2input" id="rdOnly" style="flex:1;min-width:130px">
              <option value="">كل الأبواب</option>
              ${D.chaps.map((c, i) => `<option value="${i}" ${RSTATE.only === String(i) ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </div>
          ${read[D.id] ? `<div class="mini" style="margin-top:8px">متابعة القراءة: المدخل ${toArN(read[D.id].n)} · ${new Date(read[D.id].at).toLocaleDateString('ar-EG')}</div>` : ''}
          <div class="mini" style="color:var(--p2ink2);border-top:1px dashed var(--p2bd);margin-top:9px;padding-top:8px">
            الحقوق: النص كما رُفع إلى المنصة بصيغته الأصلية. النسخ يشمل المرجع الدقيق.
          </div>
        </div>
        <div id="rdList">
        ${shown.map(e => {
      const k = D.id + ':' + e.n;
      const m = bm.find(x => x.n === e.n);
      return `<div class="p2entry ${m && m.hl ? 'hl' : ''}" data-n="${e.n}">
            <div class="p2row" style="justify-content:space-between">
              <b style="font-size:12px">${esc(D.chaps[e.ci] || '')} · رقم ${toArN(e.n)}</b>
              <span class="p2row">
                <button class="p2btn sm ghost" data-bm="${e.n}">${m ? '🔖' : '🏷'}</button>
                <button class="p2btn sm ghost" data-hl="${e.n}">${m && m.hl ? 'إلغاء التظليل' : 'تظليل'}</button>
                <button class="p2btn sm ghost" data-copy="${e.n}">نسخ بالمرجع</button>
              </span>
            </div>
            <div style="white-space:pre-line;font-size:${RSTATE.font}px;line-height:2.15;margin-top:7px">${esc(e.text.slice(0, 1200))}</div>
            ${e.extra && e.extra !== e.text ? `<div class="mini" style="color:var(--p2ink2);margin-top:6px">${esc(String(e.extra).slice(0, 200))}</div>` : ''}
            <div class="src">المصدر: ${esc(e.src)}${e.grade ? ' · ' + esc(e.grade) : ''}</div>
          </div>`;
    }).join('')}
        </div>
        ${list.length > 40 ? `<div class="p2empty">يُعرض 40 من ${list.length} — استخدم البحث أو الفهرس للوصول الأسرع.</div>` : ''}
      </div>`;
    const close = () => { rd.classList.remove('open'); rd.remove(); };
    $p('#rdClose').onclick = close;
    $p('#rdFontM').onclick = () => { RSTATE.font = Math.max(12, RSTATE.font - 1); p2store.set('rfont', RSTATE.font); drawReader(); };
    $p('#rdFontP').onclick = () => { RSTATE.font = Math.min(28, RSTATE.font + 1); p2store.set('rfont', RSTATE.font); drawReader(); };
    $p('#rdTheme').onclick = () => {
      RSTATE.theme = { ivory: 'sepia', sepia: 'night', night: 'ivory' }[RSTATE.theme];
      p2store.set('rtheme', RSTATE.theme); drawReader();
    };
    $p('#rdToc').onclick = () => { const s = $p('#rdOnly'); if (s) { s.size = Math.min(12, D.chaps.length); s.focus(); } };
    let qt;
    $p('#rdQ').oninput = e => { clearTimeout(qt); qt = setTimeout(() => { RSTATE.q = e.target.value; drawReader(); }, 250); };
    $p('#rdOnly').onchange = e => { RSTATE.only = e.target.value; drawReader(); };
    rd.querySelectorAll('[data-bm]').forEach(el => el.onclick = () => {
      const all = p2store.get('marks', {});
      const arr = all[D.id] || [];
      const i = arr.findIndex(x => x.n === +el.dataset.bm);
      if (i >= 0) arr.splice(i, 1); else arr.push({ n: +el.dataset.bm, at: Date.now(), hl: false });
      all[D.id] = arr; p2store.set('marks', all); toast('تم تحديث العلامات ✓'); drawReader();
    });
    rd.querySelectorAll('[data-hl]').forEach(el => el.onclick = () => {
      const all = p2store.get('marks', {});
      const arr = all[D.id] || [];
      let m = arr.find(x => x.n === +el.dataset.hl);
      if (!m) { m = { n: +el.dataset.hl, at: Date.now(), hl: true }; arr.push(m); } else m.hl = !m.hl;
      all[D.id] = arr; p2store.set('marks', all); drawReader();
    });
    rd.querySelectorAll('[data-copy]').forEach(el => el.onclick = () => {
      const e2 = D.entries.find(x => x.n === +el.dataset.copy);
      const ref = `«${e2.text.slice(0, 60)}…» — ${D.label}، ${D.chaps[e2.ci] || ''}، رقم ${e2.n} — منصة موسوعة المصحف`;
      const done = () => toast('نُسخ النص مع المرجع ✓');
      if (navigator.clipboard) navigator.clipboard.writeText(ref).then(done, done);
      else done();
    });
    /* حفظ موضع القراءة */
    const first = shown[0];
    if (first) { read[D.id] = { n: first.n, at: Date.now() }; p2store.set('read', read); }
    if (rd.dataset.scroll) rd.scrollTop = +rd.dataset.scroll;
    rd.onscroll = () => { rd.dataset.scroll = rd.scrollTop; };
  }

  /* ================= حسابي ================= */
  P.RENDERERS.profile = async function (body) {
    const prof = p2store.get('profile', { name: '' });
    const enroll = p2store.get('enroll', {});
    const hz = p2store.get('hifz', { marks: {} });
    const qh = p2store.get('quizHist', []);
    const favs = p2store.get('favs', {});
    const marks = p2store.get('marks', {});
    const hist = p2store.get('hist', { lessons: [] });
    const notif = p2store.get('notif', { on: false, dailyQuran: true, hifz: true, azkar: true, courses: false, time: '20:00' });
    const doneLessons = Object.values(enroll).reduce((a, e) => a + (e.done ? e.done.length : 0), 0);
    const memoN = Object.values(hz.marks || {}).filter(v => v === 'memo').length;
    body.innerHTML = `
      <div class="p2card">
        <b style="font-size:15px">👤 حسابي والملف الشخصي</b>
        <div class="mini" style="color:var(--p2ink2);margin-top:6px;line-height:2">
          ملفك الشخصي محفوظ محليًا على هذا الجهاز فقط — لا يُرسل إلى أي خادم ولا يحتاج تسجيل دخول.
          المزامنة بين الأجهزة تحتاج خادم حسابات (مذكورة في التقرير كمهمة متبقية) — يمكنك تصدير/استيراد بياناتك يدويًا الآن.
        </div>
        <label class="p2label">اسمك (يظهر في الشهادات)</label>
        <input class="p2input" id="p2nameInput" value="${esc(prof.name || '')}" placeholder="اكتب اسمك…">
      </div>
      <div class="p2grid" style="margin-top:14px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">
        <div class="p2stat"><b>${toArN(Object.keys(enroll).length)}</b><span>دورة مسجَّل بها</span></div>
        <div class="p2stat"><b>${toArN(doneLessons)}</b><span>درس مُنجَز</span></div>
        <div class="p2stat"><b>${toArN(memoN)}</b><span>آية محفوظة</span></div>
        <div class="p2stat"><b>${toArN(qh.length)}</b><span>اختبار</span></div>
        <div class="p2stat"><b>${toArN(Object.keys(favs).length)}</b><span>مفضلة</span></div>
        <div class="p2stat"><b>${toArN(hist.lessons.length)}</b><span>استماع مسجَّل</span></div>
      </div>
      <div class="p2secT">🔔 التنبيهات والتذكيرات</div>
      <div class="p2card" id="p2notifArea">
        <div class="mini" style="color:var(--p2ink2);line-height:2">التنبيهات اختيارية تمامًا — لا تُرسل أي تنبيهات دون إذنك الصريح.</div>
        <div class="p2row" style="margin-top:10px">
          <label class="p2lesson" style="flex:1"><input type="checkbox" id="nOn" ${notif.on ? 'checked' : ''} style="width:18px;height:18px"><div class="n">تفعيل التذكيرات (أثناء فتح المنصة)</div></label>
          <input class="p2input" id="nTime" type="time" value="${esc(notif.time || '20:00')}" style="max-width:130px">
          <button class="p2btn gold" id="nPerm">منح إذن الإشعارات</button>
        </div>
        <div class="p2row" style="margin-top:8px">
          <label class="p2lesson" style="flex:1"><input type="checkbox" id="nQuran" ${notif.dailyQuran ? 'checked' : ''} style="width:18px;height:18px"><div class="n">ورد القرآن اليومي</div></label>
          <label class="p2lesson" style="flex:1"><input type="checkbox" id="nHifz" ${notif.hifz ? 'checked' : ''} style="width:18px;height:18px"><div class="n">الحفظ والمراجعة</div></label>
          <label class="p2lesson" style="flex:1"><input type="checkbox" id="nAzkar" ${notif.azkar ? 'checked' : ''} style="width:18px;height:18px"><div class="n">الأذكار</div></label>
          ${P.FEATURES.courses ? '<label class="p2lesson" style="flex:1"><input type="checkbox" id="nCourses" ' + (notif.courses ? 'checked' : '') + ' style="width:18px;height:18px"><div class="n">متابعة الدورات</div></label>' : ''}
        </div>
        <div class="mini" style="color:var(--p2ink2);margin-top:8px">تذكير داخل التطبيق يعمل أثناء فتح المنصة؛ التنبيهات في الخلفية تحتاج خدمة خادمة (مذكورة كمهمة متبقية).</div>
      </div>
      <div class="p2secT">💾 بياناتي</div>
      <div class="p2card">
        <div class="p2row">
          <button class="p2btn gold" id="p2exportBtn">⬇ تصدير بياناتي (JSON)</button>
          <label class="p2btn ghost" style="cursor:pointer">⬆ استيراد بيانات<input type="file" id="p2importBtn" accept="application/json" style="display:none"></label>
          <button class="p2btn ghost" id="p2adminOpen">🛠 لوحة الإدارة المحلية</button>
        </div>
        <div class="mini" style="color:var(--p2ink2);margin-top:9px;line-height:1.9">
          التصدير يشمل: التسجيلات والإنجاز والتقدّم والعلامات والاختبارات والإعدادات. البيانات معزولة على جهازك.
        </div>
      </div>
      <div class="p2secT">🔐 الخصوصية</div>
      <div class="p2card mini" style="line-height:2.1;color:var(--p2ink2)">
        • لا حسابات خادمة ولا كلمات مرور تُخزَّن — النظام المحلي حاليًا.<br>
        • لا مفاتيح API في الواجهة؛ كل الاتصالات العامة ومعلنة.<br>
        • بياناتك ملكك: صدّرها أو احذفها في أي وقت.
      </div>`;

    $p('#p2nameInput').oninput = e => { const p2 = p2store.get('profile', {}); p2.name = e.target.value; p2store.set('profile', p2); };
    const saveNotif = () => p2store.set('notif', {
      on: $p('#nOn').checked, dailyQuran: $p('#nQuran').checked, hifz: $p('#nHifz').checked,
      azkar: $p('#nAzkar').checked, courses: $p('#nCourses') ? $p('#nCourses').checked : false, time: $p('#nTime').value
    });
    ['#nOn', '#nQuran', '#nHifz', '#nAzkar', '#nCourses', '#nTime'].forEach(s => { const el = $p(s); if (el) el.onchange = saveNotif; });
    $p('#nPerm').onclick = async () => {
      if (!('Notification' in window)) return toast('المتصفح لا يدعم الإشعارات');
      const r = await Notification.requestPermission();
      toast(r === 'granted' ? 'تم منح الإذن ✓' : 'لم يُمنح الإذن — التذكيرات داخل التطبيق تعمل بالفعل');
    };
    $p('#p2exportBtn').onclick = () => {
      const data = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k.startsWith('p2.') || ['lpos', 'lapos', 'lwird', 'lbooks', 'ltaf', 'lvol', 'lbm'].includes(k)) data[k] = localStorage.getItem(k);
      }
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'quran-encyclopedia-data-' + P.today() + '.json';
      a.click();
      toast('تم تصدير بياناتك ✓');
    };
    $p('#p2importBtn').onchange = e => {
      const f = e.target.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const data = JSON.parse(rd.result);
          Object.entries(data).forEach(([k, v]) => localStorage.setItem(k, v));
          toast('تم استيراد البيانات ✓'); P.open('profile');
        } catch (err) { toast('ملف غير صالح'); }
      };
      rd.readAsText(f);
    };
    $p('#p2adminOpen').onclick = () => P.open('admin');
  };

  /* ================= لوحة الإدارة المحلية ================= */
  const STATUSES = ['draft', 'review', 'approved', 'published', 'archived'];
  const STATUS_AR = { draft: 'مسودة', review: 'قيد المراجعة', approved: 'مُعتمد', published: 'منشور', archived: 'مؤرشف' };

  P.RENDERERS.admin = async function (body) {
    const adm = p2store.get('admin', { pin: '', announcements: [], coursesExtra: [], quizExtra: [], users: [] });
    const draw = (unlocked) => {
      if (!unlocked) {
        body.innerHTML = `
          <button class="p2btn ghost sm" id="p2aBack">⬅ حسابي</button>
          <div class="p2card" style="margin-top:12px">
            <h2 style="color:var(--p2e2);font-size:16px">🛠 لوحة الإدارة المحلية</h2>
            <div class="mini" style="color:var(--p2ink2);line-height:2;margin:8px 0">
              هذه لوحة إدارة «محلية على هذا الجهاز» لإدارة محتوى العرض (إعلانات، دورات إضافية، أسئلة).
              ليست نظام إدارة خادمًا — الإدارة الحقيقية متعددة المستخدمين تحتاج بيئة خادمة (مذكورة في التقرير).
              ${adm.pin ? 'أدخل رمز القفل للمتابعة.' : 'يمكنك تعيين رمز قفل واجهة (اختياري).'}
            </div>
            ${adm.pin ? `<input class="p2input" id="p2aPin" type="password" placeholder="رمز القفل" style="max-width:220px">` : ''}
            <div class="p2row" style="margin-top:10px">
              <button class="p2btn gold" id="p2aEnter">${adm.pin ? 'دخول' : 'الدخول بدون قفل'}</button>
              ${adm.pin ? '' : '<button class="p2btn ghost" id="p2aSetPin">تعيين رمز قفل</button>'}
            </div>
          </div>`;
        $p('#p2aBack').onclick = () => P.open('profile');
        $p('#p2aEnter').onclick = () => {
          if (adm.pin) {
            const v = $p('#p2aPin').value;
            if (v !== adm.pin) return toast('رمز غير صحيح');
          }
          draw(true);
        };
        if ($p('#p2aSetPin')) $p('#p2aSetPin').onclick = () => {
          const v = prompt('عيّن رمز قفل الواجهة:');
          if (v) { adm.pin = v; p2store.set('admin', adm); toast('تم حفظ رمز القفل (محليًا)'); draw(true); }
        };
        return;
      }
      /* المحتوى */
      const stats = p2store.get('stats', { opens: 0 });
      body.innerHTML = `
        <button class="p2btn ghost sm" id="p2aBack">⬅ حسابي</button>
        <div class="p2card" style="margin-top:12px">
          <b>📊 نظرة عامة</b>
          <div class="p2row" style="margin-top:10px">
            <div class="p2stat"><b>${toArN(stats.opens)}</b><span>فتح للمنصة</span></div>
            <div class="p2stat"><b>${toArN(adm.announcements.length)}</b><span>إعلان</span></div>
            <div class="p2stat"><b>${toArN(adm.coursesExtra.length)}</b><span>دورة إضافية</span></div>
            <div class="p2stat"><b>${toArN(adm.quizExtra.length)}</b><span>سؤال مخصص</span></div>
          </div>
        </div>
        <div class="p2secT">📣 الإعلانات (تظهر في الرئيسية)</div>
        <div class="p2card">
          <div class="p2row">
            <input class="p2input" id="annText" placeholder="نص الإعلان…" style="flex:2;min-width:180px">
            <select class="p2input" id="annStatus" style="flex:1;min-width:120px">${STATUSES.map(s => `<option value="${s}">${STATUS_AR[s]}</option>`).join('')}</select>
            <button class="p2btn gold" id="annAdd">إضافة</button>
          </div>
          <div id="annList" style="margin-top:10px"></div>
        </div>
        <div class="p2secT">🎓 دورات إضافية (بيانات وصفية فقط)</div>
        <div class="p2card">
          <div class="p2row">
            <input class="p2input" id="crsTitle" placeholder="عنوان الدورة" style="flex:1;min-width:150px">
            <input class="p2input" id="crsTeacher" placeholder="المعلّم" style="flex:1;min-width:120px">
            <select class="p2input" id="crsStatus" style="flex:1;min-width:110px">${STATUSES.map(s => `<option value="${s}">${STATUS_AR[s]}</option>`).join('')}</select>
            <button class="p2btn gold" id="crsAdd">إضافة</button>
          </div>
          <div class="mini" style="color:var(--p2ink2);margin-top:7px">الدورات المضافة تظهر في قائمة الدورات بحالتها — لا محتوى دروس يُنشأ هنا.</div>
          <div id="crsList" style="margin-top:10px"></div>
        </div>
        <div class="p2secT">❓ أسئلة اختبار مخصصة</div>
        <div class="p2card">
          <input class="p2input" id="qzQ" placeholder="نص السؤال" style="margin:5px 0">
          <input class="p2input" id="qzO1" placeholder="الخيار 1 (الصحيح)" style="margin:5px 0">
          <input class="p2input" id="qzO2" placeholder="الخيار 2" style="margin:5px 0">
          <input class="p2input" id="qzO3" placeholder="الخيار 3" style="margin:5px 0">
          <input class="p2input" id="qzSrc" placeholder="المصدر (إجباري!)" style="margin:5px 0">
          <select class="p2input" id="qzCat" style="margin:5px 0">${Object.entries({ quran: 'القرآن', hadith: 'الحديث', tafsir: 'التفسير', seerah: 'السيرة', aqidah: 'العقيدة' }).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
          <select class="p2input" id="qzStatus" style="margin:5px 0">${STATUSES.map(s => `<option value="${s}">${STATUS_AR[s]}</option>`).join('')}</select>
          <button class="p2btn gold" id="qzAdd">إضافة السؤال</button>
          <div class="mini" style="color:var(--p2ink2);margin-top:7px">كل سؤال يتطلب مصدرًا — الأسئلة بلا مصدر تُرفض. تُنشر فقط الحالة «منشور/مُعتمد».</div>
          <div id="qzList" style="margin-top:10px"></div>
        </div>
        <div class="p2secT">👥 الأدوار (محلية)</div>
        <div class="p2card">
          <div class="p2row">
            <input class="p2input" id="usrName" placeholder="اسم المستخدم" style="flex:1;min-width:150px">
            <select class="p2input" id="usrRole" style="flex:1;min-width:120px"><option>قارئ</option><option>محرر</option><option>مدير</option></select>
            <button class="p2btn gold" id="usrAdd">إضافة</button>
          </div>
          <div id="usrList" style="margin-top:10px"></div>
        </div>
        <div class="p2secT">⬇ تصدير محتوى الإدارة</div>
        <div class="p2card"><button class="p2btn ghost" id="admExport">تصدير JSON</button></div>`;

      $p('#p2aBack').onclick = () => P.open('profile');
      const redrawLists = () => {
        $p('#annList').innerHTML = adm.announcements.map((a, i) => `
          <div class="p2row" style="border-bottom:1px dashed var(--p2bd);padding:7px 0">
            <span style="flex:1;font-size:12.5px">${esc(a.text)}</span>
            <span class="p2chip">${STATUS_AR[a.status]}</span>
            <button class="p2btn sm danger" data-annx="${i}">حذف</button>
          </div>`).join('') || '<div class="mini">لا إعلانات.</div>';
        $p('#crsList').innerHTML = adm.coursesExtra.map((c, i) => `
          <div class="p2row" style="border-bottom:1px dashed var(--p2bd);padding:7px 0">
            <span style="flex:1;font-size:12.5px">${esc(c.title)} — ${esc(c.teacher || '—')}</span>
            <span class="p2chip">${STATUS_AR[c.status]}</span>
            <button class="p2btn sm ghost" data-crsc="${i}">تبديل الحالة</button>
            <button class="p2btn sm danger" data-crsx="${i}">حذف</button>
          </div>`).join('') || '<div class="mini">لا دورات إضافية.</div>';
        $p('#qzList').innerHTML = adm.quizExtra.map((q, i) => `
          <div class="p2row" style="border-bottom:1px dashed var(--p2bd);padding:7px 0">
            <span style="flex:1;font-size:12.5px">${esc(q.q)}</span>
            <span class="p2chip ${q.status === 'published' ? 'g' : ''}">${STATUS_AR[q.status]}</span>
            <button class="p2btn sm ghost" data-qzc="${i}">تبديل الحالة</button>
            <button class="p2btn sm danger" data-qzx="${i}">حذف</button>
          </div>`).join('') || '<div class="mini">لا أسئلة مخصصة.</div>';
        $p('#usrList').innerHTML = adm.users.map((u, i) => `
          <div class="p2row" style="border-bottom:1px dashed var(--p2bd);padding:7px 0">
            <span style="flex:1;font-size:12.5px">${esc(u.name)}</span><span class="p2chip">${esc(u.role)}</span>
            <button class="p2btn sm danger" data-usx="${i}">حذف</button>
          </div>`).join('') || '<div class="mini">لا مستخدمين.</div>';
        $p('#annList').querySelectorAll('[data-annx]').forEach(el => el.onclick = () => { adm.announcements.splice(+el.dataset.annx, 1); p2store.set('admin', adm); redrawLists(); });
        $p('#crsList').querySelectorAll('[data-crsx]').forEach(el => el.onclick = () => { adm.coursesExtra.splice(+el.dataset.crsx, 1); p2store.set('admin', adm); redrawLists(); });
        $p('#crsList').querySelectorAll('[data-crsc]').forEach(el => el.onclick = () => { const c = adm.coursesExtra[+el.dataset.crsc]; c.status = STATUSES[(STATUSES.indexOf(c.status) + 1) % STATUSES.length]; p2store.set('admin', adm); redrawLists(); });
        $p('#qzList').querySelectorAll('[data-qzx]').forEach(el => el.onclick = () => { adm.quizExtra.splice(+el.dataset.qzx, 1); p2store.set('admin', adm); redrawLists(); });
        $p('#qzList').querySelectorAll('[data-qzc]').forEach(el => el.onclick = () => { const q = adm.quizExtra[+el.dataset.qzc]; q.status = STATUSES[(STATUSES.indexOf(q.status) + 1) % STATUSES.length]; p2store.set('admin', adm); redrawLists(); });
        $p('#usrList').querySelectorAll('[data-usx]').forEach(el => el.onclick = () => { adm.users.splice(+el.dataset.usx, 1); p2store.set('admin', adm); redrawLists(); });
      };
      redrawLists();
      $p('#annAdd').onclick = () => {
        const text = $p('#annText').value.trim();
        if (!text) return toast('اكتب نص الإعلان');
        adm.announcements.push({ text, status: $p('#annStatus').value, at: Date.now() });
        p2store.set('admin', adm); $p('#annText').value = ''; redrawLists(); toast('أُضيف الإعلان ✓');
      };
      $p('#crsAdd').onclick = () => {
        const title = $p('#crsTitle').value.trim();
        if (!title) return toast('اكتب عنوان الدورة');
        adm.coursesExtra.push({ title, teacher: $p('#crsTeacher').value.trim(), status: $p('#crsStatus').value, at: Date.now() });
        p2store.set('admin', adm); $p('#crsTitle').value = ''; $p('#crsTeacher').value = ''; redrawLists(); toast('أُضيفت ✓');
      };
      $p('#qzAdd').onclick = () => {
        const q = $p('#qzQ').value.trim(), o1 = $p('#qzO1').value.trim(), o2 = $p('#qzO2').value.trim(), o3 = $p('#qzO3').value.trim(), src = $p('#qzSrc').value.trim();
        if (!q || !o1 || !o2 || !o3) return toast('أكمل نص السؤال والخيارات الثلاثة');
        if (!src) return toast('المصدر إجباري — لا أسئلة بلا مصدر');
        adm.quizExtra.push({
          id: 'cz' + Date.now(), q, type: 'mcq', opts: [o1, o2, o3].sort(() => Math.random() - .5), a: 0,
          cat: $p('#qzCat').value, level: 'متوسط', src, explain: '', status: $p('#qzStatus').value,
          review: 'مُراجَعة تحريرية: سؤال مُضاف محليًا — بانتظار مراجعة علمية'
        });
        p2store.set('admin', adm); ['qzQ', 'qzO1', 'qzO2', 'qzO3', 'qzSrc'].forEach(s => $p('#' + s).value = ''); redrawLists(); toast('أُضيف ✓');
      };
      $p('#usrAdd').onclick = () => {
        const name = $p('#usrName').value.trim();
        if (!name) return toast('اكتب اسم المستخدم');
        adm.users.push({ name, role: $p('#usrRole').value, at: Date.now() });
        p2store.set('admin', adm); $p('#usrName').value = ''; redrawLists();
      };
      $p('#admExport').onclick = () => {
        const blob = new Blob([JSON.stringify(adm, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'p2-admin-content-' + P.today() + '.json';
        a.click();
      };
    };
    draw(false);
  };

  /* ================= الإعلانات في الرئيسية + التنبيهات الدورية ================= */
  function homeBanner() {
    const adm = p2store.get('admin', { announcements: [] });
    const live = adm.announcements.filter(a => a.status === 'published');
    const hero = $p('.homeHero');
    if (!hero || !live.length || $p('#p2banner')) return;
    const b = document.createElement('div');
    b.id = 'p2banner';
    b.className = 'p2banner';
    b.textContent = '📣 ' + live.map(a => a.text).join(' · ');
    hero.insertAdjacentElement('afterend', b);
  }

  function notifLoop() {
    setInterval(() => {
      const n = p2store.get('notif', { on: false });
      if (!n.on) return;
      const now = new Date();
      const hhmm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      const fired = p2store.get('notifFired', '');
      if (hhmm === (n.time || '20:00') && fired !== P.today()) {
        p2store.set('notifFired', P.today());
        const parts = [];
        if (n.dailyQuran) parts.push('ورد القرآن');
        if (n.hifz) parts.push('المراجعة');
        if (n.azkar) parts.push('الأذكار');
        if (n.courses) parts.push('الدورات');
        const msg = 'تذكيرك اليومي: ' + (parts.join(' · ') || 'زور المنصة');
        if (('Notification' in window) && Notification.permission === 'granted') {
          try { new Notification('موسوسة المصحف', { body: msg }); } catch (e) { P.toast(msg); }
        } else P.toast(msg);
      }
    }, 60000);
  }

  /* ================= القراء: ربط القارئ بالمكتبة ================= */
  function readerButtons() {
    /* أزرار "قارئ محسّن" داخل صفوف المكتبة القائمة */
    const mo = new MutationObserver(() => {
      const libBody = $p('#libBody');
      if (!libBody || libBody.dataset.p2rd) return;
      libBody.dataset.p2rd = '1';
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  /* ================= تصفية الدورات الإضافية من الإدارة ================= */
  function extraCoursesHook() {
    const adm = p2store.get('admin', { coursesExtra: [] });
    const live = adm.coursesExtra.filter(c => c.status === 'published' || c.status === 'approved');
    if (!live.length) return;
    const orig = P.RENDERERS.courses;
    P.RENDERERS.courses = async function (body) {
      await orig(body);
      const grid = $p('#p2cGrid');
      if (!grid) return;
      grid.insertAdjacentHTML('afterbegin', live.map(c => `
        <div class="p2card" style="border-style:dashed">
          <div class="p2row"><span class="p2chip r">دورة مُدارة محليًا</span><span class="p2chip">${STATUS_AR[c.status]}</span></div>
          <h3 style="margin:9px 0 5px;font-size:15px;color:var(--p2e2)">${esc(c.title)}</h3>
          <div class="mini" style="color:var(--p2ink2)">المعلّم: ${esc(c.teacher || '—')}</div>
          <div class="mini" style="color:var(--p2ink2);margin-top:6px">دورة مُضافة من لوحة الإدارة المحلية — لا دروس مرفقة بعد.</div>
        </div>`).join(''));
    };
  }

  /* ================= الإقلاع ================= */
  /* قفل الوضع العمودي على الهواتف فقط (اللوحي وسطح المكتب يبقى أفقيًا مقبولًا) */
  function rotateGuard() {
    if (document.getElementById('p2rotate')) return;
    const d = document.createElement('div');
    d.id = 'p2rotate';
    d.setAttribute('role', 'alert');
    d.innerHTML = `<div><div style="font-size:46px">📱</div><b style="font-size:17px">يرجى استخدام الوضع العمودي</b>
      <div class="mini" style="margin-top:8px;opacity:.85">المصحف على الهاتف يعمل بالوضع العمودي فقط — لراحة القراءة ودقة تخطيط المصحف.</div></div>`;
    document.body.appendChild(d);
  }

  /* أسهم تصفّح الآيات داخل لوح التفسير */
  function ayaNavInit() {
    const prev = document.getElementById('ayaPrev'), next = document.getElementById('ayaNext');
    if (!prev || !next || prev.dataset.wired) return;
    prev.dataset.wired = '1';
    const sync = () => {
      try {
        if (typeof ayaCur === 'undefined' || !ayaCur) return;
        const s = ayaCur.s, a = ayaCur.a;
        prev.disabled = (s === 1 && a === 1);
        next.disabled = (s === 114 && a === SURAS[113][2]);
      } catch (e) { }
    };
    const move = dir => {
      try {
        if (typeof ayaCur === 'undefined' || !ayaCur) return;
        let s = ayaCur.s, a = ayaCur.a;
        if (dir < 0) {
          if (a > 1) a--;
          else if (s > 1) { s--; a = SURAS[s - 1][2]; }
          else return;
        } else {
          if (a < SURAS[s - 1][2]) a++;
          else if (s < 114) { s++; a = 1; }
          else return;
        }
        openAyaSheet(s, a);
        setTimeout(sync, 120);
      } catch (e) { }
    };
    prev.onclick = () => move(-1);
    next.onclick = () => move(1);
    sync();
    /* مزامنة حالة الأزرار عند كل فتح للوح (حتى من نقر الآية) */
    try {
      const _oas = window.openAyaSheet;
      if (_oas && !_oas._p2wrapped) {
        const wrap = function (s, a) { const r = _oas(s, a); setTimeout(sync, 120); return r; };
        wrap._p2wrapped = true;
        window.openAyaSheet = wrap;
      }
    } catch (e) { }
  }

  function boot() {
    try {
      P.injectNav();
      rotateGuard();
      ayaNavInit();
      homeBanner();
      extraCoursesHook();
      notifLoop();
      const st = p2store.get('stats', { opens: 0 });
      st.opens = (st.opens || 0) + 1;
      p2store.set('stats', st);
      /* إضافة "القارئ المحسّن" إلى المكتبة: زر في صفوف الكتب */
      document.addEventListener('click', e => {
        const row = e.target.closest && e.target.closest('.bookrow[data-book]');
        if (row && e.target.classList && e.target.classList.contains('p2rd')) {
          const id = row.dataset.book;
          if (id && id !== 'audio') p2openReader(id);
        }
      }, true);
    } catch (e) { }
  }

  /* تعزيز المكتبة القائمة بزر القارئ عند فتحها */
  const _openBook = typeof openBook === 'function' ? openBook : null;
  if (_openBook) {
    window.openBook = async function (id) {
      await _openBook(id);
      try {
        const lb = $p('#libBody');
        if (lb && id !== 'audio' && !$p('#p2rdOpen')) {
          lb.insertAdjacentHTML('afterbegin', `<div class="p2row" style="margin-bottom:10px"><button class="p2btn gold sm" id="p2rdOpen">📖 فتح في القارئ المحسّن (فهرس + بحث + علامات)</button></div>`);
          $p('#p2rdOpen').onclick = () => { $p('#library').classList.remove('open'); p2openReader(id); };
        }
      } catch (e) { }
    };
  }

  /* فتح القارئ من خارج المكتبة */
  P.openReader = p2openReader;
  P.bookIds = () => P2_BOOKS.map(b => b.id);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window.p2);
