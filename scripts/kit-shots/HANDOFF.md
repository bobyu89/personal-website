# Handoff：02、04 課和 Obsidian 工作坊缺的截圖（Windows）

這份是給在 Bob 電腦（Windows）上幫忙截圖的 Claude。你要操作的東西有：記事本、檔案總管、瀏覽器、GitHub（用 Bob 的帳號）、GitHub Desktop、Obsidian，還有 claude.ai。

這些畫面雲端的 Claude 都拍不到，有兩個原因：要登入 Bob 的帳號，或是只有 Windows 才有。現在網站上這些步驟只有文字說明，截圖補上之後，雲端那邊會負責加標註、放進網站。

**你只負責截圖和記錄**，不要自己加標註，也不要改網站。

## 截圖規則

- 存成 PNG。瀏覽器視窗開到大約 1600×1000，不要全螢幕。截整個視窗，不要只截一小塊
- Windows 用繁體中文介面。GitHub 和 claude.ai 介面是什麼語言，就照實截
- **一定要遮掉**：email、密碼、驗證碼、token、付款資訊
- **claude.ai 左邊的對話清單和專案清單要遮掉，或先把側邊欄收起來**。那些是 Bob 私人的對話標題
- GitHub 使用者名稱 `bobyu89` 不用遮，它本來就是公開的
- 不要出現病人資料、學生資料
- 每拍一張，就在 `notes.md` 記下畫面上按鈕和選項的**原文**，一個字都不要改

示範用的檔案，從網站下載：

- 第一版：https://bobyu89.github.io/personal-website/files/first-tool/isbar-v1.html
- 第二版：https://bobyu89.github.io/personal-website/files/first-tool/isbar-v2.html

---

## A. 02 課第 2 天：存成 HTML 檔（Windows）

先在桌面建一個資料夾 `小工具練習`。

| 檔名 | 畫面 | 要看得到 |
|---|---|---|
| `ft-01-claude-code.png` | claude.ai 新對話。貼上下面的提示詞，等它回完 | 提示詞、AI 回的程式碼框，以及框右上角的「複製」按鈕 |
| `ft-02-claude-download.png` | 同一個對話裡，右邊打開的檔案預覽（artifact） | 下載按鈕的位置。沒有右邊預覽就跳過這張，在 notes.md 寫明 |
| `ft-03-notepad-saveas.png` | 記事本貼上程式碼後，按「檔案 › 另存新檔」 | 存到 `小工具練習`；存檔類型是「所有檔案」；檔名是 `tool-v1.html`；編碼是 UTF-8。四項都要同時入鏡 |
| `ft-04-explorer-ext.png` | 檔案總管上方的「檢視 › 顯示」選單打開 | 「副檔名」那一項 |
| `ft-05-file.png` | `小工具練習` 資料夾的內容 | `tool-v1.html` 的瀏覽器圖示和完整檔名 |
| `ft-06-opened.png` | 在檔案上按兩下，用瀏覽器打開 | 網址列是 `file:///...tool-v1.html`；勾掉兩項 |
| `ft-07-txt-mistake.png` | 故意存錯一次：存檔類型留在「文字文件」，再打開這個檔案 | 打開後看到的是程式碼，不是畫面；檔名變成 `.html.txt` |

ft-01 用這段提示詞：

```
我是護理師，想做一個網頁小工具。
誰用：白班護理師
什麼時候用：交班前
要解決的麻煩：常常漏講過敏和還沒追蹤的檢查
畫面上要有：照 ISBAR 排好、可以一項一項點的清單

請遵守：
1. 全部寫在一個 HTML 檔裡，CSS 和 JavaScript 也放在同一個檔案，不要用任何外部套件或網路上的資源。
2. 手機直著拿也要好用：字要夠大，按鈕要夠大。
3. 不要有讓人輸入病人姓名、病歷號、床號的欄位，也不要儲存或傳送任何資料。
4. 用繁體中文。
5. 先給我完整的檔案，再用三句話告訴我怎麼用。
```

## B. 02 課第 4 天：放上 GitHub Pages（Bob 的帳號）

建一個新的 public repo，名稱用 **`isbar-demo`**。上傳的檔案是 `isbar-v2.html`，上傳前先改名成 `index.html`。

| 檔名 | 畫面 | 要看得到 |
|---|---|---|
| `gh-00-signup.png` | 開一個無痕視窗，到 github.com/signup | 註冊表單的第一個畫面。表單不要填 |
| `gh-01-new-menu.png` | 登入後，按右上角的「＋」 | 下拉選單裡的「New repository」 |
| `gh-02-new-repo.png` | 建立 repo 的表單，填好之後**先不要按**建立 | 名稱 `isbar-demo`；選 Public；「Create repository」按鈕 |
| `gh-03-empty-repo.png` | 建好之後的空 repo 頁面 | 「uploading an existing file」連結 |
| `gh-04-upload.png` | 上傳頁面，`index.html` 已經拖進去 | 上傳好的檔名；綠色「Commit changes」按鈕 |
| `gh-05-settings-pages.png` | Settings › 左邊的 Pages | 「Source：Deploy from a branch」；Branch 選 `main` 和 `/ (root)`；Save 按鈕 |
| `gh-06-live.png` | 等 1–2 分鐘，重新整理 Settings › Pages | 「Your site is live at https://bobyu89.github.io/isbar-demo/」 |
| `gh-07-site.png` | 打開上面那個網址 | 網址列和交班小抄的畫面 |
| `gh-08-add-file.png` | 回到 repo 首頁，按「Add file」 | 下拉選單裡的「Upload files」（第 4 天「之後怎麼更新」那一步用的） |

`isbar-demo` 做完先留著，要不要刪等 Bob 決定。

## C. Obsidian 工作坊第 7 段：GitHub Desktop

**不要用 Bob 真正的研究 vault。** 先另外建一個測試 vault `研究筆記-測試`，放兩三則假的筆記就好。

| 檔名 | 畫面 | 要看得到 |
|---|---|---|
| `gd-01-add-local.png` | GitHub Desktop：File › Add local repository…，選 `研究筆記-測試` | 這個資料夾還不是 repository 時出現的「create a repository」連結 |
| `gd-02-create.png` | 按下那個連結後跳出的建立視窗 | 名稱、路徑、Create repository 按鈕 |
| `gd-03-publish.png` | 按「Publish repository」後跳出的視窗 | **「Keep this code private」已經勾選** |
| `gd-04-published.png` | 發布完成後 GitHub Desktop 的主畫面 | 已發布的狀態 |
| `gd-05-first-push-login.png` | 在 Obsidian 打開測試 vault，裝好 Git 外掛後第一次推送 | 跳出來的登入視窗（例如「Sign in with your browser」）。沒有跳出來的話，在 notes.md 寫「沒有跳出登入」 |

測試用的私人 repo 先留著，要不要刪等 Bob 決定。

## D. 04 課：claude.ai 的畫面

| 檔名 | 畫面 | 要看得到 |
|---|---|---|
| `cl-01-project-new.png` | 建立新的 Project 的畫面 | 名稱欄填「研究秘書（示範）」；建立按鈕 |
| `cl-02-project-instructions.png` | Project 的指示（instructions）編輯框，貼上下面那段指示 | 指示框和儲存按鈕 |
| `cl-03-project-files.png` | Project 的檔案區 | 上傳檔案的按鈕。不要上傳真的檔案 |
| `cl-04-skills.png` | 設定裡上傳 Skill 的地方 | 上傳按鈕和 Skill 開關。已經裝好的 Skill 名稱可以入鏡 |
| `cl-05-connectors.png` | 設定裡的連接器（Connectors）清單 | 每個連接器的開關。遮掉 email |
| `cl-06-pubmed.png` | 新對話，打開 PubMed 連接器後，問：「請用 PubMed 查：跌倒預防 近五年的系統性回顧，整理成表格，每篇附 DOI」 | 畫面上顯示的工具呼叫，以及回傳的表格 |

cl-02 用這段指示：

```
你是我的研究秘書。我是護理系老師，正在寫一篇文獻回顧。

語氣：繁體中文，專業但白話；醫學術語保留英文。
做事規則：
1. 回答前先看 Project 裡的檔案；檔案裡沒有的，說「檔案裡沒有」，不要猜。
2. 引用文獻一定附 DOI；不確定是否存在的文獻，不要寫出來。
3. 格式照 APA 7。
4. 結論先講，再說理由。
不能做：替我下研究結論、編造數據、改寫我的研究問題。
```

---

## 另外寫一份 `notes.md`

1. Windows 版本、瀏覽器和版本、GitHub Desktop 版本、Obsidian Git 外掛版本
2. 每一張截圖畫面上的按鈕、選項、標題**原文**。網站上的步驟會照這些字改寫，所以不要翻譯，照抄
3. 跟下面這幾點不一樣的地方：
   - 記事本另存新檔有沒有「編碼」選項、預設是什麼
   - GitHub 的建立 repo 表單和 Pages 設定，欄位名稱有沒有改過
   - 「Your site is live」實際等了幾分鐘才出現
   - claude.ai 的 Project、Skill、連接器，各在哪一層選單裡
4. 拍不到的截圖，寫原因

## 交回來的方式

1. 全部截圖和 `notes.md` 放進 `kit-shots-raw/` 資料夾
2. 再檢查一次：email、token、私人對話標題都遮好了
3. 打包成 `kit-shots-raw.zip`，請 Bob 上傳到雲端的對話

**不要 commit 到 repo。**
