# Handoff：Obsidian 研究筆記課｜實體工作坊要補的截圖

給在 Bob 自己電腦上執行的 Claude。這份清單是雲端那邊做教材時寫的。雲端環境沒辦法登入 Bob 的 OpenRouter 帳號，也沒有 Windows，所以下面這些畫面要請你在本機實際操作、截圖。

**你只負責截圖和記錄。**標註、裁切、放進網站，雲端那邊會做。

---

## 背景（先讀）

- 課程頁：學習森林 `/workshop/obsidian/`（repo：bobyu89/personal-website，分支 `claude/zealous-gates-frz3qt`）
- 實體工作坊要帶學員一路做完：下載 → 裝 Zotero 和 ZotMax → 申請 OpenRouter API key → ZotMax 自動產生 AI 讀書筆記 → 在 Obsidian 打開。
- 只串三個工具：**Zotero、ZotMax、Obsidian**。**不用 Notion**；設定精靈問到 Notion 時，選「只用 Obsidian」或跳過。
- 學員多半用 **Windows**，請優先在 Windows 上截。只有 Mac 的話也可以，在 notes.md 註明。

## 截圖規則

1. 存成 **PNG**，不要壓縮，**不要自己加標註**（紅框、箭頭由雲端加）。
2. 顯示縮放 100%。視窗至少 1440×900，可以的話放大到全螢幕再截。
3. 軟體介面用**繁體中文**（Obsidian、Zotero、ZotMax 都有中文介面）；網站沒有中文就維持英文。
4. **一定要遮掉的東西**（用純色方塊蓋住，不要只用模糊）：
   - API key 的完整值：只留開頭 `sk-or-v1-`，後面全部蓋掉
   - Email、帳號名稱、大頭貼
   - 信用卡或付款資訊（儲值的畫面只截到按鈕和金額選項，不要進到付款表單）
5. 不要出現任何病人資料。文獻用下面三篇開放取用的示範文獻（貼 DOI 到 Zotero 魔術棒）：
   - `10.1001/jamanetworkopen.2021.38911`　Montero-Odasso 等（2021）
   - `10.1136/bmjoq-2024-003006`　Spoon 等（2024）
   - `10.1186/s12877-024-04882-w`　Xiong 等（2024）
6. 用一把**專門拿來截圖的 key**：名稱「AI課程」，有 credit limit 的話設 1 美元。截完圖請 Bob 決定要刪掉還是留著。

---

## 要截的畫面（檔名照這個）

### A. OpenRouter：註冊和建立 API key（瀏覽器）

| 檔名 | 畫面 | 要看得到 |
|---|---|---|
| `or-10-home.png` | openrouter.ai 首頁 | 右上角 Sign up／Sign in |
| `or-11-signin.png` | 登入方式選擇 | 「Continue with Google」（email 遮掉） |
| `or-12-keys.png` | API Keys 頁（左側選單或 openrouter.ai/settings/keys） | 「Create API Key」按鈕 |
| `or-13-create.png` | 建立 key 的視窗，名稱填「AI課程」 | 名稱欄、credit limit 欄（有的話）、建立按鈕 |
| `or-14-key-once.png` | key 只顯示一次的畫面 | 複製按鈕、「只顯示一次」的提示；key 只留 `sk-or-v1-` |
| `or-15-credits.png` | （可選）Credits 頁 | Add credits 按鈕、目前餘額；**不要截到付款表單** |
| `or-16-free-model.png` | Models 頁，篩選免費模型，點進一個 `:free` 模型 | 模型 ID（例如 `xxx/yyy:free`），要跟 ZotMax 裡選的同一個 |

### B. ZotMax：接上 OpenRouter，自動產生 AI 筆記（Zotero 10）

如果 ZotMax 已經設定過，可以從「ZotMax 按鈕 › 快速指令 › 設定精靈」重新打開精靈。

| 檔名 | 畫面 | 要看得到 |
|---|---|---|
| `zm-30-wiz3-obsidian.png` | 精靈第 3 步「筆記放哪裡」，只選 Obsidian | 選好的 vault 路徑、「是 Obsidian vault」的提示 |
| `zm-31-wiz4-openrouter.png` | 精靈第 4 步，服務商選 OpenRouter，key 已貼上（遮掉） | 服務商選項、key 欄位、模型選擇 |
| `zm-32-wiz5.png` | 精靈第 5 步（不管是什麼內容都截） | 整個畫面 |
| `zm-33-wiz6.png` | 精靈第 6 步／完成 | 完成按鈕 |
| `zm-34-add-doi.png` | Zotero 魔術棒貼上 DOI | 輸入框和 DOI |
| `zm-35-menu-auto.png` | 在文獻上按右鍵 › ZotMax 子選單 | **用 API key 自動產生 AI 筆記**的那個選項 |
| `zm-36-generating.png` | 產生中（進度或提示） | 進度、模型名稱（有的話） |
| `zm-37-done.png` | 產生完成的提示 | 成功訊息 |
| `zm-38-obsidian-note.png` | 在 Obsidian 打開剛產生的 AI 筆記 | 筆記上半部：研究設計、樣本數、證據等級、一句話摘要 |
| `zm-39-obsidian-note2.png` | 同一則筆記往下捲 | 主要發現、可引用句、「我的筆記」區 |
| `zm-40-settings-ai.png` | Zotero 設定 › ZotMax › AI 的設定頁 | 之後要換 key 或換模型的位置 |

### C. Windows 才有的畫面（可選，有空再截）

| 檔名 | 畫面 |
|---|---|
| `ob-10-win-vault-picker.png` | Obsidian 建立儲存庫按「瀏覽」後，Windows 的資料夾選擇視窗（選「文件」） |
| `ob-11-win-obsidian-download.png` | obsidian.md/download 的 Windows 下載按鈕 |
| `zt-10-win-installer.png` | Zotero 10 Windows 安裝程式的第一個畫面 |

---

## 另外請寫一份 `notes.md`

雲端那邊要照這份寫投影上的步驟文字。請記錄：

1. 作業系統和版本；Zotero、ZotMax、Obsidian 的版本號
2. **ZotMax 設定精靈每一步的標題和按鈕文字**，照畫面上的字一字不差抄下來（第 1 到第 6 步）
3. 右鍵選單裡 ZotMax 每一個選項的文字
4. 用了哪一個 OpenRouter 免費模型（完整 ID）
5. 產生一篇 AI 筆記大約花幾秒；有沒有遇到錯誤（例如 429 太多請求、額度用完），錯誤訊息原文
6. OpenRouter 建 key 時有哪些欄位（名稱、credit limit、到期日等）
7. 任何跟這份清單不一樣的地方（例如按鈕改名、步驟多一步）

## 交回來的方式

1. 全部 PNG 和 `notes.md` 放在同一個資料夾 `obsidian-shots-raw/`
2. 再檢查一次：**沒有完整的 API key、沒有 email、沒有付款資訊**
3. 打包成 `obsidian-shots-raw.zip`，請 Bob 上傳到雲端那個對話
4. **不要 commit 到 repo**（原始截圖和 key 都不進 repo）
