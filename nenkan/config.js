// 出欠を集める先（Google Apps Script の /exec のURL）。空のあいだは「見本モード」で、この端末の中にだけ記録します。
window.NENKAN_API = 'https://script.google.com/macros/s/AKfycbwb7wjXrdPlnk_dYtPd09W25zOPXkoZslgglsve7bFT3eoAOigIXBruozHzTSccVLzz/exec';

// 講義後アンケート（2026-12-27 かずさん）。ここ1か所に置けば、講師（かず学長以外）の無料の勉強会に、開始時刻から自動でボタンが出ます。
// 有料（paid）・交流会（kind:'交流会'）には出しません。講師の名前と講義の内容は、最初から入った状態で開きます。
window.NENKAN_SURVEY = {
  url: 'https://docs.google.com/forms/d/e/1FAIpQLSeVQE31PR2AlhvxLAsgm0SsweuylPJwqDBB_QWjL0V8-osrvg/viewform',
  who: 'entry.1443549803',   // 講談者の名前
  title: 'entry.529291340'   // 受けた講義の内容
};
