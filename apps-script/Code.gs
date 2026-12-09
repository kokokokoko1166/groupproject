// =============================================
// Code.gs：Google Apps Script 後台程式
// 負責人：柯旻儀
//
// 設定步驟請看 docs/後台設定說明.md，簡單來說：
// 1. 把 docs/試算表範本.xlsx 上傳到 Google 雲端硬碟，轉成 Google 試算表
// 2. 試算表 → 擴充功能 → Apps Script，把這個檔案的內容貼進去，按儲存
// 3. 專案設定 → 指令碼屬性 → 新增 PASSCODE（通行碼）
//    ⚠️ 通行碼不要寫在這個檔案裡，這個檔案在公開的 GitHub 上
// 4. 部署 → 新增部署作業 → 網頁應用程式
//    執行身分：我；誰可以存取：所有人 → 取得網址
// 5. 在網頁的「⚙ 設定」貼上網址和通行碼
//
// 試算表欄位（第一列是標題）：
//   學生名單：班級、座號、姓名、備註
//   事件類型：類型名稱
//   事件紀錄：編號、時間、班級、座號、節次、事件類型、描述、原始輸入、處理方式、是否通知家長
// =============================================

function checkPasscode_(code) {
  const real = PropertiesService.getScriptProperties().getProperty('PASSCODE');
  return !!real && code === real;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function sheet_(name) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh) throw new Error('找不到工作表「' + name + '」');
  return sh;
}

function rows_(sheetName) {
  return sheet_(sheetName).getDataRange().getValues().slice(1) // 去掉標題列
    .filter(function (r) { return r.some(function (c) { return c !== ''; }); }); // 去掉空白列
}

// 試算表會把「2026-12-09 13:40」自動變成日期，讀出來時轉回文字
function timeText_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
  return String(v);
}

function recordFromRow_(r) {
  return {
    id: String(r[0]), time: timeText_(r[1]), class: String(r[2]), seat: Number(r[3]), period: String(r[4]),
    type: String(r[5]), note: String(r[6]), raw: String(r[7]), action: String(r[8]), notifyParent: r[9] === '是' || r[9] === true
  };
}

// 讀取資料：網址?action=students｜types｜records&code=通行碼
function doGet(e) {
  try {
    if (!checkPasscode_(e.parameter.code)) return json_({ error: '通行碼錯誤' });

    if (e.parameter.action === 'students') {
      return json_(rows_('學生名單')
        .filter(function (r) { return Number(r[1]) > 0; }) // 只讀座號是數字的列（略過表格下方的備註文字）
        .map(function (r) { return { class: String(r[0]), seat: Number(r[1]), name: String(r[2]) }; }));
    }
    if (e.parameter.action === 'types') {
      return json_(rows_('事件類型').map(function (r) { return String(r[0]); }).filter(String));
    }
    if (e.parameter.action === 'records') {
      return json_(rows_('事件紀錄').map(recordFromRow_));
    }
    return json_({ error: '未知的 action' });
  } catch (err) {
    return json_({ error: String(err.message || err) });
  }
}

// 新增或刪除紀錄：POST 內容為 JSON { code, action: 'add'｜'delete', record | id }
function doPost(e) {
  const lock = LockService.getScriptLock(); // 避免兩個人同時寫入時互相影響
  try {
    const body = JSON.parse(e.postData.contents);
    if (!checkPasscode_(body.code)) return json_({ error: '通行碼錯誤' });
    lock.waitLock(10000);
    const sheet = sheet_('事件紀錄');

    if (body.action === 'add') {
      const r = body.record;
      sheet.appendRow([r.id, r.time, r.class, r.seat, r.period, r.type, r.note, r.raw || '', r.action, r.notifyParent ? '是' : '否']);
      return json_({ ok: true });
    }
    if (body.action === 'delete') {
      const ids = sheet.getRange(1, 1, sheet.getLastRow(), 1).getValues();
      for (let i = ids.length - 1; i >= 1; i--) { // 第 0 列是標題
        if (String(ids[i][0]) === String(body.id)) { sheet.deleteRow(i + 1); return json_({ ok: true }); }
      }
      return json_({ error: '找不到這筆紀錄' });
    }
    return json_({ error: '未知的 action' });
  } catch (err) {
    return json_({ error: String(err.message || err) });
  } finally {
    lock.releaseLock();
  }
}
