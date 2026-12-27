// 予定の「担当（who）」と、講師紹介（koushi.js）をつなぐ表。写真は nurse-kazu.com の講師紹介に公開中のものだけ（いはら・べっかみ・のぞみさんはサイトに絵が無いので、かずさんOKで作った絵 2026-12-27）。
// 本名・連絡先は載せません。写真が無い先生は、名前の頭文字の丸になります。
window.TEACHERS = {
  alias: { 'べっかみ先生': 'べっかみさん', 'ゆぅさん': 'ゆうさん', 'かじ': 'かじさん', '今野さん': 'かよさん' },
  photo: { 'かず学長': 't_kazu.webp', 'ゆうさん': 't_yu.webp', 'かじさん': 't_kaji.webp', '佐藤さん': 't_sato.webp',
    '山科さん': 't_yama.webp', 'えみさん': 't_emi.webp', 'まどかさん': 't_madoka.webp', 'しずほさん': 't_shizuho.webp', 'さやさん': 't_saya.webp', 'しおんさん': 't_shion.webp', 'みなみさん': 't_minami.webp',
    'あけみさん': 't_akemi.webp', 'みやざきさん': 't_miyazaki.webp', 'えんどうさん': 't_endo.webp', 'くみさん': 't_kumi.webp', 'ようこさん': 't_yoko.webp', 'さちさん': 't_sachi.webp', 'くにもとさん': 't_kunimoto.webp', 'すみさん': 't_sumi.webp', 'くによしさん': 't_kuniyoshi.webp', 'かよさん': 't_kayo.webp',
    'いはらさん': 't_ihara.webp', 'べっかみさん': 't_bekkami.webp', 'のぞみさん': 't_nozomi.webp' },
  extra: [
    { name: 'かず学長', tag: '学長・看護師・臨床心理カウンセラー', text: '療養病棟・急性期病棟で8年間働き、今は訪問看護をしながら Nurse Path+ を運営しています。看護学生のころ「何をどう学べばいいかわからない」とずっと悩んでいました。あなたは一人じゃない。一緒に、看護師への道を歩んでいきましょう。' }
  ]
};

// 長い紹介文の最後の行が1〜2文字だけにならないよう、文末の8文字を折らずにまとめる（文言は変えない）
window.TEACHERS.para = function (cls, text) {
  var p = document.createElement('p'); p.className = cls;
  var t = String(text), cut = Math.max(0, t.length - 8);
  p.appendChild(document.createTextNode(t.slice(0, cut)));
  var tail = document.createElement('span'); tail.className = 'nw'; tail.textContent = t.slice(cut);
  p.appendChild(tail);
  return p;
};
