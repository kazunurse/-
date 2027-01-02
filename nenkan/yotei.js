// 年間スケジュールの予定。直すのはこのファイルだけです。
// 予定を足す：events に1行足す（順番はばらばらでOK。自動で日付順に並びます）
//   date 日にち / start・end 時間（無ければ消す）/ title 予定の名前 / who 担当 / place 場所
//   attend: true なら「参加する・参加しない」ボタンが出ます
// 同じ日に同じ名前を2つ入れるときは、片方に key: 'b' を足してください（人数が混ざらないように）
// ※このファイルは公開されます。生徒の名前は書かないでください
// 無料の勉強会は zoom（URL）・zoomId・zoomPass を書くと「Zoomに参加」が出ます（2026-12-27 かずさん：誰に見せてもよい）
// 有料のイベントは paid: true を付け、Zoomは書かない（出さない）
window.YOTEI = {
  year: 2027,
  updated: '2027-01-02',

  // 月ごとのテーマと、日にちがまだ決まっていないもの（書いていない月は「未定」）
  months: {
    1: { theme: '精神看護・在宅看護・社会保障',
      // かず学長の勉強会の候補日＝金・土・日の21時で予定が無い日（決まったら events に1行足す→その候補は「決定」になる）
      candidates: [
        { date: '2027-01-02', start: '21:00', end: '22:00' },
        { date: '2027-01-08', start: '21:00', end: '22:00' },
        { date: '2027-01-10', start: '21:00', end: '22:00' },
        { date: '2027-01-15', start: '21:00', end: '22:00' },
        { date: '2027-01-17', start: '21:00', end: '22:00' },
        { date: '2027-01-22', start: '21:00', end: '22:00' },
        { date: '2027-01-29', start: '21:00', end: '22:00' },
        { date: '2027-01-31', start: '21:00', end: '22:00' },
      ] },
    2: { theme: '災害看護・統合', pending: ['かず学長の勉強会（3回の予定）'] },
    3: { theme: '循環器', pending: ['かず学長の勉強会（3回の予定）'] },
    4: { theme: '呼吸器', pending: ['かず学長の勉強会（3回の予定）'] },
    5: { theme: '脳神経・感覚器・皮膚', pending: ['かず学長の勉強会（3回の予定）'] },
    6: { theme: '内分泌・代謝・血液・免疫', pending: ['かず学長の勉強会（3回の予定）'] },
    7: { theme: '消化器・肝胆膵', pending: ['かず学長の勉強会（3回の予定）'] },
    8: { theme: '腎・泌尿器・血液ガス・感染症・周術期', pending: ['かず学長の勉強会（3回の予定）'] },
    9: { theme: '母性看護', pending: ['かず学長の勉強会（3回の予定）'] },
    10: { theme: '小児看護・筋骨格・画像診断', pending: ['かず学長の勉強会（3回の予定）'] },
    11: { theme: '老年看護・計算問題・基礎看護', pending: ['かず学長の勉強会（3回の予定）'] },
    12: { theme: '精神看護・健康支援と社会保障', pending: ['かず学長の勉強会（3回の予定）'] },
  },

  events: [
    { date: '2026-12-29', start: '20:00', end: '22:00', title: '冬季講習｜国試 全範囲総復習', who: 'かず学長', place: 'Zoom', attend: true, paid: true },
    { date: '2027-01-03', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
    { date: '2027-01-05', start: '21:00', end: '23:00', title: '冬季講習｜国試 全範囲総復習', who: 'かず学長', place: 'Zoom', attend: true, zoom: 'https://us02web.zoom.us/j/86190239566?pwd=no5c0E6GawAcHITKUC2YTSuv6Haf7w.1', zoomId: '861 9023 9566', zoomPass: '778436' },
    { date: '2027-01-12', start: '21:00', end: '22:00', title: 'アレル看護師直伝！国試前の必修問題を整理して弱点克服！vol4', who: 'かじさん', place: 'Zoom', attend: true, zoom: 'https://us02web.zoom.us/j/83162840219?pwd=cyRayHQ5MsvPhuhcts6fWVRSfqs7N5.1', zoomId: '831 6284 0219', zoomPass: '468466' },
    { date: '2027-01-16', start: '21:00', end: '22:00', title: '感染と免疫｜国試直前の復習', who: '佐藤さん', place: 'Zoom', attend: true, zoom: 'https://us02web.zoom.us/j/85010970006?pwd=zwH3MHB9ljz2A14t2HTQlknTgJlgUb.1', zoomId: '850 1097 0006', zoomPass: '184062' },
    { date: '2027-01-20', start: '21:00', end: '22:00', title: '精神看護｜国試前のおさらい', who: 'ゆぅさん', place: 'Zoom', attend: true, zoom: 'https://us02web.zoom.us/j/82034675362?pwd=cvAKKRH3b1232Gyu31dHcNgNxK5EoB.1', zoomId: '820 3467 5362', zoomPass: '769852' },
    { date: '2027-01-23', start: '21:00', end: '22:00', title: '社会保障について', who: 'かよさん', place: 'Zoom', attend: true, zoom: 'https://us02web.zoom.us/j/84778030576?pwd=OHJRUaa6XdpL5UhtufpfC1NCeaTHrJ.1', zoomId: '847 7803 0576', zoomPass: '426589' },
    { date: '2027-01-24', start: '21:00', end: '22:00', title: '高齢者のエンドオブライフケア', who: '山科さん', place: 'Zoom', attend: true, zoom: 'https://us02web.zoom.us/j/89416096285?pwd=kbYFCv9DpxOBCbxXnggBofl51pKZiU.1', zoomId: '894 1609 6285', zoomPass: '921949' },
    { date: '2027-02-07', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
    { date: '2027-02-14', title: '第116回 看護師国家試験', attend: false },
    { date: '2027-03-07', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
    { date: '2027-03-24', start: '14:00', title: '国家試験の合格発表', who: '厚生労働省のホームページ', attend: false },
    { date: '2027-04-04', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
    { date: '2027-05-02', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
    { date: '2027-06-06', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
    { date: '2027-07-04', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
    { date: '2027-08-01', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
    { date: '2027-09-05', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
    { date: '2027-10-03', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
    { date: '2027-11-07', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
    { date: '2027-12-05', start: '21:30', end: '22:30', title: '心電図勉強会', who: 'べっかみ先生', place: 'Zoom', attend: true, zoom: 'https://us06web.zoom.us/j/86406740580?pwd=An2qO2zRCAsyLn32t37HrIbWzCmk4X.1', zoomId: '864 0674 0580', zoomPass: '711280' },
  ],
};
