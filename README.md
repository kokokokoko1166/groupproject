# 學生行為事件與輔導紀錄整理

> 為因應教育現場的多種變化，除了立即記下關鍵行為外，事後更需要有工具可協助一鍵整理成正式的輔導紀錄。

🔗 **Web App 網址：** https://kokokokoko1166.github.io/groupproject/

📊 **網頁版簡報：** https://kokokokoko1166.github.io/groupproject/showcase/

## 組員與 Skill 分工

每位組員負責開發一個 AI Skill，全部整合在同一個 Web App 中（網頁的「🧩 Skills」分頁可以看到全部 Skill）。

👉 組員請先看 [組員操作說明](docs/組員操作說明.md)：如何認領 Skill、填名字、測試與修改。

| Skill | 功能 | 負責組員 | 說明文件 |
|---|---|---|---|
| Skill 1：事件文字潤飾 | 把口語、語音或隨手打的字整理成正式、去識別化的紀錄文字 | 吳羿潔 | [SKILL.md](skills/event-polish/SKILL.md) |
| Skill 2：照片／手寫便條辨識 | 拍下手寫便條或聯絡簿，讓 AI 讀出事件內容 | 陳柏帆 | [SKILL.md](skills/photo-reading/SKILL.md) |
| Skill 3：事件分類與欄位擷取 | 自動判斷事件類型、節次、處理方式、是否通知家長，並自動勾選欄位 | 柯旻儀 | [SKILL.md](skills/event-classify/SKILL.md) |
| Skill 4：輔導紀錄撰寫 | 依據 ABC 行為分析與 PBIS，撰寫「教師觀察與後續輔導建議」 | 王奕婷 | [SKILL.md](skills/counseling-report/SKILL.md) |
| Skill 5：班級行為數據分析 | 讀取全班統計數據，寫出班級觀察摘要與班級經營建議 | 林姿宇 | [SKILL.md](skills/class-insight/SKILL.md) |
| Skill 6：家長聯繫訊息撰寫 | 依事件紀錄寫出給家長的聯絡簿或 LINE 訊息草稿，語氣溫和、不指責 | 柯旻儀 | [SKILL.md](skills/parent-message/SKILL.md) |

組員：T11555106 柯旻儀、T11555102 王奕婷、T11555105 吳羿潔、T11555108 陳柏帆、T11555120 林姿宇

---

## 一、動機

我們以國小老師為對象進行問卷調查，共蒐集 13 位老師的意見（導師 7 人、科任 5 人、行政 1 人）：

- 多數老師的主要工作困擾是「**學生秩序、班級經營、突發狀況**」（歸類後「班級經營與學生行為」5 人，最多）
- 「**學生行為事件與輔導紀錄整理**」是老師最希望 AI 教師助手提供的功能（**7/13 人，第一名**）
- **10/13 人**認為行政工作影響備課或教學品質（非常影響 4 人、影響 6 人）
- **13/13 人**在保護個資、由教師確認 AI 產出的前提下，願意使用 AI 協助（非常願意 7 人、願意 6 人）

<img src="docs/survey/問卷-期望AI功能.png" width="400" alt="最希望 AI 教師助手提供的功能：學生行為事件與輔導紀錄 7 票最多"> <img src="docs/survey/問卷-工作困擾.png" width="400" alt="老師工作上的主要困擾：班級經營與學生行為 5 人最多">

> 為保護填答老師的隱私，問卷原始回答（含上傳的圖片與語音）不公開，只呈現統計結果。

老師處理完學生事件後，常常沒空逐字記錄；等到要寫正式輔導紀錄時，又要回想細節、整理文字，非常耗時。因此本專題的目標是：

> **當下 10 秒記下事件，事後一鍵整理成正式輔導紀錄。**

老師只要用**拍照、說話或隨手打字**記下事件，由 AI 整理成正式的紀錄文字，確認後送出即可。

### 系統動力學：問題為什麼越滾越大

我們用系統動力學的因果迴路圖（causal loop diagram）說明老師面對的問題。「＋」表示兩者一起變多，「−」表示一個變多、另一個變少。

<img src="docs/screenshots/系統動力學.gif" width="720" alt="系統動力學因果迴路圖：依序顯示惡性循環、AI 加進來、良性循環">

1. **惡性循環（R）**：學生事件變多 → 老師工作量變大 → 紀錄完整度下降 → 看不出行為規律 → 來不及提早預防 → 學生事件又變多。
2. **AI 加進來**：
   - **AI 整理紀錄（Skill 1、2、3）**讓老師工作量變少（−），老師有時間把紀錄記完整。
   - **AI 班級分析（Skill 5）**幫老師看出行為規律（＋），可以提早預防。
3. **良性循環**：老師變輕鬆、紀錄變完整、看得出規律、來得及預防，學生事件慢慢變少。

> 這張圖以 SVG 繪製，互動版在[網頁版簡報](https://kokokokoko1166.github.io/groupproject/showcase/#4)第 4 頁。


## 二、多模態介面

| 模態 | 使用方式 | 技術 | 對應 Skill |
|---|---|---|---|
| 🖼 影像 | 拍下手寫便條、聯絡簿或現場照片 | 瀏覽器相機（`<input capture>`），先縮小再送 AI | Skill 2 |
| 🎤 語音 | 按「說話」直接口述事件 | Web Speech API（zh-TW） | Skill 1、3 |
| ⌨ 文字 | 隨手打關鍵字，不用管格式 | — | Skill 1、3 |
| 👆 點選 | 座號按鈕、事件類型與處理方式的選項 | 大按鈕設計，適合手機單手操作 | — |
| 📊 視覺化輸出 | 統計長條圖、正式紀錄可列印 | HTML／CSS | Skill 4、5 |

## 三、資料

| 資料 | 內容 | 位置 |
|---|---|---|
| 問卷資料 | 13 位國小老師的工作困擾與需求排序 | 統計圖在 `docs/survey/`；原始回答不公開 |
| 學生名單 | 班級、座號、姓名（展示版為**虛構綽號**） | `index.html` 的 `ROSTER`；試算表「學生名單」 |
| 事件類型 | 上課講話、離開座位、同學衝突、未交作業、不禮貌、遲到、其他 | `index.html` 的 `TYPES`；試算表「事件類型」 |
| 事件紀錄 | 編號、時間、班級、座號、節次、事件類型、描述、原始輸入、處理方式、是否通知家長 | 連線後台時存在 Google 試算表「事件紀錄」；未連線時存在瀏覽器 localStorage |
| 示範資料 | 近兩週 17 筆虛構事件，可按頁尾「重設為示範資料」還原 | `index.html` 的 `demoRecords()` |

資料流程：

```
拍照／語音／打字 ──► Skill 2、3 判斷欄位 ──► Skill 1 潤飾文字 ──► 老師確認送出
                                                              │
                                                              ▼
                                              事件紀錄（Google 試算表；未連線時存在瀏覽器）
                                                              │
                          ┌───────────────────────────────────┼───────────────────┐
                          ▼                                   ▼                   ▼
                      紀錄列表                Skill 4 正式輔導紀錄      統計＋Skill 5 班級觀察摘要
```

## 四、理論基礎

| 理論 | 在本專題的應用 |
|---|---|
| **ABC 行為分析**（Antecedent 前因 → Behavior 行為 → Consequence 後果） | 紀錄欄位依此設計：節次與情境（前因）→ 事件描述（行為）→ 處理方式（後果）。蒐集 ABC 資料能找出最常出現的觸發條件與後果，推論行為背後的功能（逃避、尋求關注等），Skill 4 依此歸納學生的行為模式（Idaho SESTA, 2022） |
| **正向行為支持 PBIS**（三級預防） | Skill 5 先提出全班層級的預防做法（第一級），再針對高頻學生（第二級），必要時轉介輔導室（第三級）；Skill 4 的建議著重預防與正向增強，而非處罰。PBIS 強調以系統性的行為紀錄取代主觀印象，並用數據追蹤介入成效、作為親師溝通的客觀基礎（謝宜秦，2025） |
| **資料導向決策**（Data-driven decision making） | 統計頁與 Skill 5 以紀錄數據找出時段與情境的規律，取代憑印象判斷。學校以數據與證據取代主觀印象做決策已成趨勢，但教師常因數據與報表工作負擔過重、缺乏專業分析人力而難以落實（陳文正，2026）；本專題讓紀錄在輸入當下就結構化，自動產生統計，減輕老師整理資料的負擔 |
| **人機協作**（Human-in-the-loop） | AI 只負責整理與建議，所有文字都由老師確認、可修改後才送出或列印。研究指出提示工程能提升 AI 的表現，但在高風險領域仍需要人類驗證與防護機制（Ben yahia et al., 2026）；各 Skill 的提示詞即依此設計 |
| **個資保護與去識別化** | 送給 AI 前自動把姓名換成「同學」；Skill 5 只送統計數字與座號。去識別化不必然犧牲資料的用處，關鍵是保留任務需要的資訊、弱化不必要的細節（Stinar et al., 2024） |

### 參考文獻

- 陳文正（2026）。偏鄉國民小學校園數據治理的挑戰與建議：以校園治理實務為例。*臺灣教育評論月刊，15*（4），32–39。
- 謝宜秦（2025）。國小學生輔導管教問題之分析與建議：以正向行為支持為基礎。*臺灣教育評論月刊，14*（11），176–183。
- Ben yahia, A., El Harrak, E. F., Kadir, I., Chisembe, S., Abdallaoui, A., El-Hmaidi, A., & Dehbi, A. (2026). Speaking to machines: A critical review of prompt engineering as a 21st-century competency, automatic optimization, and human–AI collaboration. *Array, 32*, 101321. https://doi.org/10.1016/j.array.2026.101321
- Idaho SESTA. (2022). *Conducting a functional behavior assessment: A technical handbook*. Idaho Special Education Support and Technical Assistance.
- Stinar, F., Xiong, Z., & Bosch, N. (2024). An approach to improve *k*-anonymization practices in educational data mining. *Journal of Educational Data Mining, 16*(1), 61–83.

## 五、技術架構

| 層級 | 技術 | 狀態 |
|---|---|---|
| 前端網頁 | HTML／CSS／JavaScript（單一檔案 `index.html`），部署在 GitHub Pages | ✅ 完成 |
| AI Skills | 6 個 `skills/*/SKILL.md`，網頁開啟時讀取其中的提示詞 | ✅ 完成，已用真實金鑰測試 |
| AI 模型 | Google Gemini API（自動選用可用的 Flash 模型，支援圖片輸入與 JSON 輸出） | ✅ 完成 |
| 語音輸入 | 瀏覽器內建 Web Speech API | ✅ 完成 |
| 資料儲存 | Google 試算表（全組共用）；未連線時存在瀏覽器（localStorage） | ✅ 完成，已部署 |
| 後台 API | Google Apps Script（`apps-script/Code.gs`）：讀取學生名單、事件類型、紀錄；新增、刪除紀錄；通行碼保護 | ✅ 完成，已部署 |
| 圖形（SVG） | 系統動力學因果迴路圖、[系統完整機制圖](showcase/mechanism.svg)、簡報裡的像素人物與動畫都以 SVG 繪製 | ✅ 完成 |

### Skill 格式

6 個 Skill 都依照 [Agent Skills 標準](https://agentskills.io/specification)（Anthropic 在 [anthropics/skills](https://github.com/anthropics/skills) 公開的格式）撰寫：

- 每個 Skill 是一個資料夾，裡面有 `SKILL.md`；資料夾名稱和 `name` 欄位相同（例如 `event-polish`）
- `SKILL.md` 開頭的 YAML 寫 `name`、`description`（做什麼、什麼時候用），負責組員寫在 `metadata.author`
- 內文有「使用步驟」與「共用規則」，所以同一份 Skill **也能單獨上傳到 Claude 使用**（Claude → 設定 → Capabilities → Skills，把資料夾壓成 zip 上傳）

### Skill 如何整合進 Web App

1. 每個 Skill 在 Web App 使用的提示詞，寫在 `SKILL.md`「Web App 使用的提示詞」段落的 `` ```prompt `` 區塊中，`{{變數}}` 由程式填入（例如 `{{TEXT}}` 是老師的描述）
2. 網頁開啟時讀取 6 個 SKILL.md；**修改 SKILL.md 就能調整 AI 行為，不用改程式**
3. 直接雙擊打開 `index.html`（瀏覽器不允許讀取其他檔案）時，自動改用 `index.html` 內建的備用提示詞，功能不受影響
4. Skill 可以組合：拍照時，Skill 2 的指示會加進 Skill 3 的提示詞，一次完成辨識與分類

> 修改提示詞時，請同時更新 SKILL.md 和 `index.html` 裡 `SKILLS` 的備用內容。

## 六、功能與畫面

### 1. 快速記錄（Skill 1、2、3）
選學生 → 選事件類型（可交給 AI 判斷）→ 用拍照、語音或打字描述 → AI 整理成正式文字 → 老師確認後送出。

![快速記錄](docs/screenshots/01-快速記錄.png)

手機畫面（實際使用情境）：

<img src="docs/screenshots/07-手機畫面.png" width="320" alt="手機畫面">

### 2. 紀錄列表
依學生、事件篩選，保留 AI 整理後的文字與原始輸入，可刪除；每筆紀錄可按「✉ 擬家長訊息」產生給家長的訊息草稿（Skill 6）。

![紀錄列表](docs/screenshots/02-紀錄列表.png)

### 3. 產生正式紀錄（Skill 4）
選取學生與日期，自動整理成輔導紀錄；AI 撰寫「教師觀察與後續輔導建議」，可直接修改、複製或列印。

![產生正式紀錄](docs/screenshots/03-產生正式紀錄.png)

### 4. 統計與 AI 班級觀察摘要（Skill 5）
事件類型、最常發生的節次、紀錄最多的學生、處理方式；AI 依統計數據寫出班級經營建議，並可展開查看實際送給 AI 的資料。

![統計](docs/screenshots/04-統計與Skill5.png)

### 5. 🧩 Skills 一覽
列出 6 個 Skill 的功能、負責組員、使用位置，以及是否已從 SKILL.md 載入。

![Skills 一覽](docs/screenshots/05-Skills一覽.png)

### 6. 設定（資料儲存與 AI）
- **資料儲存**：輸入後台網址與通行碼，連線全組共用的 Google 試算表（設定方式見 [後台設定說明](docs/後台設定說明.md)）
- **AI 設定**：貼上 Gemini API 金鑰（只存在自己的瀏覽器）。沒有金鑰時，快速記錄會改用關鍵字規則判斷欄位

![設定](docs/screenshots/06-設定.png)

## 七、AI 實測結果

每位組員都用真實的 Gemini 金鑰測試自己的 Skill（只用虛構資料），完整的測試題目、結果與評語寫在各自的 SKILL.md。

### Skill 1：事件文字潤飾（吳羿潔）
測試 3 句老師的口語描述，AI 都能改寫成以「該生」開頭、包含經過與處理的正式紀錄。→ [測試結果](skills/event-polish/SKILL.md)

<img width="1160" height="607" alt="messageImage_1796816927877" src="https://github.com/user-attachments/assets/ec01b8e8-7835-4800-b0bf-ed0c357472e3" />

### Skill 2：照片／手寫便條辨識（陳柏帆）
測試手寫便條、聯絡簿照片，AI 能辨識內容並填入欄位；照片和老師的文字不一致時，以老師的文字為準。→ [測試結果](skills/photo-reading/SKILL.md)

<img src="skills/photo-reading/1.png" width="600" alt="Skill 2 實測：上傳手寫便條「國語作業未交，請家長協助」，AI 選好未交作業、聯絡家長並寫出正式紀錄">

### Skill 3：事件分類與欄位擷取（柯旻儀）
測試 5 句老師的口語描述，事件類型 5 題全對。實測發現的問題（時段沒轉成節次、潤飾時加上評價或細節）修改提示詞後重測已改善。→ [測試結果](skills/event-classify/SKILL.md)

![Skill 3 實測：AI 自動選好事件類型、處理方式、節次並潤飾文字](docs/screenshots/skill3/測試1重測-整理結果.png)

### Skill 4：輔導紀錄撰寫（王奕婷）
以兩週紀錄測試時，AI 歸納出同儕衝突與上課講話兩種類型，並提出 3 點後續輔導建議；只有 1 筆紀錄時，AI 寫出「目前為單次紀錄，後續將持續觀察」，沒有過度推測。→ [測試結果](skills/counseling-report/SKILL.md)

<img src="skills/counseling-report/1.jpg" width="49%" alt="Skill 4 實測：兩週紀錄的教師觀察與建議"> <img src="skills/counseling-report/2.jpg" width="49%" alt="Skill 4 實測：只有 1 筆紀錄時不過度推測">

### Skill 5：班級行為數據分析（林姿宇）
新增 5 筆第五節講話後，AI 有提到近 7 天的變化。用試算表中只有 8 筆的紀錄測試時，格式、數字、座號都正確，但會把結論講得太大（只有 8 筆就說「高度集中」）、建議中硬套次數；已修改提示詞，資料少於 20 筆時改為說明「只是初步觀察」。→ [測試結果](skills/class-insight/SKILL.md)

<img src="skills/class-insight/1.png" width="600" alt="Skill 5 實測：8 筆紀錄時的班級觀察摘要（修改提示詞前）">

### Skill 6：家長聯繫訊息撰寫（柯旻儀）
測試「長期未交作業」與「早上遲到、趴著睡、叫了沒回應」兩筆紀錄，AI 都依「問候 → 事件與處理 → 請家長配合 → 共同關心」寫出 4 句訊息，學生改稱「孩子」、不指責。老師主觀的「最近怪怪的」沒有被寫成對孩子的判斷，而是請家長留意作息與精神狀態。待改進：請家長配合的事情有時較空泛。→ [測試結果](skills/parent-message/SKILL.md)

<img src="skills/parent-message/1.png" width="600" alt="Skill 6 實測：未交作業與遲到兩筆紀錄的家長訊息草稿（學生姓名為虛構）">

## 八、老師試用回饋

請 **6 位現職國小老師**用假資料試用系統（記錄 1～2 件事、看 AI 整理結果與產出），再填 8 題量表（1＝非常不同意、5＝非常同意）。每個假設對應兩題，平均 4 分以上視為支持。試用說明與問卷題目見 [老師試用說明與問卷](docs/老師試用說明與問卷.md)。

| 假設 | 題目 | 平均 | 結果 |
|---|---|---|---|
| H1 更省時 | 比平常寫紀錄更快（4.17）、減輕寫紀錄的負擔（4.33） | 4.25 | 支持 |
| H2 AI 寫得對 | 紀錄內容正確（4.17）、只需要改一點或不用改（4.33） | 4.25 | 支持 |
| H3 理論有幫助 | 輔導建議清楚、做得到（4.17）、家長訊息語氣合適（4.17） | 4.17 | 支持 |
| H4 老師願意用 | 系統很容易使用（5.00）、願意在班上使用（5.00） | 5.00 | 支持 |

- 整體平均 4.42，4 個假設都有初步支持；「容易使用」與「願意使用」6 位老師都給 5 分。
- 第 2、4、5 題各有 1 位老師給 3 分，「AI 寫的紀錄只需要改一點」分數最分散（3～5 分）。
- 開放題回饋：總結性的評語非常實用；重大行為事件需要補充細節時，建議用平鋪直述的文字。→ 之後可調整 Skill 1，讓重大事件的描述保留老師原本的事實敘述，不要潤飾得太正式。
- 限制：人數只有 6 位、使用假資料、試用時間短，只能當作初步結果。

## 九、隱私原則

- 展示用的學生姓名皆為虛構
- 送給 AI 前會自動移除學生姓名，AI 只看到「該生」；照片只用來辨識，不會儲存
- Skill 5 只送出統計數字與座號，不含姓名與事件原文
- AI 整理的文字一律由老師確認後才送出
- API 金鑰只存在使用者自己的瀏覽器，**不可放進 GitHub**
- 後台網址與通行碼不寫在程式裡，只存在使用者自己的瀏覽器；通行碼設定在 Apps Script 的指令碼屬性，**不可放進 GitHub**
- Google 試算表只分享給組員，不公開
- Gemini 免費方案的內容可能被 Google 用於改進產品，因此只能使用假資料；正式使用需改用付費方案或學校核可的服務

## 檔案說明

```
├── index.html                    網頁本體（所有畫面與程式）
├── skills/                       6 個 AI Skill（每位組員至少一個）
│   ├── event-polish/SKILL.md        Skill 1：事件文字潤飾
│   ├── photo-reading/SKILL.md       Skill 2：照片／手寫便條辨識
│   ├── event-classify/SKILL.md      Skill 3：事件分類與欄位擷取
│   ├── counseling-report/SKILL.md   Skill 4：輔導紀錄撰寫
│   ├── class-insight/SKILL.md       Skill 5：班級行為數據分析
│   └── parent-message/SKILL.md      Skill 6：家長聯繫訊息撰寫
├── showcase/                     網頁版簡報
├── apps-script/Code.gs           後台程式（貼到 Google 試算表的 Apps Script，設定方式見 docs/後台設定說明.md）
└── docs/
    ├── screenshots/              畫面截圖
    ├── survey/                    問卷統計圖
    ├── 任務清單.md                複製到 GitHub Issues 用
    ├── 後台設定說明.md            建立試算表、部署後台的步驟
    ├── 老師試用說明與問卷.md      給試用老師的說明、假事件與 8 題量表
    └── 試算表範本.xlsx            後台試算表：學生名單、事件類型、事件紀錄
```

## 開發進度

- [x] 建立 Repo 與分工
- [x] 前端展示版：快速記錄、紀錄列表、正式紀錄、統計
- [x] 語音輸入
- [x] AI 整理文字、照片辨識、撰寫教師觀察
- [x] 拆分成 6 個 Skill（SKILL.md），整合進 Web App（含 Skill 5 班級觀察摘要、Skill 6 家長聯繫訊息）
- [x] 畫面截圖
- [x] 填上每個 Skill 的負責組員
- [x] 用真實金鑰測試 6 個 Skill，把結果填進各 SKILL.md 的測試表格
- [x] 老師試用與回饋問卷（6 位現職老師）
- [x] 確認 GitHub Pages 網址可以開啟
- [x] 問卷統計圖
- [x] 補上理論參考文獻
- [x] 完成 Apps Script 後台程式與前端串接（`Code.gs`、`index.html`）
- [x] 依 [後台設定說明](docs/後台設定說明.md) 建立 Google 試算表並部署（柯旻儀）
- [x] 手機實測與修正
