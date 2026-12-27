(function () {
  var W = ['日', '月', '火', '水', '木', '金', '土'];
  function pad(n) { return ('0' + n).slice(-2); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  window.NK = {
    events: function () {
      return window.YOTEI.events.map(function (e) {
        e.id = e.date + '-' + hash(e.title + (e.key || ''));
        return e;
      }).sort(function (a, b) { return (a.date + (a.start || '')).localeCompare(b.date + (b.start || '')); });
    },
    today: function () {
      var q = new URLSearchParams(location.search).get('today'); // 表示の確認用
      if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return q;
      return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date());
    },
    // いまの時刻（HH:MM・日本時間）。?today= で試すときは ?now=HH:MM があればそれ、無ければその日は「もう始まった」扱い
    now: function () {
      var u = new URLSearchParams(location.search), q = u.get('now');
      if (q && /^\d{2}:\d{2}$/.test(q)) return q;
      if (u.get('today')) return '24:00';
      return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
    },
    parts: function (date) {
      var p = date.split('-').map(Number);
      return { m: p[1], d: p[2], w: W[new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay()] };
    },
    meta: function (e) {
      var t = e.start ? e.start + (e.end ? '〜' + e.end : '〜') : '';
      return [t, e.place, e.who].filter(Boolean).join('　');
    },
    el: function (tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text != null) n.textContent = text;
      return n;
    },
    pad: pad
  };
})();
