# Handoff 2：用 ZotMax 0.42.1 重截兩張圖（＋可選的 Mac 截圖）

給在 Bob 自己電腦上幫忙截圖的 AI 助理（Claude、Grok 都可以）。需要能操作 Bob 電腦上的 Zotero、Obsidian 和瀏覽器。第一輪截圖（`HANDOFF.md`）是用 ZotMax 0.39.0 截的，後來修了兩個地方，畫面跟著變了，要用新版重截。

**你只負責截圖和記錄。** 標註、裁切、放進網站，雲端那邊會做。截圖規則跟 `HANDOFF.md` 一樣：PNG、不加標註、繁體中文介面、遮掉 API key、email、帳號名稱、付款資訊，不出現病人資料。

---

## 先做

1. 把 ZotMax 更新到 **0.42.1 以上**：Zotero › 工具 › 附加元件，右上角齒輪 › 檢查更新；或到 ZotMax 的 GitHub Releases 下載 `zotero-bridge-0.42.1.xpi` 重新安裝
2. 在 附加元件 清單確認 ZotMax 的版本號

## 要截的兩張

| 檔名 | 畫面 | 要看得到 |
|---|---|---|
| `zm-41-menu-0421.png` | 在「AI課程截圖」分類裡的一篇文獻上按右鍵 › ZotMax 子選單，滑鼠停在第一項 | 第一項的名稱是 **「同步（沒有 AI 筆記才產生）」**（舊版是「同步到 Notion + Obsidian…」） |
| `zm-42-wiz6-0421.png` | 重新打開設定精靈（快速指令搜「設定精靈」），一路按「下一步」到第 6 步「設定好了」 | 下方「目前的設定」三行**完整入鏡**，第三行是 **「AI：OpenRouter」**（舊版會錯寫成 Claude） |

第 2 張的注意事項：
- 精靈每一步按「下一步」都會照目前的選擇重新存一次，所以第 3 步要確認仍是 Obsidian、vault 仍是「研究筆記」；第 4 步維持 OpenRouter，key 欄留空、沿用已存的那一把（畫面會寫「已經存了一組 OpenRouter 的 key；留空就沿用」），按「儲存並繼續」
- 第 5 步按「略過」，不用再同步
- 這台電腦之前接過 Notion，所以「筆記」那一行可能顯示「Obsidian + Notion」。沒關係，照實截，在 notes 裡寫一句就好

## 可選：Mac 截圖（有 Mac 才做）

學員有一部分用 Mac，目前教材只有 Windows 截圖。有 Mac 的話，請補下面幾張：

| 檔名 | 畫面 |
|---|---|
| `mac-01-obsidian-picker.png` | Obsidian 建立儲存庫按「瀏覽」後的 Finder 視窗，左邊選「文件」 |
| `mac-02-zotero-plugins.png` | 螢幕最上方的 Zotero 選單列：工具（Tools）展開，看得到「附加元件（Plugins）」 |
| `mac-03-zotero-settings.png` | 螢幕最上方 Zotero › 設定（Settings）› ZotMax › AI 分頁 |
| `mac-04-palette.png` | 按 `⇧⌘P` 打開的 ZotMax 快速指令，輸入「設定精靈」 |

## 另外寫一份 `notes.md`

1. ZotMax、Zotero、Obsidian 的版本號；作業系統
2. 右鍵選單 ZotMax 子選單**每一項的文字**（照畫面一字不差，0.42.x 可能多了新項目）
3. 第 6 步「目前的設定」三行的原文
4. 有 Mac 截圖的話：Mac 跟 Windows 不一樣的按鈕名稱或位置（例如 Finder 的確認按鈕叫什麼）

## 交回來的方式

全部放進 `obsidian-shots-raw-2/`，再檢查一次沒有完整的 key、email、付款資訊，打包成 `obsidian-shots-raw-2.zip`，請 Bob 上傳到雲端的對話。**不要 commit 到 repo。**
