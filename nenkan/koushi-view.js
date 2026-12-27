(function () {
  var list = window.KOUSHI || [], host = document.getElementById('koushi');
  if (!host || !list.length) return;
  var el = NK.el, T = window.TEACHERS || { photo: {} };
  var d = el('details', 'kall'), s = el('summary'), t = el('span');
  t.appendChild(document.createTextNode('講師のご紹介'));
  var sm = el('small'); sm.appendChild(el('span', 'kz', '先生たち ' + list.length + '人')); sm.appendChild(document.createElement('wbr')); sm.appendChild(el('span', 'kz', '（押すと開きます）')); t.appendChild(sm);
  s.appendChild(t);
  var faces = el('span', 'faces');
  Object.keys(T.photo).slice(0, 5).forEach(function (k) { /* 顔は5人まで（多いとはみ出す） */ var i = el('img'); i.src = T.photo[k]; i.alt = ''; faces.appendChild(i); });
  s.appendChild(faces);
  d.appendChild(s);
  var box = el('div', 'kgrid');
  list.forEach(function (k) {
    var c = el('article', 'kcard' + (k.draft ? ' draft' : '')), top = el('div', 'ktop');
    if (T.photo[k.name]) { var a = el('img', 'av'); a.src = T.photo[k.name]; a.alt = ''; top.appendChild(a); }
    else top.appendChild(el('span', 'av ini', k.name.charAt(0)));
    top.appendChild(el('b', 'kname', k.name));
    top.appendChild(el('span', 'ktag', k.tag));
    c.appendChild(top);
    c.appendChild(T.para ? T.para('ktext', k.text) : el('p', 'ktext', k.text));
    if (k.term) c.appendChild(el('p', 'kterm', '2027年の担当：' + k.term));
    box.appendChild(c);
  });
  d.appendChild(box);
  host.appendChild(d);
})();
