/* =============================================
 * rule-parse.js：Skill 3 的關鍵字規則判斷（AI 的備援）
 *
 * 沒有 AI 金鑰、AI 連線失敗或額度用完時，Web App 改用這裡的規則
 * 判斷節次、事件類型、處理方式與是否通知家長，讓老師仍然可以快速記錄。
 * 規則判斷不會潤飾文字。
 *
 * 使用方式：
 * - 網頁：index.html 用 <script src="skills/event-classify/scripts/rule-parse.js"> 載入，呼叫 ruleParse(文字)
 * - 測試：node skills/event-classify/scripts/test-rule-parse.js
 *
 * 新增事件類型時：
 * 1. 在 index.html 的 TYPES 加上類型名稱
 * 2. 在下面的 TYPE_RULES 加一條規則
 * 3. 在 test-rule-parse.js 加測試例子並執行
 * ============================================= */

// 事件類型：由上往下比對，先符合的優先，所以比較嚴重、比較明確的放前面
var TYPE_RULES = [
  ['同學衝突', /打架|打人|推|爭執|吵架|衝突|搶|踢|動手/],
  ['不禮貌', /頂嘴|沒禮貌|不禮貌|罵|嗆|翻白眼/],
  ['未交作業', /作業|習作|沒交|未交|缺交|忘了帶/],
  ['遲到', /遲到|晚到|晚進|晚來|太晚/],
  ['離開座位', /離座|離開座位|走動|亂跑|跑出|站起來|走來走去/],
  ['上課講話', /講話|聊天|說話|吵|插嘴/]
];

// 處理方式：同樣由上往下比對
var ACTION_RULES = [
  ['轉介輔導室', /輔導室|輔導老師|轉介/],
  ['聯絡家長', /家長|爸|媽|聯絡簿|打電話|打給/],
  ['調整座位', /換位|換座|調座|調位/],
  ['個別談話', /談話|聊聊|個別|找他談|找她談/],
  ['口頭提醒', /提醒|警告|糾正/]
];

var PARENT_RULE = /家長|爸|媽|聯絡簿|打電話|打給/;

function ruleParse(text) {
  var out = { period: null, type: null, action: null, notifyParent: false };
  text = String(text || '');

  // 節次：「第五節」「第 5 節」「五節」都可以
  var cn = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7 };
  var p = text.match(/第?\s*([一二三四五六七1-7])\s*節/);
  if (p) out.period = '第' + '一二三四五六七'[(cn[p[1]] || +p[1]) - 1] + '節';
  else if (/早自習/.test(text)) out.period = '早自習';
  else if (/午休/.test(text)) out.period = '午休';
  else if (/下課/.test(text)) out.period = '下課時間';

  for (var i = 0; i < TYPE_RULES.length; i++) {
    if (TYPE_RULES[i][1].test(text)) { out.type = TYPE_RULES[i][0]; break; }
  }
  for (var j = 0; j < ACTION_RULES.length; j++) {
    if (ACTION_RULES[j][1].test(text)) { out.action = ACTION_RULES[j][0]; break; }
  }
  out.notifyParent = PARENT_RULE.test(text);
  return out;
}

// 讓 Node.js 測試程式也能使用（網頁中不會執行這一段）
if (typeof module !== 'undefined') module.exports = { ruleParse: ruleParse, TYPE_RULES: TYPE_RULES, ACTION_RULES: ACTION_RULES };
