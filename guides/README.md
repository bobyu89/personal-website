# 兩份單一 HTML 攻略

| 攻略 | 網址 | 產生指令 | 內容 |
|---|---|---|---|
| Grok Bot 全方位攻略 | `/grok-bot/` | `python3 guides/build_grok.py` | `data/grok-bot/` |
| 國外高手怎麼用 Claude | `/claude-experts/` | `python3 guides/build_experts.py` | `data/claude-experts/` |

網站讀的是 `public/grok-bot/index.html` 和 `public/claude-experts/index.html`，這兩個檔案由程式產生，**不要直接改**。改 `guides/` 裡的檔案，再重新產生。兩份共用外觀、插圖和字型。

## 改哪裡

| 想改什麼 | 改這個 |
|---|---|
| 顏色、字級、間距、版面 | `style.css`。顏色和字型變數在最上面 |
| 插圖 | `art/`。同檔名換掉就好（webp）。Grok Bot 哪一章用哪張圖，寫在 `build_grok.py` 的 `ART`、`THUMB`；國外高手寫在 `data/claude-experts/main.json` 的 `cats` |
| 字型 | `fonts/`。產生時只留用到的字，檔案才不會太大 |
| 頁面結構 | `build_grok.py`、`build_experts.py`，共用零件在 `lib.py` |
| 互動（換頁、打勾、複製、搜尋） | `app.js` |

只想讓其中一份長得不一樣：`body` 上有 `data-key`，Grok Bot 是 `grok-bot-guide`，國外高手是 `claude-experts`，在 `style.css` 用它分開寫。

## 產生和檢查

需要 Python 3 和兩個套件：

```bash
pip install fonttools brotli
```

產生：

```bash
python3 guides/build_grok.py && python3 guides/build_experts.py
```

檢查每一頁（四種尺寸，含手機直式）：

```bash
node guides/check.cjs public/grok-bot/index.html && node guides/check.cjs public/claude-experts/index.html
```

`npm run check:mobile` 只會看到這兩份攻略的首頁，內頁要靠上面這個檢查。

每個 HTML 約 3 到 5 MB，風格調到滿意再重新產生、提交一次，不要每改一點就提交。

## 請保留

- 文字、數字、按鈕名稱和來源連結不要改。內容有查證日期和來源，按鈕的英文名稱（例如 `Allow once`）是照官方文件寫的。
- 手機直著看不能左右捲動，按鈕至少 44px 高。
- 不連外部網路：字型和圖片都放進 HTML，下載後沒有網路也能看。
- `data-step`、`data-tags`、`data-art`、`class="cp"` 和每頁的 `id` 是互動用的，改名會壞掉。
- Grok Bot 的畫面是用 HTML 畫的，不是真的截圖，「示意圖」三個字要留著。

## 換成真的截圖（Grok Bot）

`截圖清單.md` 列出每一張要拍什麼。圖片放進 `shots/`，再到 `data/grok-bot/chNN.json` 把那一張的 `ui` 換成 `"img": "檔名.png"`。拍之前先蓋掉姓名、信箱、病人和學生資料。
