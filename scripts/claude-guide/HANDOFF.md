# Handoff：Claude 攻略要補的真實畫面（Windows）

這份是給在 Bob 電腦（Windows）上幫忙截圖的 Claude。網站上的 `/claude-guide/` 有些步驟現在用「示意圖」，或拿終端機版、官方說明頁代替，因為雲端的 Claude 不能登入 Bob 的帳號，也沒有桌面版。

**你只負責截圖和記錄**，不要自己加標註，也不要改網站。

## 規則

- 存成 PNG，檔名照下表。瀏覽器和桌面版視窗大約 1600×1000，截整個視窗
- 介面是中文或英文都照實截。每張在 `notes.md` 記下按鈕和選項的**原文**，一個字都不改，並寫 app 版本和方案
- **一定要遮掉**：名字、email、組織名稱、付款資料、驗證碼、左側的對話和專案清單
- GitHub 帳號名稱也先遮掉，這份攻略統一不露出
- 不要出現病人或學生資料。只用網站提供的練習檔
- 模式一律先切到 **Manual**。不要真的按下取消訂閱、刪除、付款
- 畫面和攻略寫的不一樣，照實截，在 `notes.md` 寫「不一樣：……」。這個比截圖還重要
- 找不到的畫面不要硬湊，寫「找不到」

練習檔在 https://bobyu89.github.io/personal-website/claude-guide/ 每一章的「這章用到的檔案」。

## 第一批：會影響教學內容，先拍

這幾項官方文件沒有寫清楚，拍到才能確定教學寫得對不對。

| 檔名 | 畫面 | 要看得到、要記下 |
|---|---|---|
| `14-desk-first-mode.png` | 第一次打開桌面版 Code 分頁，還沒動過模式 | 一開始是哪個模式 |
| `14-desk-mode-menu.png` | 桌面版的模式選單打開 | Manual、Accept edits、Plan、Auto 的原文 |
| `11-desk-open-folder.png` | Code 分頁輸入框下面那一排 | Local、Open folder… 的位置；有沒有跳出信任資料夾的詢問 |
| `12-desk-ask-read.png`、`12-desk-ask-move.png` | Manual 模式下，讀檔和搬檔前的詢問 | 同意、拒絕按鈕的原文，還有要跑的指令 |
| `14-desk-diff.png` | 改 `handout.md` 標題前的紅綠對照 | 按鈕原文 |
| `14-desk-changes.png` | 練習資料夾（不是 Git 專案）的 Changes 卡片 | 有沒有出現；沒有也要記 |
| `14-desk-rewind.png` | 滑過自己的訊息，出現的退回按鈕 | 叫什麼、能不能連檔案一起退 |
| `14-desk-plan-approve.png` | Plan 模式做完計畫後的按鈕 | 每個選項的原文，哪個會換成 Auto |
| `08-app-upload-skill.png` | Plugins 頁按 Add 之後，上傳 `patient-handout-check.zip` | 選單原文、上傳有沒有成功、清單裡的名字 |
| `08-app-skill-again.png` | 同一個 ZIP 再傳一次 | 會覆蓋，還是變成兩個同名的 |
| `10-app-schedule-confirm.png` | 請 Claude 建立每週排程後的確認卡 | 任務名稱、時間、指示、按鈕原文 |
| `06-app-project-answer.png` | 照第 6 章建好專案後問那兩題 | 回答是不是和頁面寫的一樣 |

## 第二批：把示意圖換成真圖（claude.ai）

| 檔名 | 畫面 | 要看得到 |
|---|---|---|
| `01-app-login.png` | 登入頁，email 留空 | Continue with Google、Continue with email |
| `01-app-billing.png` | Settings → Billing | 目前方案、Cancel 按鈕和下次扣款日的位置。不要按下去 |
| `02-app-model-menu.png` | 模型選單打開 | 各模型、Effort、More models、哪一級標 Default |
| `03-app-privacy.png` | 設定 → 隱私 | 模型改進開關的中文原文，開關是關的 |
| `03-app-incognito.png` | 按右上角幽靈圖示之後 | 黑色邊框、左上角的字、離開的按鈕 |
| `03-app-delete-chat.png` | 一則虛構對話的「⋮」選單 | Delete 的中文原文 |
| `04-app-home.png` | 登入後首頁 | 側欄、＋、模型名稱、傳送鈕 |
| `04-app-first-reply.png` | 上傳 `raw-notes.txt`，貼第 4 章提示詞 | Claude 先問問題 |
| `05-app-compare.png` | 上傳有錯的衛教單和 NHS PDF，貼第 5 章提示詞 | 兩個檔案、比對表 |
| `05-pubmed-doi.png` | PubMed 用 `10.1016/j.ijnurstu.2023.104471` 查 | 搜尋框、題目、PMID 36871540 |
| `06-app-files.png` | 專案的背景資訊清單、對話「···」選單 | 移除檔案的按鈕、加入專案的原文 |
| `06-app-memory.png` | 「＋」選單的「記憶」，和 Settings 裡的記憶頁 | 勾勾、Open、Delete |
| `07-app-capabilities.png` | Settings → Capabilities | 建立檔案那個開關的中文原文 |
| `07-app-docx.png`、`07-app-pptx.png` | 第 7 章做 Word、只改第 5 張簡報 | 檔案和下載按鈕 |
| `09-app-research.png` | 「＋」選單的「研究」 | 位置和打開後的樣子 |
| `10-app-schedule-list.png` | 側欄「已排程」和任務頁 | 暫停、編輯、刪除的位置 |

## 第三批：桌面版、GitHub 和其他

| 檔名 | 畫面 | 要看得到 |
|---|---|---|
| `11-desk-home.png` | 桌面版安裝、登入完成 | 主視窗和 Code 分頁 |
| `13-desk-browser.png` | Browser 窗格打開 `index.html` | 窗格，以及有沒有手機寬度可以切 |
| `15-desk-environment.png` | 右側 Environment 卡片 | Instructions、Memory |
| `16-gh-*.png` | 用攻略的 `sample-handout.html` 重做一次第 16 章 | 建 repository、上傳、Pages 設定、網址、Unpublish site |
| `16-chrome-qr.png` | 電腦版 Chrome 的「建立 QR code」 | 「下載」按鈕 |
| `17-desk-plus.png` | Code 分頁輸入框旁的「＋」 | Connectors、Plugins 的原文 |
| `17-web-code.png` | 登入後的 claude.ai/code | 選 repository、Permission mode、Create PR |
| `17-desk-remote.png` | Environment 卡片的 Remote Control 開關 | 開關，和手機 app 看到同一個對話 |
| `17-desk-schedule.png` | Scheduled 的 New task 表單 | Only on this computer、Local folder、Trigger、Create |
| `18-desk-usage.png`、`18-app-usage.png` | 桌面版用量圓環、網頁版 Settings › Usage | 位置和文字 |

## 交回來

把 PNG 和 `notes.md` 壓成 `claude-guide-raw.zip`，請 Bob 上傳到對話。雲端那邊會加紅框、換掉示意圖，並照 `notes.md` 修正文字。

雲端的做法：標註好的 PNG 放在一個資料夾，跑 `python3 scripts/claude-guide/img.py <資料夾>`，再把章節檔 `src/data/claude-guide/chNN.ts` 裡的 `ui` 換成 `img`，最後跑 `node scripts/claude-guide/check.mjs`。
