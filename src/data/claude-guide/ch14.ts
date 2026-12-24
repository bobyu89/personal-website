import type { Chapter } from "./types";

const TERM = "真實畫面・終端機版 Claude Code・2026-12-23";
const DOC = "真實畫面・官方網頁・2026-12-23";

const ch: Chapter = {
  no: 14,
  part: "code",
  title: "你決定它能做什麼",
  sub: "四種模式怎麼選、它改了哪裡、改壞了怎麼退回",
  goal: "它動手前要不要先問你，由你決定。這章認識四種模式，學會看修改的地方，也知道哪些事退不回來。",
  time: "30 分鐘",
  need: "付費方案、桌面版的 Code 分頁（[第 11 章](claude-guide/11/)）、下面的練習檔。免費版沒有 Claude Code",
  output: "一份改過、又成功改回來的衛教單，和一份你看過才同意的計畫",
  files: [{ label: "腹腔鏡手術後傷口照護衛教單", href: "files/claude-guide/handout.md", note: "練習用，步驟 2 會放進「衛教網頁練習」資料夾" }],
  steps: [
    {
      title: "認識四種模式",
      why: "四種模式的差別，是它不問你就能做哪些事。",
      do: ["先記住兩個就好：平常用 **Manual**，要做大一點的事用 **Plan**"],
      table: {
        head: ["模式", "不問你就會做的事", "什麼時候用"],
        rows: [
          ["**Manual**", "只讀資料夾裡的檔案。改檔案、跑指令都先問", "新手、重要的檔案"],
          ["**Plan**", "讀檔案、跑查看用的指令、寫計畫。通常等你同意才改檔案，但官方提醒，指令還是可能改到檔案", "開始一件新的事"],
          ["**Accept edits**", "改檔案、建資料夾、搬移，**也包括刪檔**", "看過計畫，而且有備份"],
          ["**Auto**", "平常都不問，由另一個模型在背後檢查", "用熟了以後"],
        ],
      },
      shots: [
        {
          img: "14-docs-desktop-modes",
          alt: "官方說明列出桌面版的模式：Manual、Accept edits、Plan、Auto、Bypass permissions",
          cap: "這是官方說明頁。① 桌面版會記住你在每個資料夾選過的模式，Plan 除外。② Manual 會先讓你看修改內容。",
          from: DOC,
        },
      ],
      note: "清單裡還可能有 **Bypass permissions**，它幾乎什麼都不問。官方說只能用在隔離的環境，不要選。",
    },
    {
      title: "放好練習檔，切到 Manual",
      why: "終端機版現在一打開就是 Auto。桌面版一開始是哪一個，官方說明沒寫，所以每次送出前自己看一眼。",
      do: [
        "下載上面的衛教單 handout.md，放進 [第 11 章步驟 5](claude-guide/11/#s5) 建的「衛教網頁練習」資料夾。還沒建，就在「文件」裡新增一個同名的",
        "在 Code 分頁選 **Local**，用 **Open folder…** 打開這個資料夾",
        "① 按輸入框下面的模式按鈕",
        "② 選 **Manual**",
      ],
      shots: [
        {
          alt: "模式選單裡有 Manual、Accept edits、Plan、Auto",
          cap: "桌面版的位置在輸入框下面。圖裡現在是 Auto，要改成 Manual。看不到的話，按 **+**，再選 **Permission mode**。",
          ui: {
            frame: "app",
            bar: "Claude",
            main: [
              { t: "Manual", k: "row", n: 2 },
              { t: "Accept edits", k: "row" },
              { t: "Plan", k: "row" },
              { t: "Auto", k: "row", on: true },
              { t: "在這裡打字", k: "field" },
              { t: "Auto", k: "btn", n: 1, r: "現在的模式" },
            ],
          },
        },
        {
          img: "14-modes-all",
          alt: "終端機版四種模式的狀態列：auto、manual、accept edits、plan",
          cap: "四張畫面拼在一起。終端機版看最下面這行，每按一次 Shift＋Tab 換一種，順序由上到下。",
          from: TERM,
        },
      ],
      note: "快速鍵 Ctrl＋Shift＋M（Mac 是 Cmd＋Shift＋M）也能打開模式選單。選 **Cloud** 在雲端跑的時候沒有 Manual，只有 Accept edits、Plan、Auto。",
    },
    {
      title: "看懂它在問什麼，再按同意",
      why: "同意之前，你都還可以喊停。",
      do: [
        "貼上提示詞，請它改一個標題",
        "① 看紅色和綠色：紅色 `-` 是原本的，綠色 `+` 是要改成的",
        "② 沒問題就同意這一次，終端機版選 `1. Yes`。不對就選 `No`，再說你要什麼",
        "③ 看到的是英文指令，就對照下面的表",
      ],
      prompt: `把 handout.md 第一行的標題改成「腹腔鏡手術後，回家照顧傷口」。其他字都不要動。`,
      shots: [
        {
          img: "12-ask-edit",
          alt: "修改檔案前的詢問，看得到紅綠對照和三個選項",
          cap: "改檔案前的詢問。圖裡是另一個練習檔。② 選第 1 個。選第 2 個會換成 Accept edits，後面就不問了。",
          from: TERM,
        },
        {
          img: "14-ask-before-command",
          alt: "跑指令前的詢問，指令是把常見問題.txt 改名",
          cap: "跑指令前的詢問。③ 這行 `mv` 是把「常見問題.txt」改名成「病人常問.txt」。④ 它為什麼要問：這個指令會改到哪些檔，沒辦法先檢查。② 選這個，只同意這一次。",
          from: TERM,
        },
      ],
      table: {
        cap: "常見的檔案指令。Windows 通常用 PowerShell",
        head: ["意思", "Mac", "Windows"],
        rows: [
          ["建資料夾", "`mkdir`", "`New-Item`"],
          ["搬移或改名", "`mv`", "`Move-Item`、`Rename-Item`"],
          ["複製", "`cp`", "`Copy-Item`"],
          ["**刪除**，不會進資源回收筒", "`rm`", "`Remove-Item`"],
        ],
      },
      note: "刪檔的詢問和其他指令長得一樣，沒有特別的警告。看不懂就選 No，請它用中文說明。",
    },
    {
      title: "看它改了哪裡",
      do: [
        "桌面版：按 **Changes** 卡片裡的數字，例如 `+1 -1`，意思是加 1 行、刪 1 行。快速鍵是 Ctrl＋Shift＋D，Mac 是 Cmd＋Shift＋D",
        "終端機版：直接看對話裡的紅色和綠色",
        "① 確認只動了你說的那一行",
        "② 讀完它最後的說明，它有時會提醒你漏掉的事",
        "想改其中一行，就直接用說的，寫出是哪一句",
      ],
      shots: [
        {
          img: "14-diff",
          alt: "修改結果：紅色是舊句子，綠色是新句子，下面有一段提醒",
          cap: "圖裡是另一份虛構的膝蓋手術衛教單。② 它提醒：改完以後，就醫警訊只剩一項。",
          from: TERM,
        },
        {
          img: "14-docs-diff-view",
          alt: "官方說明：按 Changes 卡片裡的行數，就能打開修改畫面",
          cap: "官方說明頁。紅框寫的是：按 Changes 卡片裡的行數，就會打開修改畫面。",
          from: DOC,
        },
      ],
    },
    {
      title: "請它改回去",
      why: "趁檔案不重要，先練一次退回。",
      do: [
        "桌面版：貼上提示詞，請它改回來",
        "打開 handout.md（Windows 用記事本，Mac 用文字編輯），看標題有沒有回到原本的「腹腔鏡手術後，回家怎麼照顧傷口」",
        "終端機版還可以輸入 `/rewind`，選要回到哪一句話以前（像圖上的 ①），再選 ③ `Restore code`（只還原檔案）",
      ],
      prompt: `把剛剛對 handout.md 的修改改回去。做完告訴我，改回了哪一行。`,
      shots: [
        {
          img: "14-rewind-list",
          alt: "rewind 清單，一筆寫 +1 -1，另一筆寫 Code changes unknown",
          cap: "`/rewind` 的清單。① 有寫檔名和行數，救得回來。② 寫 Code changes unknown，是用指令改的，救不回來。",
          from: TERM,
        },
        {
          img: "14-rewind-options",
          alt: "rewind 的選項，框出 Restore code 和下面的警告",
          cap: "③ 只還原檔案，對話留著。④ 警告：檔案會整份回到以前，你後來自己改的也會不見。",
          from: TERM,
        },
      ],
      note: "桌面版的退回按鈕叫什麼，官方說明頁沒有寫，所以這裡用說的。",
    },
    {
      title: "記住哪些救不回來",
      why: "這些要靠事前備份。",
      do: [
        "動手前，自己先複製一份資料夾",
        "整批改名、搬移以後，請它寫一份改名紀錄（做法在 [第 12 章步驟 7](claude-guide/12/#s7)）",
        "每做好一版，請它另存一份，例如 `handout-v1.md`",
      ],
      table: {
        cap: "我們在 2026-12-23 用終端機版各試一次 /rewind",
        head: ["它做了什麼", "倒回之後"],
        rows: [
          ["用編輯工具改一句字", "內容回來了"],
          ["用指令改 5 個檔名", "5 個都沒回來"],
          ["用指令刪 1 個檔", "沒回來"],
          ["先改內容，再用指令改名", "舊檔名回來了，新檔名也還在，變成兩個檔"],
        ],
      },
      shots: [
        {
          img: "12-auto-delete",
          alt: "Auto 模式下，它直接用 rm 刪掉重複的檔案",
          cap: "在 Auto 模式請它刪檔，它沒有再問，直接刪了。看上面的紅框，它自己也說不會進資源回收筒。這張和下一張，用的是第 12 章的練習檔。",
          from: TERM,
        },
        {
          img: "12-rewind-forgets",
          alt: "倒回對話後，它說自己沒有刪除過任何檔案",
          cap: "倒回以後再問它，它說自己沒刪過檔，也不知道是誰刪的。那個檔其實是它刪的。",
          from: TERM,
        },
      ],
      warn: "倒回對話，它會連自己做過的事一起忘記。檔案不見時，不要只聽它說，去看你的備份。",
    },
    {
      title: "做大一點的事，先用 Plan 看計畫",
      why: "計畫不對，改一句話就好，不用收拾檔案。",
      do: [
        "模式切到 **Plan**，貼上提示詞",
        "讀計畫：會建立或修改哪些檔案，哪些不動",
        "先不要按 Enter。游標一開始停在 ① 那一項，選了會換成 Auto",
        "計畫可以，就按向下鍵移到 ② **Yes, manually approve edits**，再按 Enter。之後每次修改還是先問你",
        "計畫不對，選 ③ 那一項，打字告訴它要改什麼",
      ],
      prompt: `把 handout.md 改寫成國中生看得懂的版本，另存成 handout-easy.md，原本的檔不要動。
先給我計畫：會讀哪些檔、會建立或修改哪些檔、哪些檔不動。
只用 handout.md 裡有的內容，【依你的醫療團隊指示】和來源編號要保留。`,
      shots: [
        {
          img: "14-plan",
          alt: "計畫內容，框出另存新檔、其他檔案都不動",
          cap: "計畫的樣子（另一份練習檔）。紅框這句最重要：它要存成新檔，原本的不動。",
          from: TERM,
        },
        {
          img: "14-plan-choose",
          alt: "計畫的三個選項：用 auto mode、手動同意、告訴 Claude 要改什麼",
          cap: "同意計畫的三個選項。新手選 ② 這一項。桌面版的按鈕文字可能不同，選「手動同意修改」的那一個。",
          from: TERM,
        },
      ],
      note: "做網頁時怎麼用 Plan，在 [第 13 章](claude-guide/13/)。",
    },
  ],
  stuck: [
    { q: "不小心選到「switch to auto mode」或「accept edits」", a: "再把模式切回 **Manual** 就好。已經同意的那一次會做完，記得看它改了什麼。" },
    { q: "切到 Manual 了，它還是沒問就做事", a: "讀資料夾裡的檔案不會問，這是正常的。改檔案沒問，就再看一次現在的模式。" },
    { q: "我寫了「改檔案前先問我」，它還是直接改", a: "我們在 Auto 模式試了兩次小修改，兩次都直接改。寫下來的規則是提醒，擋不住它。要它每次都問，就用 **Manual**。" },
    { q: "Auto 是灰色的，或根本沒有", a: "可能是選到的模型不支援、Claude 太舊，或單位把它關掉了。新手用不到，不用處理。" },
    { q: "/rewind 裡沒有 Restore code", a: "代表那一步沒有它能還原的檔案，通常是用指令改的。改用備份或改名紀錄。" },
    { q: "桌面版找不到 Changes 卡片", a: "按視窗上方的 **Show session rail** 或 **Activity panel**，把右邊的面板打開。還是沒有，就直接問它：「你剛剛改了哪個檔、哪一行？」" },
  ],
  check: ["說得出 Manual 和 Accept edits 差在哪", "每次送出前，看一眼現在的模式", "handout.md 的標題已經改回原本的樣子", "知道用指令刪掉的檔案，`/rewind` 救不回來"],
  sources: [
    { label: "Claude Code 官方文件：權限模式", href: "https://code.claude.com/docs/en/permission-modes" },
    { label: "Claude Code 官方文件：桌面版的模式和看修改", href: "https://code.claude.com/docs/en/desktop" },
    { label: "Claude Code 官方文件：還原點和 /rewind 的限制", href: "https://code.claude.com/docs/en/checkpointing" },
  ],
};

export default ch;
