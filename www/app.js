(() => {
'use strict';
const C = window.CFG || {}, P = (window.Capacitor && window.Capacitor.Plugins) || {}, VER = window.APP_VERSION || 0;
const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
const fmt = n => Number(n || 0).toLocaleString('en-US');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KEY = 'tasbeeh_v2';
const AK = 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ';
// [id, نص, الدورة الافتراضية, الفضل]
const DHIKR = [
  ['s', 'سبحان الله', 33, 'أحب الكلام إلى الله أربع: سبحان الله والحمد لله ولا إله إلا الله والله أكبر (مسلم)'],
  ['h', 'الحمد لله', 33, 'الحمد لله تملأ الميزان (مسلم)'],
  ['a', 'الله أكبر', 34, 'من أحب الكلام إلى الله (مسلم)'],
  ['l', 'لا إله إلا الله', 100, 'أفضل الذكر لا إله إلا الله (الترمذي)'],
  ['g', 'أستغفر الله', 100, 'كان النبي ﷺ يستغفر الله في اليوم أكثر من سبعين مرة (البخاري)'],
  ['p', 'اللهم صلّ على محمد', 100, 'من صلى علي صلاة صلى الله عليه بها عشرًا (مسلم)'],
  ['w', 'سبحان الله وبحمده', 100, 'من قالها مئة مرة حُطّت خطاياه وإن كانت مثل زبد البحر (متفق عليه)'],
  ['q', 'لا حول ولا قوة إلا بالله', 100, 'كنز من كنوز الجنة (متفق عليه)'],
  ['v', 'حسبنا الله ونعم الوكيل', 100, 'قالها إبراهيم عليه السلام حين أُلقي في النار (البخاري)']
];
const ADH = [['آية الكرسي: ' + AK, 1], ['بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم', 3], ['رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا', 3], ['حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم', 7], ['اللهم أنت ربي لا إله إلا أنت خلقتني وأنا عبدك وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت', 1], ['سبحان الله وبحمده', 100]];
const SETS = {
  m: ['أذكار الصباح', ADH], e: ['أذكار المساء', ADH],
  a: ['بعد الصلاة', [['أستغفر الله', 3], ['اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام', 1], ['سبحان الله', 33], ['الحمد لله', 33], ['الله أكبر', 34], ['لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير', 1]]],
  s: ['أذكار النوم', [['آية الكرسي: ' + AK, 1], ['اللهم باسمك أموت وأحيا', 1], ['اللهم قني عذابك يوم تبعث عبادك', 3], ['سبحان الله', 33], ['الحمد لله', 33], ['الله أكبر', 34]]]
};
const CARDS = [
  'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي', 'رَبِّ زِدْنِي عِلْمًا',
  'لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ', 'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ', 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي',
  'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا', 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ',
  'رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا', 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي', 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ', 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ'
];
const LEVELS = [[0, 'مبتدئ', '🌱'], [100, 'ذاكر', '🌿'], [1000, 'مداوم', '🌙'], [5000, 'سابق', '⭐'], [20000, 'قنديل', '🏮'], [50000, 'نور', '💎'], [100000, 'أسطورة', '👑']];
const TOT = [100, 150, 200, 300], DM = [['p', 50], ['g', 100], ['l', 100], ['w', 100], ['q', 100], ['h', 100], ['s', 99]], AZ = ['m', 'e', 'a', 's'];
const TGT = [-1, 33, 100, 0];

const defaults = { uid: null, refresh: null, reg: false, dauD: '', seen: {}, clk: {}, adHide: '', num: '', name: '', total: 0, counts: {}, day: '', today: 0, td: {}, md: [], az: {}, ap: {}, chest: '', dhikr: 's', tgt: -1, vib: true, nf: true, streak: 0, best: 0, lastDay: '', freeze: 0, cards: [], joined: Date.now(), gp: 0, qd: '', qo: false, qp: 0, qs: 0, ql: '' };
let S;
try { S = Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = Object.assign({}, defaults); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const dayKey = t => new Date((t || Date.now()) + 3 * 36e5).toISOString().slice(0, 10);
const roll = () => { const d = dayKey(); if (S.day !== d) { S.day = d; S.today = 0; S.td = {}; S.md = []; S.az = {}; S.ap = {}; } };
const lvl = t => { let i = 0; LEVELS.forEach((l, k) => { if (t >= l[0]) i = k; }); return i; };
const streakNow = () => { const y = dayKey(Date.now() - 864e5); return (S.lastDay === S.day || S.lastDay === y || (S.lastDay === dayKey(Date.now() - 1728e5) && S.freeze > 0)) ? S.streak : 0; };
const D = id => DHIKR.find(x => x[0] === id) || DHIKR[0];
const tgt = () => S.tgt < 0 ? D(S.dhikr)[2] : S.tgt;

let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }
function vib(strong) { if (!S.vib) return; try { if (P.Haptics) P.Haptics.impact({ style: strong ? 'HEAVY' : 'LIGHT' }); else if (navigator.vibrate) navigator.vibrate(strong ? 60 : 8); } catch (e) {} }
function modal(h) { $('#mBody').innerHTML = h + '<button class="btn gold wide" id="mOk">تمام</button>'; $('#modal').classList.remove('hidden'); $('#mOk').onclick = () => $('#modal').classList.add('hidden'); }

/* ---------- المهام اليومية ---------- */
function missions() {
  const n = Math.floor(Date.now() / 864e5), dm = DM[n % DM.length], az = AZ[n % AZ.length], t = TOT[n % TOT.length];
  return [
    { id: 't' + t, txt: 'سبّح ' + t + ' تسبيحة', n: t, p: S.today },
    { id: 'd' + dm[0], txt: 'قل «' + D(dm[0])[1] + '» ' + dm[1] + ' مرة', n: dm[1], p: S.td[dm[0]] || 0 },
    { id: 'z' + az, txt: 'أكمل ' + SETS[az][0], n: 1, p: S.az[az] === S.day ? 1 : 0, go: az }
  ];
}
function bump() {
  if (S.lastDay === S.day) return;
  const y = dayKey(Date.now() - 864e5), y2 = dayKey(Date.now() - 1728e5);
  if (S.lastDay === y) S.streak++;
  else if (S.lastDay === y2 && S.freeze > 0) { S.freeze--; S.streak++; toast('🧊 استخدمنا إجازة وحافظنا على سلسلتك'); }
  else S.streak = 1;
  S.best = Math.max(S.best, S.streak); S.lastDay = S.day;
  if (S.streak % 7 === 0) { S.freeze++; toast('🧊 كسبت إجازة سلسلة!'); } else toast('🔥 سلسلتك ' + S.streak + ' يوم');
}
function check() {
  const ms = missions(); let nw = 0;
  ms.forEach(m => { if (m.p >= m.n && S.md.indexOf(m.id) < 0) { S.md.push(m.id); nw++; } });
  if (nw) { vib(true); if (S.md.length < 3) toast('✅ أنجزت مهمة! باقي ' + (3 - S.md.length)); }
  if (S.md.length >= 2) bump();
  if (S.md.length >= 3 && S.chest !== S.day) {
    S.chest = S.day;
    const left = CARDS.map((c, i) => i).filter(i => S.cards.indexOf(i) < 0), pool = left.length ? left : CARDS.map((c, i) => i), k = pool[Math.floor(Math.random() * pool.length)];
    if (S.cards.indexOf(k) < 0) S.cards.push(k);
    setTimeout(() => modal('<h2>🎁 أنجزت كل مهام اليوم</h2><p class="mut">هديتك: دعاء جديد في مجموعتك (' + S.cards.length + '/' + CARDS.length + ')</p><div class="gift">' + esc(CARDS[k]) + '</div><p class="mut small">ارجع بكرة لمهام جديدة وهدية جديدة</p>'), 400);
  }
}

/* ---------- العرض ---------- */
const CIRC = 848.2;
function render() {
  roll();
  const id = S.dhikr, d = D(id), t = tgt(), c = S.counts[id] || 0;
  const rc = t ? (c && c % t === 0 ? t : c % t) : c;
  $('#dh').textContent = d[1]; $('#cnt').textContent = fmt(rc); $('#fadl').textContent = d[3];
  $('#ring').style.strokeDashoffset = CIRC * (1 - (t ? rc / t : (c % 100) / 100));
  $('#stats').textContent = 'اليوم ' + fmt(S.today) + ' · المجموع ' + fmt(S.total) + (t ? ' · دورات ' + Math.floor(c / t) : '');
  $('#tgtBtn').textContent = '🎯 ' + (t || '∞') + (S.tgt < 0 ? ' (تلقائي)' : '');
  $('#vibBtn').textContent = S.vib ? '📳 اهتزاز' : '🔇 صامت';
  $('#chStreak').textContent = '🔥 ' + streakNow(); $('#chFreeze').textContent = '🧊 ' + S.freeze;
  const L = LEVELS[lvl(S.total)]; $('#chLevel').textContent = L[2] + ' ' + L[1];
  const ms = missions();
  $('#miss').innerHTML = '<div class="mh"><b>مهام اليوم</b><span class="mut small">' + Math.min(3, S.md.length) + '/3 · الهدية بعد الثلاث</span></div>' + ms.map(m => {
    const done = S.md.indexOf(m.id) >= 0, pc = Math.min(100, Math.round(m.p / m.n * 100));
    return '<div class="ms ' + (done ? 'ok' : '') + '" ' + (m.go ? 'data-go="' + m.go + '"' : '') + '><i>' + (done ? '✅' : '⭕') + '</i><div><div>' + esc(m.txt) + '</div><div class="bar"><i style="width:' + pc + '%"></i></div></div></div>';
  }).join('');
}
function renderDhikrs() {
  $('#dhikrs').innerHTML = DHIKR.map(d => '<button data-id="' + d[0] + '" class="' + (d[0] === S.dhikr ? 'on' : '') + '">' + d[1] + '</button>').join('');
}
let azSet = 'm';
function renderAz() {
  $('#azSeg').innerHTML = Object.keys(SETS).map(k => '<button data-k="' + k + '" class="' + (k === azSet ? 'on' : '') + '">' + SETS[k][0] + (S.az[k] === S.day ? ' ✅' : '') + '</button>').join('');
  $('#azList').innerHTML = SETS[azSet][1].map((it, i) => {
    const r = (S.ap[azSet] || [])[i]; const rem = r === undefined ? it[1] : r;
    return '<div class="azc ' + (rem === 0 ? 'fin' : '') + '" data-i="' + i + '"><div class="azt">' + esc(it[0]) + '</div><div class="azn">' + (rem === 0 ? '✔' : '×' + rem) + '</div></div>';
  }).join('');
}
function renderMe() {
  $('#nameIn').value = S.name;
  const days = Math.max(1, Math.ceil((Date.now() - S.joined) / 864e5));
  $('#statsCard').innerHTML = '<div class="stats2"><div><b>' + fmt(S.total) + '</b><span class="mut small">المجموع</span></div><div><b>' + streakNow() + '</b><span class="mut small">السلسلة</span></div><div><b>' + S.best + '</b><span class="mut small">أفضل سلسلة</span></div><div><b>' + days + '</b><span class="mut small">يوم معنا</span></div></div>';
  $('#coll').innerHTML = CARDS.map((c, i) => S.cards.indexOf(i) >= 0 ? '<div class="cd on" data-c="' + i + '">📜</div>' : '<div class="cd">🔒</div>').join('');
  const cur = lvl(S.total);
  $('#badges').innerHTML = LEVELS.map((l, i) => '<div class="badge ' + (i <= cur ? 'on' : '') + '">' + l[2] + ' ' + l[1] + '<div class="mut small">' + fmt(l[0]) + '</div></div>').join('');
  $('#nfBtn').textContent = S.nf ? '🔔 التنبيهات: شغّالة' : '🔕 التنبيهات: مطفية';
  $('#verTxt').textContent = 'النسخة ' + VER;
}

/* ---------- التسبيح ---------- */
function tap() {
  roll();
  const id = S.dhikr, t = tgt(), pl = lvl(S.total);
  S.total++; S.today++; S.td[id] = (S.td[id] || 0) + 1; S.gp = (S.gp || 0) + 1; gSoon();
  const c = S.counts[id] = (S.counts[id] || 0) + 1, endR = t && c % t === 0;
  vib(endR);
  if (lvl(S.total) > pl) { const L = LEVELS[lvl(S.total)]; toast('⬆️ مستوى جديد: ' + L[2] + ' ' + L[1]); }
  else if (endR) toast('✅ أكملت دورة ' + (c / t) + ' — ما شاء الله');
  check(); render(); save();
}
function undo() {
  const id = S.dhikr; if (!(S.counts[id] > 0)) return;
  S.counts[id]--; if (S.gp > 0) S.gp--; S.total = Math.max(0, S.total - 1); S.today = Math.max(0, S.today - 1); S.td[id] = Math.max(0, (S.td[id] || 0) - 1); render(); save();
}

/* ---------- updates (GitHub Releases) ---------- */
let upd = null;
async function checkUpdate() {
  try {
    const r = await fetch('https://api.github.com/repos/' + C.REPO + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) return;
    const j = await r.json();
    const v = parseInt(String(j.tag_name).replace(/\D/g, ''), 10) || 0;
    const a = (j.assets || []).find(x => /\.apk$/i.test(x.name));
    if (v > VER && a) {
      upd = { v, url: a.browser_download_url, size: a.size, notes: (j.body || '').trim() };
      $('#uTitle').textContent = 'تحديث جديد: النسخة ' + v;
      $('#uNotes').textContent = upd.notes.replace('[force]', '').split('\n')[0];
      if (/\[force\]/i.test(upd.notes)) $('#uLater').classList.add('hidden');
      $('#update').classList.remove('hidden');
    }
  } catch (e) {}
}
async function doUpdate() {
  if (!upd) return;
  const FS = P.Filesystem, FO = P.FileOpener;
  if (!FS || !FO) { location.href = upd.url; return; }
  $('#uGo').disabled = true; $('#uLater').classList.add('hidden');
  $('#uBarWrap').classList.remove('hidden'); $('#uInfo').classList.remove('hidden');
  const t0 = Date.now(); let h = null;
  try {
    h = await FS.addListener('progress', e => {
      const total = e.contentLength > 0 ? e.contentLength : upd.size;
      const pct = Math.min(100, Math.round(e.bytes / total * 100));
      const el = (Date.now() - t0) / 1000, speed = e.bytes / Math.max(el, 0.5), left = Math.max(0, (total - e.bytes) / speed);
      $('#uBar').style.width = pct + '%';
      $('#uInfo').textContent = pct + '%  •  باقي ' + ((total - e.bytes) / 1048576).toFixed(1) + ' MB  •  ~' + Math.ceil(left) + ' ثانية';
    });
    const r = await FS.downloadFile({ url: upd.url, path: 'ksjs-update.apk', directory: 'CACHE', progress: true });
    if (h) h.remove();
    $('#uInfo').textContent = 'اكتمل التحميل، اضغط تثبيت';
    await FO.open({ filePath: r.path, contentType: 'application/vnd.android.package-archive', openWithDefault: true });
    $('#uGo').disabled = false;
  } catch (e) {
    try { if (h) h.remove(); } catch (x) {}
    $('#uGo').disabled = false;
    $('#uInfo').textContent = 'تعذر التثبيت داخل التطبيق، سيفتح التحميل من المتصفح';
    setTimeout(() => { location.href = upd.url; }, 1200);
  }
}

/* ---------- التنبيهات: 5 يوميًا × 7 أيام بنصوص متنوعة ---------- */
const NT = [
  [['🌅 صباح الخير', 'أذكار الصباح بانتظارك، وهدية اليوم جاهزة'], ['☀️ يوم جديد', 'ابدأ بمهمة صغيرة، دقيقتان تكفي'], ['📿 بداية مباركة', 'مهام اليوم الثلاث جاهزة، شوف إيش اليوم']],
  [['⏳ خذ استراحة بذكر الله', 'مئة «سبحان الله وبحمده» وتحط عنك الخطايا'], ['🎯 مهمة بانتظارك', 'أنجز مهمة واحدة وكمّل سلسلتك'], ['💚 لحظة هدوء', 'قل «لا حول ولا قوة إلا بالله» عشر مرات']],
  [['📿 لسا في وقت', 'باقي على مهام اليوم القليل، كمّلها'], ['🕌 تذكير لطيف', 'صلّ على النبي ﷺ فمن صلى عليه مرة صلى الله عليه عشرًا'], ['✨ دقيقة تكفي', 'افتح سبح وسبّح دورة واحدة']],
  [['🌇 أذكار المساء', 'وقتها الآن، دقيقتان وتخلص'], ['🌙 مساء الخير', 'أذكار المساء وهدية اليوم بانتظارك'], ['📖 ختام النهار', 'اقرأ آية الكرسي وأذكار المساء']],
  [['🔥 لا تخلّي السلسلة تنكسر', 'أنجز مهمتين قبل ما ينتهي اليوم'], ['🧊 آخر الليل', 'مهمة بسيطة تحافظ على سلسلتك'], ['🌃 قبل النوم', 'أذكار النوم وتسبيح فاطمة، وتنام على ذكر']]
];
const SL = [[6, 30], [11, 15], [15, 40], [18, 0], [21, 30]];
async function setupNotifs() {
  const L = P.LocalNotifications; if (!L) return;
  try {
    const pend = await L.getPending(); if (pend.notifications.length) await L.cancel({ notifications: pend.notifications });
    if (!S.nf) return;
    const p = await L.requestPermissions(); if (p.display !== 'granted') return;
    const st = streakNow(), list = []; let id = 100;
    for (let d = 0; d < 7; d++) SL.forEach((s, k) => {
      const t = new Date(); t.setDate(t.getDate() + d); t.setHours(s[0], s[1] + ((d * 7 + k * 3) % 20), 0, 0);
      if (t.getTime() < Date.now() + 6e4) return;
      const m = NT[k][(d + k) % 3];
      list.push({ id: id++, title: (k === 4 && st > 1 && d === 0) ? '🔥 سلسلتك ' + st + ' يوم' : m[0], body: m[1], schedule: { at: t, allowWhileIdle: true } });
    });
    if (list.length) await L.schedule({ notifications: list });
  } catch (e) {}
}

/* ---------- السيرفر: إحصاءات + إعلانات ---------- */
const enc = encodeURIComponent;
const ONLINE = !!C.FB_API_KEY && !/PASTE/.test(C.FB_API_KEY) && /^https:\/\//.test(C.FB_DB_URL || '');
const DB = (C.FB_DB_URL || '').replace(/\/$/, '');
const okUrl = u => typeof u === 'string' && /^https:\/\/[^\s"'<>]{4,500}$/.test(u);
const okId = i => /^[-\w]{1,40}$/.test(i);
let tok = null, tokExp = 0, syncing = false;
async function auth() {
  if (tok && tokExp > Date.now() + 60000) return;
  let j;
  if (S.refresh) {
    const r = await fetch('https://securetoken.googleapis.com/v1/token?key=' + C.FB_API_KEY, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + enc(S.refresh) });
    j = await r.json();
    if (j.id_token) { tok = j.id_token; tokExp = Date.now() + (+j.expires_in) * 1000; S.uid = j.user_id; save(); return; }
  }
  const r2 = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + C.FB_API_KEY, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true }) });
  j = await r2.json();
  if (!j.idToken) throw new Error('auth');
  tok = j.idToken; tokExp = Date.now() + (+j.expiresIn) * 1000; S.refresh = j.refreshToken; S.uid = j.localId; S.dirty = true; save();
}
async function fb(path, method, body) {
  await auth();
  const r = await fetch(DB + '/' + path + (path.indexOf('?') >= 0 ? '&' : '?') + 'auth=' + tok, { method: method || 'GET', headers: { 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
async function net() {
  if (!ONLINE || !navigator.onLine) return;
  try {
    await auth(); roll();
    if (!S.reg) { try { await fb('.json', 'PATCH', { ['users/' + S.uid]: { t: Date.now(), v: VER } }); } catch (e) {} S.reg = true; }
    if (S.dauD !== S.day) { try { await fb('.json', 'PATCH', { ['dau/' + S.day + '/' + S.uid]: true }); } catch (e) {} S.dauD = S.day; }
    save(); showAd();
  } catch (e) {}
}
async function count(kind, id, field) {
  for (let i = 0; i < 3; i++) {
    try {
      const cur = await fb('ads/' + id + '/' + field + '.json');
      await fb('.json', 'PATCH', { ['ads/' + id + '/' + field]: (typeof cur === 'number' ? cur : 0) + 1, [kind + '/' + id + '/' + S.uid]: true });
      return true;
    } catch (e) {}
  }
  return false;
}
let adBusy = false;
async function showAd() {
  const box = $('#ad'); if (!box || adBusy) return; adBusy = true;
  try {
    box.innerHTML = ''; if (S.adHide === S.day) return;
    const j = await fb('ads.json') || {};
    const L = Object.entries(j).filter(([id, a]) => okId(id) && a && a.on === true && a.views < a.max && typeof a.title === 'string' && (okUrl(a.img) || okUrl(a.vid) || a.pic === true) && (!S.seen[id] || S.seen[id] === S.day));
    if (!L.length) return;
    const [id, a] = L[Math.floor(Math.random() * L.length)];
    const card = document.createElement('div'); card.className = 'adc';
    const tag = document.createElement('span'); tag.className = 'adl'; tag.textContent = 'إعلان';
    const x = document.createElement('button'); x.className = 'adx'; x.textContent = '✕';
    x.onclick = e => { e.stopPropagation(); S.adHide = S.day; save(); box.innerHTML = ''; };
    let pic = null;
    if (a.pic === true) { pic = await fb('adimg/' + id + '.json'); if (typeof pic !== 'string' || pic.indexOf('data:image/jpeg;base64,') !== 0 || pic.length > 300000) return; }
    let m;
    if (okUrl(a.vid)) { m = document.createElement('video'); m.muted = true; m.loop = true; m.autoplay = true; m.playsInline = true; m.setAttribute('playsinline', ''); m.src = a.vid; if (okUrl(a.img)) m.poster = a.img; }
    else { m = document.createElement('img'); m.alt = ''; m.src = pic || a.img; }
    const t = document.createElement('div'); t.className = 'adt'; t.textContent = a.title;
    const d = document.createElement('div'); d.className = 'mut small'; d.textContent = a.text || '';
    card.append(tag, x, m, t, d); box.appendChild(card);
    if (okUrl(a.link)) card.onclick = () => {
      if (!S.clk[id]) { S.clk[id] = 1; save(); count('adclick', id, 'clicks'); }
      window.open(a.link, '_blank', 'noopener');
    };
    if (!S.seen[id] && 'IntersectionObserver' in window) {
      let tm = null;
      const io = new IntersectionObserver(es => {
        if (es[0].isIntersecting) { if (!tm) tm = setTimeout(async () => { io.disconnect(); S.seen[id] = S.day; save(); count('adseen', id, 'views'); }, 1500); }
        else { clearTimeout(tm); tm = null; }
      }, { threshold: 0.6 });
      io.observe(card);
    }
  } catch (e) {} finally { adBusy = false; }
}

/* ---------- المحادثات (واتساب) ---------- */
const rnd = () => Math.random().toString(36).slice(2, 6);
const mkId = () => Date.now().toString(36).padStart(9, '0') + rnd();
const fnum = n => String(n).replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
const NAMES = {}; let CUR = null, pollT = null, listT = null, rec = null;
async function nameOf(u) {
  if (NAMES[u]) return NAMES[u];
  try { const n = await fb('profiles/' + u + '/name.json'); NAMES[u] = typeof n === 'string' ? n : 'مستخدم'; } catch (e) { NAMES[u] = 'مستخدم'; }
  return NAMES[u];
}
async function ensureNum() {
  if (S.num) return true;
  if (!ONLINE) return false;
  await auth();
  try { const n = await fb('profiles/' + S.uid + '/num.json'); if (typeof n === 'string') { S.num = n; save(); return true; } } catch (e) {}
  for (let i = 0; i < 8; i++) {
    const n = String(100000000 + Math.floor(Math.random() * 900000000));
    try { await fb('.json', 'PATCH', { ['numbers/' + n]: S.uid, ['profiles/' + S.uid + '/num']: n, ['profiles/' + S.uid + '/name']: S.name || 'مستخدم' }); S.num = n; save(); return true; } catch (e) {}
  }
  return false;
}
function ask(t, ph, cb) {
  $('#mBody').innerHTML = '<h3>' + t + '</h3><input id="qIn" placeholder="' + ph + '"><button class="btn gold wide" id="qOk">تمام</button><button class="btn ghost wide" id="qNo">إلغاء</button>';
  $('#modal').classList.remove('hidden');
  $('#qNo').onclick = () => $('#modal').classList.add('hidden');
  $('#qOk').onclick = () => { const v = $('#qIn').value.trim(); $('#modal').classList.add('hidden'); cb(v); };
}
async function chatInit() {
  clearInterval(listT);
  if (!ONLINE) { $('#myNum').textContent = 'تحتاج إنترنت'; return; }
  $('#myNum').textContent = '...';
  if (!(await ensureNum())) { $('#myNum').textContent = 'تعذر إنشاء الرقم، جرّب لاحقًا'; return; }
  $('#myNum').textContent = fnum(S.num);
  loadList(); listT = setInterval(() => { if ($('#tab-chat').classList.contains('active') && !CUR) loadList(); }, 8000);
}
async function loadList() {
  if (!S.num) return;
  let j = {}; try { j = await fb('inbox/' + S.uid + '.json') || {}; } catch (e) { return; }
  const rows = await Promise.all(Object.entries(j).sort((a, b) => b[1].t - a[1].t).map(async ([cid, v]) => {
    let t;
    if (v.g) { let n = null; try { n = await fb('groups/' + cid + '/n.json'); } catch (e) {} t = '👥 ' + (n || 'مجموعة'); } else t = '👤 ' + await nameOf(v.w);
    return [cid, v, t];
  }));
  const box = $('#chList'); box.innerHTML = rows.length ? '' : '<div class="mut center small">ما عندك محادثات بعد</div>';
  rows.forEach(([cid, v, t]) => { const d = document.createElement('div'); d.className = 'chi'; d.textContent = t; d.onclick = () => openChat(cid, v.g ? { g: true, title: t } : { w: v.w, title: t }); box.appendChild(d); });
}
function openChat(cid, o) {
  CUR = { cid, g: !!o.g, w: o.w, shown: {} };
  $('#cvT').textContent = o.title; $('#cvInv').hidden = !o.g; $('#msgs').innerHTML = ''; $('#cv').classList.remove('hidden');
  clearInterval(pollT); pollMsgs(); pollT = setInterval(pollMsgs, 3000);
}
function closeChat() { clearInterval(pollT); CUR = null; $('#cv').classList.add('hidden'); loadList(); }
async function pollMsgs() {
  if (!CUR || !navigator.onLine) return; const c = CUR;
  try {
    const j = await fb('msgs/' + c.cid + '.json?orderBy=%22$key%22&limitToLast=50') || {}; if (CUR !== c) return;
    const box = $('#msgs'), stick = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    for (const [id, m] of Object.entries(j).sort((a, b) => a[0] < b[0] ? -1 : 1)) { if (c.shown[id]) continue; c.shown[id] = 1; await addBubble(id, m, c); }
    if (stick || !c.init) { box.scrollTop = box.scrollHeight; c.init = 1; }
  } catch (e) {}
}
async function addBubble(id, m, c) {
  const mine = m.f === S.uid, d = document.createElement('div'); d.className = 'bb ' + (mine ? 'me' : 'ot');
  if (c.g && !mine) { const s = document.createElement('div'); s.className = 'bs'; s.textContent = await nameOf(m.f); d.appendChild(s); }
  const b = document.createElement('div');
  if (m.k === 't') b.textContent = String(m.x || '');
  else {
    b.className = 'bm'; b.textContent = m.k === 'i' ? '🖼 اضغط للعرض' : '🎤 اضغط للتشغيل';
    b.onclick = async () => {
      try {
        const u = await fb('media/' + c.cid + '/' + id + '.json'); if (typeof u !== 'string') return;
        if (m.k === 'i' && u.indexOf('data:image/jpeg;base64,') === 0) { const im = document.createElement('img'); im.src = u; b.replaceWith(im); }
        else if (m.k === 'a' && u.indexOf('data:audio/') === 0) new Audio(u).play();
      } catch (e) { toast('تعذر التحميل'); }
    };
  }
  d.appendChild(b);
  const t = document.createElement('div'); t.className = 'bt'; t.textContent = new Date(Number(m.t) || 0).toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' });
  d.appendChild(t); $('#msgs').appendChild(d);
}
async function send(k, x, media) {
  if (!CUR || !ONLINE) return; const c = CUR, id = mkId(), now = Date.now(), up = {}, m = { f: S.uid, t: now, k };
  if (k === 't') m.x = x; else { m.m = true; up['media/' + c.cid + '/' + id] = media; }
  up['msgs/' + c.cid + '/' + id] = m;
  up['inbox/' + S.uid + '/' + c.cid] = c.g ? { t: now, g: true } : { t: now, w: c.w };
  if (!c.g) up['inbox/' + c.w + '/' + c.cid] = { t: now, w: S.uid };
  try { await fb('.json', 'PATCH', up); pollMsgs(); } catch (e) { toast('تعذر الإرسال'); }
}
function sendImg(f) {
  if (!f) return; const im = new Image();
  im.onload = () => {
    const w = Math.min(640, im.width), h = Math.round(im.height * w / im.width), c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h);
    let q = .8, d; do { d = c.toDataURL('image/jpeg', q); q -= .1; } while (d.length > 150000 && q > .2);
    if (d.length > 240000) return toast('الصورة كبيرة'); send('i', null, d);
  };
  im.onerror = () => toast('ملف غير صالح'); im.src = URL.createObjectURL(f);
}
async function toggleRec() {
  if (rec) { rec.stop(); return; }
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t));
    const r = new MediaRecorder(st, mime ? { mimeType: mime, audioBitsPerSecond: 16000 } : { audioBitsPerSecond: 16000 }), ch = [];
    r.ondataavailable = e => { if (e.data.size) ch.push(e.data); };
    const to = setTimeout(() => { if (r.state === 'recording') r.stop(); }, 45000);
    r.onstop = () => {
      clearTimeout(to); st.getTracks().forEach(t => t.stop()); rec = null; $('#mic').textContent = '🎤';
      const b = new Blob(ch, { type: r.mimeType || 'audio/webm' }); if (b.size > 150000) return toast('التسجيل طويل');
      const fr = new FileReader(); fr.onload = () => send('a', null, fr.result); fr.readAsDataURL(b);
    };
    r.start(); rec = r; $('#mic').textContent = '⏹';
  } catch (e) { toast('ما قدرت أستخدم المايك'); }
}
function bindChat() {
  $('#chNew').onclick = () => ask('رقم الشخص', '123456789', async v => {
    v = v.replace(/\D/g, ''); if (!/^[1-9]\d{8}$/.test(v)) return toast('الرقم لازم 9 أرقام'); if (v === S.num) return toast('هذا رقمك');
    try { const u = await fb('numbers/' + v + '.json'); if (typeof u !== 'string') return toast('ما في أحد بهذا الرقم'); openChat([S.uid, u].sort().join('_'), { w: u, title: '👤 ' + await nameOf(u) }); } catch (e) { toast('تعذر البحث'); }
  });
  $('#chGrp').onclick = () => ask('اسم المجموعة', 'مثال: الأصدقاء', async nme => {
    if (!nme) return; const code = Array.from(crypto.getRandomValues(new Uint8Array(16))).map(b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('');
    try {
      const r = await fb('groups.json', 'POST', { n: nme.slice(0, 40), o: S.uid, v: code, t: Date.now(), mem: { [S.uid]: code } });
      await fb('inbox/' + S.uid + '/' + r.name + '.json', 'PUT', { t: Date.now(), g: true }); openChat(r.name, { g: true, title: '👥 ' + nme.slice(0, 40) });
    } catch (e) { toast('تعذر إنشاء المجموعة'); }
  });
  $('#chJoin').onclick = () => ask('الصق رابط المجموعة', 'ksjs://join/...', async v => {
    const m = v.match(/join\/([-\w]{10,40})\/([a-z0-9]{10,30})/i); if (!m) return toast('الرابط غير صحيح');
    try {
      const n = await fb('groups/' + m[1] + '/n.json'); if (!n) return toast('المجموعة غير موجودة');
      await fb('.json', 'PATCH', { ['groups/' + m[1] + '/mem/' + S.uid]: m[2], ['inbox/' + S.uid + '/' + m[1]]: { t: Date.now(), g: true } }); openChat(m[1], { g: true, title: '👥 ' + n });
    } catch (e) { toast('الرابط منتهي أو غير صحيح'); }
  });
  $('#cvBack').onclick = closeChat;
  $('#cvInv').onclick = async () => {
    try { const v = await fb('groups/' + CUR.cid + '/v.json'); const l = 'ksjs://join/' + CUR.cid + '/' + v; try { navigator.clipboard.writeText(l); } catch (e) {} modal('<h3>رابط المجموعة</h3><p class="mut small">انسخه وأرسله لأي أحد، وهو يلصقه في «انضمام برابط». أي شخص معه الرابط يدخل.</p><div class="gift small" style="word-break:break-all;font-size:13px;direction:ltr">' + esc(l) + '</div>'); } catch (e) { toast('تعذر'); }
  };
  const go = () => { const i = $('#msgIn'), v = i.value.trim(); if (!v) return; i.value = ''; send('t', v.slice(0, 1000)); };
  $('#sendB').onclick = go; $('#msgIn').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  $('#imgF').onchange = e => { sendImg(e.target.files[0]); e.target.value = ''; };
  $('#mic').onclick = toggleRec;
}

/* ---------- العدّاد الجماعي ---------- */
const GGOAL = 10000;
let G = null, gT = null, gBusy = false;
function gSoon() { clearTimeout(gT); gT = setTimeout(gFlush, 8000); renderG(); }
async function gFlush() {
  if (!ONLINE || !navigator.onLine || gBusy || !(S.gp > 0)) return;
  gBusy = true;
  try {
    const n = Math.min(S.gp, 500), d = dayKey();
    await fb('.json', 'PATCH', { 'global/total': { '.sv': { increment: n } }, ['global/days/' + d]: { '.sv': { increment: n } } });
    S.gp -= n; if (G) { G.t += n; G.d += n; } save();
  } catch (e) {}
  gBusy = false;
  if (S.gp > 0) { clearTimeout(gT); gT = setTimeout(gFlush, 4000); }
}
async function gLoad() {
  if (!ONLINE || !navigator.onLine) return;
  try {
    const d = dayKey();
    const r = await Promise.all([fb('global/total.json'), fb('global/days/' + d + '.json'), fb('global/goal.json')]);
    G = { t: typeof r[0] === 'number' ? r[0] : 0, d: typeof r[1] === 'number' ? r[1] : 0, g: typeof r[2] === 'number' && r[2] > 0 ? r[2] : GGOAL };
    renderG();
  } catch (e) {}
}
function buildG() {
  const b = $('#gcard'); if (!b) return;
  b.innerHTML = '<div class="mh"><b>🤝 عدّاد الجماعة</b><span class="mut small">كلنا نسبّح معًا</span></div><div class="gbig" id="gN">0</div><div class="mut small center">سبّحنا اليوم</div><div class="bar"><i id="gB"></i></div><div class="mh gs"><span class="mut small" id="gG"></span><span class="mut small" id="gTot"></span></div>';
}
function renderG() {
  if (!G || !$('#gN')) return;
  const dn = G.d + (S.gp || 0), tn = G.t + (S.gp || 0), pc = Math.min(100, Math.round(dn / G.g * 100));
  $('#gcard').classList.remove('hidden');
  $('#gN').textContent = fmt(dn); $('#gB').style.width = pc + '%';
  $('#gG').textContent = dn >= G.g ? '🎉 بلغنا هدف اليوم، ما شاء الله' : 'هدف اليوم ' + fmt(G.g);
  $('#gTot').textContent = 'المجموع ' + fmt(tn);
}

/* ---------- سؤال اليوم ---------- */
const QZ = [
  ["كم عدد أركان الإسلام؟", ["3", "4", "5", "6"], 2, "الشهادتان، والصلاة، والزكاة، وصوم رمضان، وحج البيت لمن استطاع"],
  ["كم عدد أركان الإيمان؟", ["4", "5", "7", "6"], 3, "الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشره"],
  ["كم عدد الصلوات المفروضة في اليوم والليلة؟", ["5", "3", "4", "6"], 0, "الفجر والظهر والعصر والمغرب والعشاء"],
  ["كم عدد سور القرآن الكريم؟", ["110", "112", "114", "120"], 2, ""],
  ["ما أول سورة في ترتيب المصحف؟", ["البقرة", "الفاتحة", "الإخلاص", "الناس"], 1, "سورة الفاتحة، وتسمى أم الكتاب"],
  ["ما أطول سورة في القرآن؟", ["البقرة", "آل عمران", "النساء", "المائدة"], 0, ""],
  ["في أي شهر نزل القرآن الكريم؟", ["رجب", "شعبان", "محرم", "رمضان"], 3, "ذكر الله في سورة البقرة أن القرآن أُنزل في شهر رمضان"],
  ["من هو الملك الموكّل بالوحي؟", ["ميكائيل", "جبريل عليه السلام", "إسرافيل", "مالك"], 1, ""],
  ["في أي مدينة وُلد النبي ﷺ؟", ["المدينة المنورة", "الطائف", "مكة المكرمة", "القدس"], 2, ""],
  ["إلى أي مدينة هاجر النبي ﷺ من مكة؟", ["الطائف", "دمشق", "القدس", "المدينة المنورة"], 3, "وكانت تسمى يثرب قبل الهجرة"],
  ["من هو أول الخلفاء الراشدين؟", ["أبو بكر الصديق", "عمر بن الخطاب", "عثمان بن عفان", "علي بن أبي طالب"], 0, "رضي الله عنهم أجمعين"],
  ["من الصحابي الملقّب بالفاروق؟", ["علي بن أبي طالب", "عمر بن الخطاب", "خالد بن الوليد", "أبو عبيدة بن الجراح"], 1, ""],
  ["من هي أول زوجات النبي ﷺ؟", ["عائشة", "حفصة", "خديجة بنت خويلد", "أم سلمة"], 2, "رضي الله عنها"],
  ["كم عدد ركعات صلاة الفجر؟", ["2", "3", "4", "5"], 0, "ركعتان فرضًا"],
  ["كم عدد ركعات صلاة المغرب؟", ["2", "4", "5", "3"], 3, ""],
  ["كم عدد ركعات صلاة العشاء المفروضة؟", ["2", "3", "4", "5"], 2, ""],
  ["ما السورة التي لا تبدأ بالبسملة؟", ["الفاتحة", "يس", "التوبة", "الكهف"], 2, ""],
  ["أي سورة ورد أنها تعدل ثلث القرآن؟", ["الإخلاص", "الفلق", "الكافرون", "النصر"], 0, "رواه البخاري"],
  ["ما أعظم آية في القرآن الكريم؟", ["آية النور", "آية الدَّين", "آية الكرسي", "آخر آية في البقرة"], 2, "كما ثبت في صحيح مسلم"],
  ["في أي سورة وردت: «ألا بذكر الله تطمئن القلوب»؟", ["الرعد", "يس", "الكهف", "مريم"], 0, ""],
  ["كم عدد الأشهر الحُرُم؟", ["2", "3", "6", "4"], 3, "رجب وذو القعدة وذو الحجة والمحرم"],
  ["في أي شهر تُؤدّى مناسك الحج؟", ["رمضان", "شوال", "ذو الحجة", "محرم"], 2, "ويوم عرفة هو التاسع من ذي الحجة"],
  ["كم مرة يُقال «سبحان الله» دبر الصلاة في الذكر المأثور؟", ["3", "10", "33", "100"], 2, "سبحان الله 33، والحمد لله 33، والله أكبر 33"],
  ["ما أول عبادة يُحاسَب عليها العبد يوم القيامة؟", ["الزكاة", "الصلاة", "الصيام", "الحج"], 1, "جاء في الحديث أن أول ما يُحاسَب به العبد صلاته"],
  ["ما الركن الأول من أركان الإسلام؟", ["الصلاة", "الزكاة", "الصوم", "الشهادتان"], 3, ""],
  ["ما اسم والدة النبي ﷺ؟", ["خديجة", "حليمة", "آمنة بنت وهب", "فاطمة"], 2, "وحليمة السعدية هي التي أرضعته"],
  ["من هو خليل الله من الأنبياء؟", ["موسى", "عيسى", "نوح", "إبراهيم"], 3, "عليه السلام"],
  ["كم عدد الأنبياء المذكورين بأسمائهم في القرآن الكريم؟", ["12", "25", "40", "124"], 1, ""],
  ["من هو أول مؤذّن في الإسلام؟", ["عمر بن الخطاب", "أبو هريرة", "بلال بن رباح", "سلمان الفارسي"], 2, "رضي الله عنه"]
];
let QO = null;
async function qLoad() {
  if (!ONLINE || !navigator.onLine) return;
  try {
    const d = dayKey(), v = await fb('quiz/' + d + '.json');
    const o = v && (Array.isArray(v.o) ? v.o : (v.o && typeof v.o === 'object' ? Object.values(v.o) : null));
    if (v && typeof v.q === 'string' && o && o.length >= 2 && o.length <= 4 && Number.isInteger(v.a) && v.a >= 0 && v.a < o.length) QO = { d, q: [v.q, o.map(String), v.a, typeof v.e === 'string' ? v.e : ''] };
    else QO = { d, q: null };
  } catch (e) {}
}
function todayQ() {
  if (QO && QO.d === dayKey() && QO.q) return QO.q;
  return QZ[Math.floor((Date.now() + 3 * 36e5) / 864e5) % QZ.length];
}
function renderQ() {
  const box = $('#qcard'); if (!box) return; roll();
  const done = S.qd === S.day, on = S.qs > 0 && (S.ql === S.day || S.ql === dayKey(Date.now() - 864e5));
  box.innerHTML = '<div class="mh"><b>🧠 سؤال اليوم</b><span class="mut small">' + (on ? '🔥 ' + S.qs + ' يوم متتالي · ' : '') + '⭐ ' + fmt(S.qp) + ' نقطة</span></div>' +
    (done ? '<div class="mut small center">' + (S.qo ? '✅ جاوبت صح اليوم، ارجع بكرة لسؤال جديد' : '📖 جاوبت اليوم، ارجع بكرة لسؤال جديد') + '</div>' : '<button class="btn gold wide" id="qGo" style="margin-top:6px">جاوب الآن (+10 نقاط)</button>');
  const b = $('#qGo'); if (b) b.onclick = openQuiz;
}
async function openQuiz() {
  roll(); if (S.qd === S.day) return;
  if (!QO || QO.d !== dayKey()) await Promise.race([qLoad(), new Promise(r => setTimeout(r, 2500))]);
  if (S.qd === S.day) return;
  const Q = todayQ();
  $('#mBody').innerHTML = '<h3>🧠 سؤال اليوم</h3><p class="qq">' + esc(Q[0]) + '</p>' + Q[1].map((o, i) => '<button class="btn ghost wide qo" data-i="' + i + '">' + esc(o) + '</button>').join('') + '<div id="qRes"></div><button class="btn ghost small" id="qLater">لاحقاً</button>';
  $('#modal').classList.remove('hidden');
  $$('#mBody .qo').forEach(b => { b.onclick = () => answerQ(+b.dataset.i, Q); });
  $('#qLater').onclick = () => $('#modal').classList.add('hidden');
}
function answerQ(i, Q) {
  roll(); if (S.qd === S.day) return;
  const ok = i === Q[2];
  S.qs = S.ql === dayKey(Date.now() - 864e5) ? S.qs + 1 : 1; S.ql = S.day; S.qd = S.day; S.qo = ok;
  if (ok) S.qp += 10;
  save(); vib(ok);
  $$('#mBody .qo').forEach(b => { const k = +b.dataset.i; b.disabled = true; if (k === Q[2]) b.classList.add('good'); else if (k === i) b.classList.add('bad'); });
  $('#qLater').classList.add('hidden');
  $('#qRes').innerHTML = '<p class="' + (ok ? 'gd' : 'bd') + '">' + (ok ? '✅ أحسنت! +10 نقاط' : '❌ الجواب الصحيح: ' + esc(Q[1][Q[2]])) + '</p>' + (Q[3] ? '<p class="mut small">' + esc(Q[3]) + '</p>' : '') + '<p class="mut small">🔥 ' + S.qs + ' يوم متتالي · ⭐ ' + fmt(S.qp) + ' نقطة</p><button class="btn gold wide" id="qOk">تمام</button>';
  $('#qOk').onclick = () => { $('#modal').classList.add('hidden'); renderQ(); };
  renderQ();
}

/* ---------- ربط الأحداث ---------- */
function switchTab(t) {
  $$('.tab').forEach(x => x.classList.toggle('active', x.id === 'tab-' + t));
  $$('nav button').forEach(x => x.classList.toggle('on', x.dataset.tab === t));
  if (t === 'az') renderAz(); if (t === 'me') renderMe();
  if (t === 'chat') chatInit();
}
function init() {
  roll(); renderDhikrs(); render(); renderMe();
  $('#tap').addEventListener('pointerdown', e => { e.preventDefault(); const b = $('#tap'); b.classList.add('pop'); tap(); setTimeout(() => b.classList.remove('pop'), 90); });
  $('#dhikrs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.dhikr = b.dataset.id; save(); renderDhikrs(); render(); });
  $('#tgtBtn').onclick = () => { S.tgt = TGT[(TGT.indexOf(S.tgt) + 1) % TGT.length]; save(); render(); };
  $('#vibBtn').onclick = () => { S.vib = !S.vib; save(); render(); };
  $('#undo').onclick = undo;
  $('#resetCnt').onclick = () => { S.counts[S.dhikr] = 0; save(); render(); };
  $('#miss').addEventListener('click', e => { const m = e.target.closest('[data-go]'); if (m) { azSet = m.dataset.go; switchTab('az'); } });
  $$('nav button').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  $('#azSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { azSet = b.dataset.k; renderAz(); } });
  $('#azList').addEventListener('click', e => {
    const c = e.target.closest('.azc'); if (!c) return; roll();
    const i = +c.dataset.i, items = SETS[azSet][1], a = S.ap[azSet] = S.ap[azSet] || items.map(x => x[1]);
    if (a[i] > 0) { a[i]--; vib(a[i] === 0); }
    if (a.every(x => x === 0) && S.az[azSet] !== S.day) { S.az[azSet] = S.day; toast('🤲 تقبّل الله، أتممت ' + SETS[azSet][0]); check(); render(); }
    save(); renderAz();
  });
  $('#coll').addEventListener('click', e => { const c = e.target.closest('[data-c]'); if (c) modal('<div class="gift">' + esc(CARDS[+c.dataset.c]) + '</div>'); });
  $('#nameIn').addEventListener('change', e => { S.name = e.target.value.trim().slice(0, 20); save(); if (S.num) fb('profiles/' + S.uid + '/name.json', 'PUT', S.name || 'مستخدم').catch(() => {}); });
  $('#nfBtn').onclick = () => { S.nf = !S.nf; save(); renderMe(); setupNotifs(); };
  $('#uGo').onclick = doUpdate; $('#uLater').onclick = () => $('#update').classList.add('hidden');
  $('#startW').onclick = () => { S.name = $('#nameW').value.trim().slice(0, 20); save(); $('#welcome').classList.add('hidden'); renderMe(); setupNotifs(); };
  if (!S.joined || !localStorage.getItem(KEY)) { S.joined = Date.now(); save(); $('#welcome').classList.remove('hidden'); } else setupNotifs();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { roll(); render(); renderQ(); checkUpdate(); setupNotifs(); net(); gLoad(); } else gFlush(); });
  bindChat(); checkUpdate(); buildG(); renderQ();
  net().then(() => { gLoad(); qLoad().then(renderQ); });
  setInterval(() => { if (!document.hidden && $('#tab-home').classList.contains('active')) gLoad(); }, 30000);
}
init();
})();
