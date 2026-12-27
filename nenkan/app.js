(function () {
  var API = window.NENKAN_API, el = NK.el, today = NK.today(), events = NK.events(), Y = window.YOTEI.year;
  var SHOW_YEAR = false; // 「1年の流れ」は今は出さない（将来、月ごとのテーマを見せる場所にする）
  var device = localStorage.getItem('nenkan-device');
  if (!device) {
    device = Array.from(crypto.getRandomValues(new Uint8Array(12)), function (b) { return NK.pad(b.toString(16)); }).join('');
    localStorage.setItem('nenkan-device', device);
  }
  var store = JSON.parse(localStorage.getItem('nenkan-answers') || '{}');
  var painters = {};
  function $(id) { return document.getElementById(id); }
  function days(date) { return Math.round((Date.parse(date) - Date.parse(today)) / 86400000); }
  function until(date) { var n = days(date); return n === 0 ? '今日' : n === 1 ? '明日' : 'あと' + n + '日'; }
  function md(date) { var p = NK.parts(date); return p.m + '月' + p.d + '日（' + p.w + '）'; }
  function kind(e) { return e.attend ? 'study' : 'big'; }
  function short(e) { return /合格発表/.test(e.title) ? '合格発表' : /国家試験$/.test(e.title) ? '国試' : e.title.replace('勉強会', ''); }
  function inMonth(m) { return events.filter(function (e) { return e.date.indexOf(Y + '-' + NK.pad(m)) === 0; }); }
  // iPhone（Safari）は文節で折らないので、「・」「｜」「！」の後で折れるように小分けにする
  function phrased(tag, cls, text) {
    var n = el(tag, cls), parts = String(text).split(/(?<=[・｜！？])/);
    parts.forEach(function (x, i) { if (i) n.appendChild(document.createElement('wbr')); n.appendChild(el('span', 'kz', x)); });
    return n;
  }
  function time(e) { return e.start ? e.start + (e.end ? '〜' + e.end : '〜') : ''; }
  // 先生ごとのやさしい色（同じ先生はいつも同じ色）
  var TONE_OF = { 'べっかみ先生': 'sky', 'かじさん': 'plum', '佐藤さん': 'mint', 'ゆぅさん': 'rose', 'ゆうさん': 'rose', 'かず学長': 'amber' };
  var TONES = ['mint', 'sky', 'amber', 'plum', 'rose'];
  function tone(e) {
    if (!e.attend) return 'coral';
    if (TONE_OF[e.who]) return TONE_OF[e.who];
    var s = e.who || e.title, h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return TONES[h % TONES.length];
  }

  // 先生のプロフィール（koushi.js と teachers.js から）
  var T = window.TEACHERS || { alias: {}, photo: {}, extra: [] };
  var PROF = {};
  (window.KOUSHI || []).concat(T.extra || []).forEach(function (k) { PROF[k.name] = k; });
  function profile(who) {
    if (!who) return null;
    var key = T.alias[who] || who, k = PROF[key];
    if (!k && !/さん|先生|学長/.test(who)) return null; // 「厚生労働省のホームページ」などは先生ではない
    var d = el('details', 'prof'), s = el('summary'), av;
    var ph = T.photo[key];
    if (ph) { av = el('img', 'av'); av.src = ph; av.alt = ''; av.width = 40; av.height = 40; }
    else { av = el('span', 'av ini', who.charAt(0)); }
    s.appendChild(av);
    var nm = el('span', 'pn');
    nm.appendChild(el('b', '', who));
    nm.appendChild(el('small', '', k ? k.tag : 'プロフィールは準備中です'));
    s.appendChild(nm);
    d.appendChild(s);
    if (!k) { s.className = 'nolink'; return d; }
    d.appendChild(T.para ? T.para('ptx', k.text) : el('p', 'ptx', k.text));
    return d;
  }

  $('demo').hidden = !!API;
  var t = NK.parts(today);
  $('today').textContent = '今日は ' + t.m + '月' + t.d + '日（' + t.w + '）';
  var u = NK.parts(window.YOTEI.updated);
  $('updated').textContent = '（' + u.m + '月' + u.d + '日更新）';

  function buttons(e) {
    var wrap = el('div'), box = el('div', 'btns'), msg = el('p', 'msg');
    var list = [['yes', '参加する'], ['no', '参加しない']].map(function (c) {
      var b = el('button', c[0], c[1]);
      b.type = 'button';
      b.onclick = function () { send(c[0]); };
      box.appendChild(b);
      return [c[0], b];
    });
    function paint() {
      list.forEach(function (x) { x[1].setAttribute('aria-pressed', store[e.id] === x[0]); });
      if (!busy) { msg.className = 'msg'; msg.textContent = store[e.id] ? '「' + (store[e.id] === 'yes' ? '参加する' : '参加しない') + '」で受け付けました' : ''; }
    }
    var busy = false;
    function lock(v) { busy = v; list.forEach(function (x) { x[1].disabled = v; }); }
    function send(answer) {
      var save = function () {
        store[e.id] = answer;
        localStorage.setItem('nenkan-answers', JSON.stringify(store));
        lock(false);
        painters[e.id].forEach(function (f) { f(); });
      };
      if (!API) return save();
      lock(true); msg.className = 'msg'; msg.textContent = '送っています…';
      fetch(API, { method: 'POST', body: JSON.stringify({ id: e.id, device: device, answer: answer }) })
        .then(function (r) { return r.json(); })
        .then(function (r) { if (!r.ok) throw new Error(); save(); })
        .catch(function () { lock(false); msg.className = 'msg err'; msg.textContent = '送れませんでした。もう一度押してください。'; });
    }
    (painters[e.id] = painters[e.id] || []).push(paint);
    paint();
    wrap.appendChild(box); wrap.appendChild(msg);
    return wrap;
  }

  // Zoomに参加（無料の会だけ。有料 paid:true と、zoom が書いていない会は出さない）
  function zoomBox(e) {
    if (!e.zoom || e.paid) return null;
    var d = el('details', 'zoom'), s = el('summary'), in_ = el('div', 'zin');
    s.appendChild(el('span', 'zi', ''));
    s.appendChild(el('span', 'zt', 'Zoomに参加'));
    d.appendChild(s);
    var a = el('a', 'zgo', 'Zoomをひらく'); a.href = e.zoom; a.target = '_blank'; a.rel = 'noopener';
    in_.appendChild(a);
    var dl = el('dl', 'zinfo');
    if (e.zoomId) { dl.appendChild(el('dt', '', 'ミーティングID')); dl.appendChild(el('dd', '', e.zoomId)); }
    if (e.zoomPass) { dl.appendChild(el('dt', '', 'パスコード')); dl.appendChild(el('dd', '', e.zoomPass)); }
    if (dl.children.length) in_.appendChild(dl);
    d.appendChild(in_);
    return d;
  }

  // 講義後アンケート：講師（かず学長以外）の無料の勉強会に、開始時刻から出す（過ぎても出したまま）
  var SURVEY = window.NENKAN_SURVEY, NOW = NK.now();
  function surveyBtn(e) {
    if (!SURVEY || !SURVEY.url || !e.attend || e.paid || e.kind === '交流会' || !e.who || /かず学長/.test(e.who)) return null;
    var started = e.date < today || (e.date === today && (!e.start || NOW >= e.start));
    if (!started) return null;
    var a = el('a', 'survey', 'アンケートに答える');
    a.href = SURVEY.url + '?usp=pp_url&' + SURVEY.who + '=' + encodeURIComponent(e.who) + '&' + SURVEY.title + '=' + encodeURIComponent(e.title);
    a.target = '_blank'; a.rel = 'noopener';
    return a;
  }

  // 予定のカード（日付・題名・時間・先生・参加する/しない・Zoom）
  function card(e, opt) {
    opt = opt || {};
    var past = e.date < today, p = NK.parts(e.date);
    var c = el('article', 'ev ' + kind(e) + ' t-' + tone(e) + (past ? ' past' : '') + (opt.next ? ' isnext' : ''));
    if (!opt.next) c.id = 'd' + e.date;
    var top = el('div', 'row'), d = el('div', 'day'), body = el('div', 'body');
    if (opt.next) d.appendChild(el('span', 'dm', p.m + '月'));
    d.appendChild(el('b', '', p.d)); d.appendChild(el('span', '', p.w));
    var tags = el('p', 'tags');
    if (!past) tags.appendChild(el('span', 'until', until(e.date)));
    if (e.kind === '交流会') tags.appendChild(el('span', 'kindtag', '交流会'));
    if (e.paid) tags.appendChild(el('span', 'paid', '有料'));
    if (tags.children.length) body.appendChild(tags);
    body.appendChild(el('h3', 'title', e.title));
    var tm = time(e);
    if (tm || e.place) body.appendChild(el('p', 'meta', [tm, e.place].filter(Boolean).join('　')));
    top.appendChild(d); top.appendChild(body); c.appendChild(top);
    var pr = e.attend ? profile(e.who) : null;
    if (pr) c.appendChild(pr);
    else if (e.who && !e.attend) c.appendChild(el('p', 'meta sub', e.who));
    if (e.attend && !past) c.appendChild(buttons(e));
    if (!past) { var z = zoomBox(e); if (z) c.appendChild(z); }
    var sv = surveyBtn(e); if (sv) c.appendChild(sv);
    return c;
  }

  // 国試（発表）までの残り日数
  var big = events.filter(function (e) { return !e.attend && e.date >= today; });
  if (big.length) {
    var x = $('exam'), first = big[0], n = days(first.date);
    x.hidden = false;
    var xi = el('img', 'xi'); xi.src = 'cheer.webp'; xi.alt = ''; x.appendChild(xi);
    x.appendChild(el('p', 'label', first.title + 'まで'));
    var num = el('p', 'num');
    if (n === 0) num.appendChild(el('b', '', '今日'));
    else { num.appendChild(el('span', '', 'あと')); num.appendChild(el('b', '', n)); num.appendChild(el('span', '', '日')); }
    x.appendChild(num);
    x.appendChild(el('p', 'date', md(first.date)));
    if (big[1]) { var sb = el('p', 'sub'); sb.appendChild(el('span', 'kz', big[1].title.replace('国家試験の', '') + '　')); sb.appendChild(document.createElement('wbr')); sb.appendChild(el('span', 'kz', md(big[1].date) + (big[1].start ? ' ' + big[1].start : ''))); x.appendChild(sb); }
  }

  // 今月（今がこの年より前なら1月、後なら12月）
  var thisMonth = today.indexOf(Y + '-') === 0 ? Number(today.slice(5, 7)) : 0;
  var focus = thisMonth || (today < Y + '-01-01' ? 1 : 12);

  // 次の予定（今月の一覧に出ないものだけ。例：年末の講座）
  var nx = events.filter(function (e) { return e.attend && e.date >= today; })[0];
  var shown = [Y + '-' + NK.pad(focus)];
  if (thisMonth && thisMonth < 12 && Number(today.slice(8, 10)) >= 25) shown.push(Y + '-' + NK.pad(thisMonth + 1));
  if (nx && shown.indexOf(nx.date.slice(0, 7)) < 0) {
    var s = $('next');
    s.hidden = false;
    s.appendChild(el('h2', 'sec', '次の予定'));
    s.appendChild(card(nx, { next: true }));
  }

  // 1年の一覧（今は表示しない）
  if (SHOW_YEAR) {
    $('yearwrap').hidden = false;
    for (var m = 1; m <= 12; m++) {
      var a = el('a', 'tile' + (m === thisMonth ? ' now' : '') + (thisMonth && m < thisMonth ? ' past' : ''));
      a.href = '#m' + m;
      var head = el('p', 'tm', m + '月');
      if (m === thisMonth) head.appendChild(el('em', '', '今月'));
      a.appendChild(head);
      inMonth(m).forEach(function (e) {
        var line = el('p', 'tl ' + kind(e));
        line.appendChild(el('i', 'mk ' + kind(e)));
        line.appendChild(el('b', '', NK.parts(e.date).d));
        line.appendChild(el('span', '', short(e)));
        a.appendChild(line);
      });
      $('year').appendChild(a);
    }
  }

  // 月のカレンダー（予定のある日に色の丸。押すとその予定へ）
  function calendar(mm, list) {
    var box = el('div', 'cal'), head = el('div', 'cw');
    ['日', '月', '火', '水', '木', '金', '土'].forEach(function (w) { head.appendChild(el('span', '', w)); });
    box.appendChild(head);
    var g = el('div', 'cg'), first = new Date(Date.UTC(Y, mm - 1, 1)).getUTCDay(), last = new Date(Date.UTC(Y, mm, 0)).getUTCDate();
    for (var i = 0; i < first; i++) g.appendChild(el('span', 'cd'));
    for (var dd = 1; dd <= last; dd++) {
      var ds = Y + '-' + NK.pad(mm) + '-' + NK.pad(dd), evs = list.filter(function (e) { return e.date === ds; });
      var c = evs.length ? el('a', 'cd has t-' + tone(evs[0])) : el('span', 'cd');
      if (evs.length) { c.href = '#d' + ds; c.setAttribute('aria-label', mm + '月' + dd + '日 ' + evs.map(function (e) { return e.title; }).join('、')); }
      if (ds === today) c.className += ' today';
      c.appendChild(el('b', '', dd));
      if (evs.length) c.appendChild(el('i'));
      g.appendChild(c);
    }
    box.appendChild(g);
    return box;
  }

  // かず学長の勉強会｜候補日（チップで並べる。今日より前は出さない。決まった日は「決定」）
  function candCard(info) {
    var list = (info.candidates || []).filter(function (c) { return c.date >= today; });
    if (!list.length) return null;
    var c = el('article', 'ev cand t-amber'), r = el('div', 'row'), d = el('div', 'day q'), b = el('div', 'body');
    d.appendChild(el('span', '', '候補'));
    b.appendChild(el('h3', 'title', 'かず学長の勉強会｜候補日'));
    var t0 = list[0];
    if (t0.start) b.appendChild(el('p', 'meta', t0.start + (t0.end ? '〜' + t0.end : '〜') + '　Zoom'));
    r.appendChild(d); r.appendChild(b); c.appendChild(r);
    var chips = el('div', 'chips');
    list.forEach(function (x) {
      var p = NK.parts(x.date), fixed = events.some(function (e) { return e.date === x.date && /かず学長/.test(e.who || ''); });
      var ch = el('span', 'chip' + (fixed ? ' fixed' : ''), p.m + '/' + p.d + '(' + p.w + ')');
      if (fixed) ch.appendChild(el('b', '', '決定'));
      chips.appendChild(ch);
    });
    c.appendChild(chips);
    var n = el('p', 'cnote'); n.appendChild(el('span', 'kz', '正式な日にちは、')); n.appendChild(document.createElement('wbr')); n.appendChild(el('span', 'kz', '毎週水曜日に')); n.appendChild(document.createElement('wbr')); n.appendChild(el('span', 'kz', 'お知らせします'));
    c.appendChild(n);
    return c;
  }

  // 今月のテーマ → 今月の予定
  function monthSection(mm, isNext) {
    var info = window.YOTEI.months[mm] || {}, sec = el('section', 'month');
    sec.id = 'm' + mm;
    if (isNext) {
      sec.className += ' nextm';
      var nl = inMonth(mm), nh = el('h2', 'sec');
      nh.appendChild(document.createTextNode('来月の予定（' + mm + '月）'));
      nh.appendChild(el('span', 'cnt', nl.length + '件'));
      sec.appendChild(nh);
      var t2 = el('p', 'theme2'); t2.appendChild(el('span', '', mm + '月のテーマ')); t2.appendChild(el('b', '', info.theme || '未定'));
      sec.appendChild(t2);
      var nb = el('div', 'list');
      nl.forEach(function (e) { nb.appendChild(card(e)); });
      var cc2 = candCard(info); if (cc2) nb.appendChild(cc2);
      if (!nl.length && !cc2) nb.appendChild(el('p', 'meta', '日にちが決まったらお知らせします'));
      sec.appendChild(nb);
      $('list').appendChild(sec);
      return;
    }
    var th = el('div', 'theme');
    var thl = el('p', 'tl_'); thl.appendChild(el('span', 'mn', mm + '月')); thl.appendChild(el('span', '', 'のテーマ'));
    th.appendChild(thl);
    th.appendChild(phrased('p', 'tx', info.theme || '未定'));
    var ti = el('img', 'ti'); ti.src = 'books.webp'; ti.alt = ''; th.appendChild(ti);
    sec.appendChild(th);
    var list = inMonth(mm);
    sec.appendChild(calendar(mm, list));
    var h = el('h2', 'sec');
    h.appendChild(document.createTextNode(mm + '月の予定'));
    h.appendChild(el('span', 'cnt', list.length + '件'));
    sec.appendChild(h);
    var box = el('div', 'list'), marked = mm !== thisMonth;
    list.forEach(function (e) {
      if (!marked && e.date >= today) { box.appendChild(el('div', 'nowline', '今日 ' + t.m + '月' + t.d + '日')); marked = true; }
      box.appendChild(card(e));
    });
    var cc = candCard(info); if (cc) box.appendChild(cc);
    (info.pending || []).forEach(function (title) {
      var c = el('article', 'ev tbd'), r = el('div', 'row'), d = el('div', 'day q'), b = el('div', 'body');
      d.appendChild(el('span', '', '未定'));
      b.appendChild(el('h3', 'title', title)); var pm = el('p', 'meta'); pm.appendChild(el('span', 'kz', '日にちが決まったら')); pm.appendChild(document.createElement('wbr')); pm.appendChild(el('span', 'kz', 'お知らせします')); b.appendChild(pm);
      r.appendChild(d); r.appendChild(b); c.appendChild(r); box.appendChild(c);
    });
    sec.appendChild(box);
    $('list').appendChild(sec);
  }
  monthSection(focus);
  // 1年の講義テーマ（月とテーマだけ。今月に印、過ぎた月は薄く）
  (function () {
    var ol = $('themelist'); if (!ol) return;
    for (var m = 1; m <= 12; m++) {
      var info = window.YOTEI.months[m] || {}, li = el('li', 'trow' + (m === focus ? ' now' : '') + (thisMonth && m < thisMonth ? ' past' : ''));
      li.appendChild(el('span', 'tmn', m + '月'));
      li.appendChild(phrased('span', 'ttx', info.theme || '未定'));
      if (m === thisMonth) li.appendChild(el('em', 'tnow', '今月'));
      ol.appendChild(li);
    }
    $('themes').hidden = false;
  })();
  // 25日から月末までは、今月の下に来月の予定も出す（24日までは今月だけ）
  if (thisMonth && thisMonth < 12 && Number(today.slice(8, 10)) >= 25) monthSection(thisMonth + 1, true);
})();
