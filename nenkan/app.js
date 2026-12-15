(function () {
  var API = window.NENKAN_API, el = NK.el, today = NK.today(), events = NK.events(), Y = window.YOTEI.year;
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

  $('demo').hidden = !!API;
  var t = NK.parts(today);
  $('today').textContent = '今日は ' + t.m + '月' + t.d + '日（' + t.w + '）';
  var u = NK.parts(window.YOTEI.updated);
  $('updated').textContent = '（' + u.m + '月' + u.d + '日更新）';

  function buttons(e) {
    var wrap = el('div'), box = el('div', 'btns'), msg = el('p', 'msg');
    var list = [['yes', '参加する'], ['no', '参加しない']].map(function (c) {
      var b = el('button', '', c[1]);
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

  // 国試（発表）までの残り日数
  var big = events.filter(function (e) { return !e.attend && e.date >= today; });
  if (big.length) {
    var x = $('exam'), first = big[0], n = days(first.date);
    x.hidden = false;
    var xi = el('img', 'xi'); xi.src = /合格発表/.test(first.title) ? 'ill_pass.png' : 'ill_exam.png'; xi.alt = ''; x.appendChild(xi);
    x.appendChild(el('p', 'label', first.title + 'まで'));
    var num = el('p', 'num');
    if (n === 0) num.appendChild(el('b', '', '今日'));
    else { num.appendChild(el('span', '', 'あと')); num.appendChild(el('b', '', n)); num.appendChild(el('span', '', '日')); }
    x.appendChild(num);
    x.appendChild(el('p', 'date', md(first.date)));
    if (big[1]) x.appendChild(el('p', 'sub', big[1].title.replace('国家試験の', '') + '　' + md(big[1].date) + (big[1].start ? ' ' + big[1].start : '')));
  }

  // 次の勉強会
  var nx = events.filter(function (e) { return e.attend && e.date >= today; })[0];
  if (nx) {
    var s = $('next'), card = el('div', 'card next'), p = NK.parts(nx.date);
    s.hidden = false;
    var sh = el('div', 'shead'), si = el('img'); si.src = 'ill_ecg.png'; si.alt = '';
    sh.appendChild(el('h2', 'sec', '次の予定')); sh.appendChild(si); s.appendChild(sh);
    var row = el('div', 'nrow'), d = el('div', 'ndate'), b = el('div', 'body');
    d.appendChild(el('span', '', p.m + '月')); d.appendChild(el('b', '', p.d)); d.appendChild(el('span', '', p.w + '曜'));
    b.appendChild(el('p', 'until', until(nx.date)));
    b.appendChild(el('p', 'title', nx.title));
    b.appendChild(el('p', 'meta', NK.meta(nx)));
    row.appendChild(d); row.appendChild(b); card.appendChild(row);
    card.appendChild(buttons(nx));
    s.appendChild(card);
  }

  // 1年の一覧
  var thisMonth = today.indexOf(Y + '-') === 0 ? Number(today.slice(5, 7)) : 0;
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
    if ((window.YOTEI.months[m] || {}).pending) {
      var q = el('p', 'tl'); q.appendChild(el('i', 'mk tbd')); q.appendChild(el('span', '', '学長の会 未定'));
      a.appendChild(q);
    }
    $('year').appendChild(a);
  }

  // 月ごとの予定
  function row_(cls, dayNode, title, meta) {
    var ev = el('div', 'ev ' + cls), r = el('div', 'row'), body = el('div', 'body');
    body.appendChild(el('p', 'title', title));
    if (meta) body.appendChild(el('p', 'meta', meta));
    r.appendChild(dayNode); r.appendChild(body); ev.appendChild(r);
    return ev;
  }
  function todayLine() { return el('div', 'nowline', '今日 ' + t.m + '月' + t.d + '日'); }
  for (var mm = 1; mm <= 12; mm++) {
    var info = window.YOTEI.months[mm] || {}, sec = el('section', 'month'), h = el('h2', 'mh');
    sec.id = 'm' + mm;
    h.appendChild(el('b', '', mm)); h.appendChild(el('span', '', '月'));
    sec.appendChild(h);
    sec.appendChild(el('p', 'theme', 'テーマ：' + (info.theme || '未定')));
    var box = el('div', 'card'), marked = mm !== thisMonth;
    inMonth(mm).forEach(function (e) {
      if (!marked && e.date >= today) { box.appendChild(todayLine()); marked = true; }
      var past = e.date < today, p = NK.parts(e.date), d = el('div', 'day');
      d.appendChild(el('b', '', p.d)); d.appendChild(el('span', '', p.w + '曜'));
      var ev = row_(kind(e) + (past ? ' past' : ''), d, e.title, NK.meta(e));
      if (!e.attend && !past) ev.querySelector('.body').appendChild(el('p', 'until', until(e.date)));
      if (!e.attend) { var bi = el('img', 'bi'); bi.src = /合格発表/.test(e.title) ? 'ill_pass.png' : 'ill_exam.png'; bi.alt = ''; ev.appendChild(bi); }
      if (e.attend && !past) ev.appendChild(buttons(e));
      box.appendChild(ev);
    });
    if (!marked) box.appendChild(todayLine());
    (info.pending || ['そのほかの勉強会・イベント']).forEach(function (title) {
      var d = el('div', 'day'); d.appendChild(el('span', 'q', '未定'));
      box.appendChild(row_('tbd', d, title, info.pending ? '日にちが決まったらお知らせします' : ''));
    });
    sec.appendChild(box);
    $('list').appendChild(sec);
  }
  var jump = el('nav', 'jump'); jump.setAttribute('aria-label', '月へ移動');
  for (var j = 1; j <= 12; j++) { var ja = el('a', j === thisMonth ? 'now' : '', j + '月'); ja.href = '#m' + j; jump.appendChild(ja); }
  $('list').insertBefore(jump, $('list').firstChild);
  var up = el('a', 'up', '1年の流れに戻る'); up.href = '#year'; $('list').appendChild(up);
})();
