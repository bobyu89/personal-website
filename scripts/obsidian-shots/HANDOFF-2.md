# Handoff 2：用 ZotMax 1.0.0 重截工作坊的 ZotMax 畫面（＋可選的 Mac 截圖）

給在 Bob 自己電腦上幫忙截圖的 AI 助理（Claude、Grok 都可以）。你要能操作 Bob 電腦上的 Zotero、Obsidian 和瀏覽器。

第一輪截圖（`HANDOFF.md`）用的是 ZotMax 0.39.0。1.0.0 改了很多地方：

- 設定精靈從 6 步變成 5 步：「歡迎」和「選模式」合成一步「你主要用它做什麼？」，有三種身分可選
- 筆記位置多了「沒有 Obsidian：一般資料夾」
- 工具列按鈕改成照研究的六個階段排列

所以工作坊裡跟 ZotMax 有關的畫面要用 1.0.0 全部重截。

**你只負責截圖和記錄。** 標註、裁切、放進網站，都由雲端那邊做。截圖規則跟 `HANDOFF.md` 一樣：

- 存成 PNG，不要自己加標註
- 用繁體中文介面
- 遮掉 API key（只留開頭 `sk-or-v1-`）、email、帳號名稱、付款資訊，以及帶有合作者姓名的分類
- 不要出現病人資料
- 文獻用「AI課程截圖」分類裡的三篇示範文獻

---

## 先做

1. 確認 ZotMax 是 **1.0.0 以上**：打開 Zotero，選「工具 › 附加元件」，看 ZotMax 的版本號
2. 讓設定精靈像新安裝一樣從頭跑一次：按快速指令（Windows `Ctrl+Shift+P`、Mac `⇧⌘P`），搜尋「設定精靈」
3. 在精靈的每一步，都照下表的「選擇」操作

## 要截的畫面

| 檔名 | 畫面 | 選擇／要看得到 |
|---|---|---|
| `zm-50-installed.png` | 工具 › 附加元件，ZotMax 那一列 | 版本號 1.0.0、開關是藍色 |
| `zm-51-wiz1-identity.png` | 精靈第 1 步「歡迎使用 ZotMax：你主要用它做什麼？」 | 選 **🎓 研究生論文**；畫面下方「會打開／會關掉」的說明和兩個按鈕都要入鏡 |
| `zm-52-wiz2-notes.png` | 第 2 步「筆記要放在哪裡？」 | 選 **Obsidian**；vault 選「研究筆記」；看得到「是 Obsidian vault」那一行 |
| `zm-53-wiz3-ai.png` | 第 3 步「AI 文獻筆記（選填）」 | 選 **OpenRouter（有免費模型）**；key 欄是圓點，或顯示「已經存了一組 OpenRouter 的 key」 |
| `zm-54-wiz4-try.png` | 第 4 步「同步一篇看看」，按「同步這一篇」**之後** | 看得到「已寫入 Obsidian：…」 |
| `zm-55-wiz5-done.png` | 第 5 步「設定好了」 | 下方「目前的設定」**每一行都完整入鏡**，其中一行是「AI：OpenRouter」 |
| `zm-56-toolbar.png` | 文獻清單上方的 ZotMax 工具列按鈕，點開選單 | 看得到六個階段：1 研究問題 … 6 寫作 |
| `zm-57-menu.png` | 文獻上按右鍵，打開 ZotMax 子選單，滑鼠停在「同步（沒有 AI 筆記才產生）」 | 整個子選單 |
| `zm-58-generating.png` | 用上一張的選項產生 AI 筆記，畫面右下角出現提示 | 「AI 產生筆記中…」 |
| `zm-59-done.png` | 產生完成後的提示 | 完成幾筆、失敗幾筆 |
| `zm-60-note-top.png` | 在 Obsidian 打開剛產生的文獻筆記，上半部（用閱讀模式） | 重點卡片、一句話、PICO、評讀 |
| `zm-61-note-bottom.png` | 同一則筆記往下捲到底 | 「AI 文獻筆記」折疊區塊、「✍️ 我的筆記」 |
| `zm-62-settings-ai.png` | 設定 › ZotMax › AI 分頁 | 服務商、OpenRouter API key、模型欄 |

注意事項：
- 這台電腦之前接過 Notion。第 5 步「筆記」那一行如果寫「Obsidian + Notion」，就照實截，在 notes.md 寫一句說明
- 產生 AI 筆記時如果遇到 429（請求太多）或等超過 5 分鐘，就照實截下錯誤畫面，把錯誤訊息原文寫進 notes.md
- 1.0.0 的 AI 筆記版面如果跟舊版不同（卡片名稱、區塊順序），在 notes.md 寫清楚哪裡不同

## 可選：Mac 截圖（有 Mac 才做）

| 檔名 | 畫面 |
|---|---|
| `mac-01-obsidian-picker.png` | Obsidian 建立儲存庫時按「瀏覽」跳出的 Finder 視窗，左邊選「文件」 |
| `mac-02-zotero-plugins.png` | 螢幕最上方 Zotero 選單列的「工具（Tools）」展開，看得到「附加元件（Plugins）」 |
| `mac-03-zotero-settings.png` | 螢幕最上方 Zotero › 設定（Settings）› ZotMax › AI 分頁 |
| `mac-04-palette.png` | 按 `⇧⌘P` 打開 ZotMax 快速指令，輸入「設定精靈」 |

## 另外寫一份 `notes.md`

1. 作業系統，以及 ZotMax、Zotero、Obsidian 的版本號
2. **設定精靈每一步的字**，照畫面一字不差抄下來：標題、說明、選項名稱、按鈕文字，還有最上方「第 N 步，共 N 步」和步驟列
3. 工具列按鈕選單的**六個階段名稱**，以及每個階段底下的指令
4. 右鍵 ZotMax 子選單**每一項的文字**
5. 第 5 步「目前的設定」每一行的原文
6. AI 筆記用了哪個模型（筆記屬性 `ai_model`）、花了幾秒、有沒有出錯
7. 有截 Mac 的話：Mac 跟 Windows 在按鈕名稱、位置上的不同

## 交回來的方式

1. 全部放進 `obsidian-shots-raw-2/` 資料夾
2. 再檢查一次：裡面沒有完整的 key、email、付款資訊
3. 打包成 `obsidian-shots-raw-2.zip`，請 Bob 上傳到雲端的對話

**不要 commit 到 repo。**
