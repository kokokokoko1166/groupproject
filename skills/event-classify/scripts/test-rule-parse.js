/* =============================================
 * test-rule-parse.js：測試 Skill 3 的關鍵字規則判斷
 * 執行：node skills/event-classify/scripts/test-rule-parse.js
 * 每個例子列出老師的輸入和應該判斷出的欄位；只檢查有寫出來的欄位。
 * ============================================= */
var ruleParse = require('./rule-parse.js').ruleParse;

var cases = [
  ['第五節 跟隔壁吵架 有推 我找他談 有打給媽媽', { period: '第五節', type: '同學衝突', action: '聯絡家長', notifyParent: true }],
  ['一直講話 講兩次不聽 後來換位子', { period: null, type: '上課講話', action: '調整座位', notifyParent: false }],
  ['一直站起來走來走去', { type: '離開座位', action: null }],
  ['對科任老師頂嘴', { type: '不禮貌' }],
  ['數學習作又沒交 有寫聯絡簿', { type: '未交作業', action: '聯絡家長', notifyParent: true }],
  ['早自習遲到十分鐘 有提醒', { period: '早自習', type: '遲到', action: '口頭提醒' }],
  ['第3節 上課聊天', { period: '第三節', type: '上課講話' }],
  ['午休時間跑出教室 轉介輔導室', { period: '午休', type: '離開座位', action: '轉介輔導室' }],
  ['下課搶球 踢到同學', { period: '下課時間', type: '同學衝突' }],
  ['五節上課一直插嘴', { period: '第五節', type: '上課講話' }]
];

var pass = 0;
cases.forEach(function (c, i) {
  var got = ruleParse(c[0]);
  var wrong = Object.keys(c[1]).filter(function (k) { return got[k] !== c[1][k]; });
  if (wrong.length) {
    console.log('❌ ' + (i + 1) + '. ' + c[0]);
    wrong.forEach(function (k) { console.log('     ' + k + '：應為 ' + c[1][k] + '，實際為 ' + got[k]); });
  } else {
    pass++;
    console.log('✅ ' + (i + 1) + '. ' + c[0] + ' → ' + [got.period, got.type, got.action, got.notifyParent ? '通知家長' : ''].filter(Boolean).join('、'));
  }
});
console.log('\n通過 ' + pass + ' / ' + cases.length);
if (pass !== cases.length) process.exit(1);
