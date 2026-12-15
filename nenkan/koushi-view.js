(function () {
  var list = window.KOUSHI || [], host = document.getElementById('koushi');
  if (!host || !list.length) return;
  var el = NK.el;
  host.appendChild(el('h2', 'sec', '講師のご紹介'));
  host.appendChild(el('p', 'kintro', '勉強会やイベントを担当する先生たちです。'));
  var box = el('div', 'kgrid');
  list.forEach(function (k) {
    var c = el('article', 'kcard' + (k.draft ? ' draft' : '')), top = el('div', 'ktop');
    top.appendChild(el('b', 'kname', k.name));
    top.appendChild(el('span', 'ktag', k.tag));
    if (k.draft) top.appendChild(el('span', 'kdraft', '本人確認中（見本のみ）'));
    c.appendChild(top);
    c.appendChild(el('p', 'ktext', k.text));
    if (k.term) c.appendChild(el('p', 'kterm', '2027年の担当：' + k.term));
    box.appendChild(c);
  });
  host.appendChild(box);
})();
