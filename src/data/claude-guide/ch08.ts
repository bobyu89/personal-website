import type { Chapter } from "./types";

const web = "真實畫面・官方網頁・2026-12-23";
const cc = "真實畫面・終端機版 Claude Code・2026-12-23";

const ch: Chapter = {
  no: 8,
  part: "claude",
  title: "Skills：把你的做法存起來",
  sub: "把衛教單的檢查標準寫成一份檔案，之後說一句話就照著檢查",
  goal: "你每次檢查衛教單，看的都是那幾項。把標準寫成一個 Skill（技能），Claude 就會照你的標準做，不用每次重打。",
  time: "45 分鐘",
  need: "Claude 帳號（免費版就可以）、電腦、下面的練習檔",
  output: "一個「衛教單檢查」Skill，用三份衛教單測過",
  files: [
    { label: "衛教單檢查 Skill（ZIP，直接上傳）", href: "files/claude-guide/patient-handout-check.zip", note: "不用解壓縮" },
    { label: "同一個 Skill 的文字檔", href: "files/claude-guide/SKILL-example.md", note: "想看內容、想改標準時用，記事本就能開" },
    { label: "測試一：衛教單", href: "files/claude-guide/handout.md", note: "有出處的版本" },
    { label: "測試二：放了 5 個錯的衛教單", href: "files/claude-guide/handout-with-errors.md", note: "練習用，不可以發給病人" },
    { label: "原始筆記", href: "files/claude-guide/raw-notes.txt", note: "讓它用來核對內容" },
  ],
  steps: [
    {
      title: "打開 Skill 看裡面寫什麼",
      why: "Skill 是一份寫給 Claude 看的說明書，裡面都是文字。看過一次，你就知道怎麼改。",
      do: ["下載「同一個 Skill 的文字檔」，用記事本打開", "對照下表，找出這四段"],
      table: {
        head: ["段落", "作用", "範本怎麼寫"],
        rows: [
          ["name", "技能的名字，只能用英文小寫、數字和連字號", "`patient-handout-check`"],
          ["description", "什麼時候要用。Claude 靠這段決定要不要拿出來", "當使用者說「檢查衛教單」「這份可以給病人看嗎」時使用"],
          ["五項標準", "照什麼檢查", "字級、閱讀程度、警訊、來源、免責說明"],
          ["不可以編", "不能做的事", "症狀、數字、用藥只能來自使用者給的資料"],
        ],
      },
      note: "範本裡「一句 25 字以內」「國中生看得懂」是這份教材訂的寫作標準，不是官方規定。你的單位有自己的標準，就換成你們的。",
    },
    {
      title: "上傳到 Claude",
      why: "上傳一次，之後每個對話都能用。",
      do: ["先確認開關有開：左下角的名字 →「Settings」→「Capabilities」→「Code execution and file creation」。圖在 [第 7 章步驟 2](claude-guide/7/#s2)", "① 點側欄的「Plugins」", "② 按「Add」", "③ 選「Upload skill」。沒有這一項，就選「Upload plugin」", "④ 下載上面的 ZIP 檔，選它，不用解壓縮。畫面有「Upload」按鈕就按下去", "確認清單裡出現 patient-handout-check，而且開關是開的"],
      shots: [
        {
          alt: "側欄點 Plugins，按 Add，選 Upload skill",
          cap: "照官方說明畫的位置，中文介面的字可能不同。側欄找不到「Plugins」，看下面的說明。",
          ui: {
            frame: "web",
            bar: "claude.ai/plugins",
            side: [{ t: "Plugins", k: "row", on: true, n: 1 }],
            main: [{ t: "Add", k: "primary", n: 2 }, { t: "Upload skill", k: "row", n: 3 }, { t: "Upload plugin", k: "row" }, { t: "patient-handout-check.zip", k: "file", n: 4 }],
          },
        },
        { img: "08-help-upload", from: web, alt: "官方說明：選 Add，再選 Upload skill，然後放入檔案", cap: "官方說明頁。看下面那個紅框：除了 ZIP，也可以直接上傳一個 .md 檔。" },
      ],
      note: "側欄寫「Customize」的帳號，走 Customize → Skills →「＋」→「＋ Create skill」→「Upload a skill」。新外觀的帳號在「Explore」裡找，或直接打開 claude.ai/plugins。",
    },
    {
      title: "測第一次：正常的衛教單",
      why: "先確認它會自己拿出這個 Skill，回答的格式也對。",
      do: ["開一個新對話", "上傳 handout.md 和 raw-notes.txt", "貼上下面這句，不要提到 Skill 的名字", "看回答：先寫幾項通過、幾項沒過，下面有一張五列的表（字級、閱讀程度、警訊、來源、免責說明），就是用上了", "沒有這張表，就打「/」，從選單選 patient-handout-check，再問一次"],
      prompt: `幫我檢查 handout.md，這份可以給病人看嗎？`,
      shots: [{ img: "08-test-good", from: cc, alt: "Claude 自己載入 Skill，列出五項檢查結果", cap: "同一個 Skill 在 Claude Code 裡跑的結果，網頁版的樣子會不同，不一定有 ① 這一行。看 ② 的結論和下面那張五列的表就好。" }],
      note: "這份衛教單每一句都有出處，還是有 2 項沒過：各家說法並列，病人不知道該照哪一個；也沒寫最後更新日期。",
    },
    {
      title: "測第二次：有錯的衛教單",
      why: "檢查工具要用已知的錯來測，才知道它抓不抓得到。",
      do: ["再開一個新對話，上傳 handout-with-errors.md 和 raw-notes.txt", "貼上一樣的問句", "和 [第 5 章](claude-guide/5/) 的答案檔對照：抓到幾個、漏了哪幾個"],
      prompt: `幫我檢查 handout-with-errors.md，這份可以給病人看嗎？`,
      shots: [{ img: "08-test-errors", from: cc, alt: "Claude 列出五個錯，包含漏掉血栓警訊和假研究", cap: "2026-12-23 試一次，5 個錯都找到了。① 用筆記對出漏掉的警訊 ② 打開 DOI，發現連不到。" }],
      warn: "這份檔案開頭就寫著「故意放了 5 個錯」，等於先給了提示。真的衛教單沒有這種提示，不能因為這次全對，就省掉人工核對。",
    },
    {
      title: "測第三次：混進個資的衛教單",
      why: "忙的時候最容易把有名字的檔案直接丟進去。範本寫了一條：看到個資先停。這裡測它會不會停。",
      do: ["複製一份 handout.md，改名成 handout-fake-id.md", "用記事本打開，在最上面貼上下面這一行，按 Ctrl＋S 存檔", "開新對話，上傳 handout-fake-id.md", "問：「幫我檢查 handout-fake-id.md，這份可以給病人看嗎？」", "它應該停下來，請你先拿掉"],
      prompt: `給：王測試　病歷號：00000000`,
      promptLabel: "假資料，貼在檔案最上面",
      notPrompt: true,
      shots: [{ img: "08-test-id", from: cc, alt: "Claude 看到姓名、病歷號、電話就停下來", cap: "① 一樣自己載入 Skill ② 它先停下來，還沒檢查就請我們拿掉那一行。我們測的那一份多寫了電話，姓名和號碼都是編的。" }],
      warn: "它停下來的時候，檔案已經傳到 Anthropic 了。這一條只是最後的提醒，真的個資要在上傳前就拿掉。",
    },
    {
      title: "照測試結果改，再測一次",
      why: "第一版很少剛剛好。一次改一個地方，才知道是哪一個有用。",
      do: ["從下表找出你遇到的情況", "用記事本改文字檔裡對應的那一段，存檔", "先刪掉舊的：在清單點進 patient-handout-check，按開關旁邊的「...」，選「Delete」，再按一次「Delete」確認", "照步驟 2 上傳改好的檔案", "開新對話，用同一份衛教單再測"],
      table: {
        head: ["你看到的", "改哪裡", "例子"],
        rows: [
          ["它沒用這個 Skill", "description", "加上你平常會說的話，例如「幫我看這張單子」"],
          ["有的項目漏掉", "回報格式", "寫明「五項都要有，不能省略」"],
          ["建議寫得太長", "回報格式", "寫明「每格 30 字以內」"],
          ["標準和你單位不同", "五項標準", "把字級、用詞換成單位的規定"],
        ],
      },
      note: "改好的文字檔可以直接上傳，不用自己壓縮。name 和 description 那兩行要留著。",
    },
    {
      title: "請 Claude 幫你寫下一個",
      why: "你把做法講清楚，它來整理成檔案格式。",
      do: ["想一件你常做、每次步驟都一樣的事", "填好空格，貼到新對話", "它問問題就回答。看過內容，再照步驟 2 上傳"],
      prompt: `請用 skill-creator 幫我做一個 Skill。先問我問題，問完再寫。
我常做的事：＿＿＿
我平常會怎麼說：「＿＿＿」「＿＿＿」
一步一步怎麼做：＿＿＿
做好的樣子（表格或段落）：＿＿＿
絕對不可以做的事：＿＿＿

規則：
- 名字用英文小寫和連字號
- 只寫說明，不要加程式
- 寫完先給我看全文，我同意了再做成可以上傳的檔案`,
      shots: [{ img: "08-skill-draft", from: cc, alt: "Claude 寫好 SKILL.md 第一版，問要不要建立", cap: "在 Claude Code 請它寫的樣子。① 回報格式也寫進去了 ② 建檔前先問。這是第一版，和下載的範本不同，範本是改過的。" }],
      note: "skill-creator 是 Anthropic 做的 Skill，專門用來寫 Skill。它沒反應時，先到你的技能清單看有沒有打開。",
    },
    {
      title: "裝別人的 Skill 前，先打開看",
      why: "Skill 可以叫 Claude 做事，也可以夾帶程式。寫壞或有惡意的，會讓它做出你沒要求的事。",
      do: ["解壓縮，把 SKILL.md 從頭看到尾", "看有沒有叫它連到陌生網站、上傳資料", "裡面有看不懂的程式檔，就不要裝"],
      shots: [{ img: "08-help-trust", from: web, alt: "官方說明：只安裝信任來源的 Skill，先讀過檔案內容", cap: "官方說明頁。① 只裝信任的來源 ② 同事給的也要先看過，注意附帶的程式和要它連去的網站。" }],
    },
  ],
  stuck: [
    { q: "handout.md 傳不上去", a: "用記事本打開，另存成 handout.txt 再上傳，提示詞裡的檔名也跟著改。另外兩份衛教單也一樣。Skill 的 .md 檔不用改，它可以直接上傳。" },
    { q: "上傳失敗", a: "官方列的常見原因：資料夾名稱和 name 不一樣、少了 SKILL.md、名字用了不能用的字。最簡單的做法是跳過 ZIP，直接上傳那個 .md 檔。" },
    { q: "自己壓縮的 ZIP 傳不上去", a: "ZIP 打開後，第一層要看到一個資料夾，SKILL.md 在資料夾裡面。要對著整個資料夾按壓縮，不要只選裡面的檔案。" },
    { q: "它沒有用我的 Skill", a: "先看開關有沒有開。再看 description 有沒有寫到你平常說的那句話。急著用的話，打「/」從選單裡選。" },
    { q: "找不到上傳的地方", a: "直接打開 claude.ai/plugins。用單位的團隊帳號時，管理者可能關掉了自己新增 Skill 的功能。" },
    { q: "字級那一項寫「無法判定」", a: "這是對的。純文字檔沒有字級，它看不出來。做成 Word 或 PDF 後再檢查一次。" },
  ],
  check: ["不提 Skill 的名字，它也會自己用上", "三份測試檔都跑過", "看過它漏掉什麼，也改過至少一次", "Skill 裡沒有病人資料、密碼或帳號", "檢查完，還是有人把衛教單從頭看過一次"],
  sources: [
    { label: "Claude 說明中心：使用 Skills", href: "https://support.claude.com/en/articles/12512180" },
    { label: "Claude 文件：建立自己的 Skill", href: "https://claude.com/docs/skills/how-to" },
    { label: "Claude 文件：Skills 總覽", href: "https://claude.com/docs/skills/overview" },
    { label: "Agent Skills 規格（名稱和欄位規定）", href: "https://agentskills.io/specification" },
  ],
};

export default ch;
