import type { Chapter } from "./types";

const term = "真實畫面・終端機版 Claude Code・2026-12-23";

const ch: Chapter = {
  no: 15,
  part: "code",
  title: "讓它記得你的規則",
  sub: "把每次都要講的話寫進 CLAUDE.md，它一開工就會先讀",
  goal: "每次開新對話，它都不記得你上次說過的話。把規則寫成一個檔案放進資料夾，就不用每次重講。",
  time: "30 分鐘",
  need: "付費方案、裝好的 Claude Code（[第 11 章](claude-guide/11/)）、下面的練習檔",
  output: "一份你自己的 CLAUDE.md，放在你的資料夾裡",
  files: [
    { label: "原始筆記：腹腔鏡術後衛教重點", href: "files/claude-guide/raw-notes.txt", note: "虛構的筆記，沒有病人資料" },
    { label: "CLAUDE.md 範本", href: "files/claude-guide/CLAUDE-example.md", note: "15 行，可以直接改成你的" },
    { label: "衛教單檢查 Skill", href: "files/claude-guide/SKILL-example.md", note: "步驟 6 用，和[第 8 章](claude-guide/8/)是同一個" },
    { label: "衛教單：腹腔鏡手術後傷口照護", href: "files/claude-guide/handout.md", note: "步驟 6 用，請它檢查這一份" },
  ],
  steps: [
    {
      title: "先看沒有規則時，它怎麼寫",
      why: "留一份「之前」，等一下才看得出規則有沒有用。",
      do: [
        "新增一個資料夾，叫「衛教專案」，把 raw-notes.txt 和 CLAUDE-example.md 放進去",
        "用 Claude Code 打開這個資料夾，模式切到 **Manual**（每次改檔案都先問你）",
        "貼上下面的提示詞，把回答留著",
      ],
      prompt: "看 raw-notes.txt，寫一段 80 字以內的洗澡說明給病人看，直接回覆在這裡，不要存檔。",
      shots: [
        { img: "15-bath-before", from: term, alt: "沒有 CLAUDE.md 時的回答，只有洗澡說明", cap: "①只有洗澡說明，沒有寫什麼時候要就醫，也沒有寫來源。" },
      ],
    },
    {
      title: "建立 CLAUDE.md",
      why: "CLAUDE.md 是一個純文字檔。只要它放在資料夾的最外層，Claude Code 每次開工都會先讀。",
      do: [
        "貼上下面的提示詞",
        "看它要寫進去的內容，和範本對一下",
        "沒問題，選 **Yes**",
      ],
      prompt: "請在這個資料夾建立 CLAUDE.md，內容照抄 CLAUDE-example.md，一字不改。直接用寫檔工具，不要跑指令。",
      shots: [
        { img: "15-create-rules", from: term, alt: "Claude Code 準備建立 CLAUDE.md，列出 15 行內容，問要不要建立", cap: "①規定給病人看的內容，最後都要有兩段。②同意建立檔案。" },
      ],
      note: "檔名要大寫，就是 CLAUDE.md。桌面版右側的 **Environment** 卡片如果有 **Instructions**，點進去也可以看和改這份檔案。",
    },
    {
      title: "開新對話，同一句再問一次",
      why: "規則是在對話開始時讀進去的。開一個新對話，才測得準。",
      do: [
        "在平常打字的輸入框輸入 `/clear`，按 Enter。斜線開頭的字是給 Claude Code 的指令，和說話用同一個框",
        "不想打指令，直接開一個新的對話也可以",
        "貼上和步驟 1 一模一樣的提示詞",
        "和步驟 1 的回答比一比",
      ],
      prompt: "看 raw-notes.txt，寫一段 80 字以內的洗澡說明給病人看，直接回覆在這裡，不要存檔。",
      notPrompt: true, // 和步驟 1 同一段，提示詞頁不重複收
      promptLabel: "提示詞（和步驟 1 相同）",
      shots: [
        { img: "15-bath-after", from: term, alt: "有 CLAUDE.md 之後的回答，多了什麼時候要就醫和來源", cap: "同一句話，多了兩段：①什麼時候要就醫，②來源。提示詞裡完全沒提到這兩段。" },
      ],
      note: "我們在 2026-12-23 用這句話前後各試一次，另外用冰敷的題目前後各試兩次，結果一樣：之前沒有這兩段，之後都有。只試了幾次，你的字句會不同。",
    },
    {
      title: "改成你自己的規則",
      why: "範本是給衛教單用的。寫作業、整理文獻，要的規則不一樣。",
      do: [
        "想三件你常常要重講的事，寫成規則",
        "寫到看得出「有沒有做到」。「寫清楚一點」看不出來，「一句不超過 25 字」看得出來",
        "填好下面的提示詞再貼上。看過它列的修改，再說「開始」",
      ],
      prompt: `請修改 CLAUDE.md。先列出要改的地方給我看，等我說「開始」再改。
這個資料夾是用來：＿＿＿
一定要做到：＿＿＿
一定不要做：＿＿＿
查不到資料時要怎麼寫：＿＿＿
其他規則先保留。`,
      table: {
        cap: "規則寫到看得出有沒有做到",
        head: ["太模糊", "改成這樣"],
        rows: [
          ["寫得簡單一點", "寫到國中生看得懂，一句講一件事"],
          ["要有根據", "每段最後列出檔名；有文獻就附 DOI 或網址"],
          ["不要亂寫", "只根據資料夾裡的檔案寫，查不到的留空並標出來"],
          ["注意個資", "不放姓名、病歷號、電話"],
        ],
      },
    },
    {
      title: "把用不到的規則刪掉",
      why: "官方建議一份不要超過 200 行。太長會多佔空間，它也比較不會照做。",
      do: [
        "貼上下面的提示詞，請它說出拿掉每一條會出什麼錯",
        "它說不出來的，你也想不出來，就刪掉",
        "以後只有同一件事講了兩次，才加一條新的",
      ],
      prompt: "請看 CLAUDE.md，一條一條回答：拿掉這一條，你最可能做錯什麼？說不出來的標「可以刪」。每條一行，不要用表格，也不要改檔案。",
      shots: [
        { img: "15-rules-review", from: term, alt: "Claude Code 逐條說明拿掉規則後可能做錯什麼", cap: "①拿掉「改檔案前先說」，它說自己很可能直接改。最後一段它也寫明：這是推估，沒有實際測過。" },
      ],
      warn: "CLAUDE.md 只是提醒，擋不住它。範本裡寫了「改檔案前先等我同意」，我們在自動模式下試了兩次，它兩次都直接改。要它一定先問，用 Manual 模式（[第 14 章](claude-guide/14/)）。",
    },
    {
      title: "把第 8 章的 Skill 拿來用",
      why: "CLAUDE.md 放每次都要遵守的規則。Skill 放某一種工作的做法，用到時才讀。",
      do: [
        "下載上面的 handout.md，放進「衛教專案」資料夾",
        "在輸入框打 `/`，找 patient-handout-check。在 [第 8 章](claude-guide/8/) 上傳過，用同一個帳號登入，通常就會出現",
        "沒看到，就把 SKILL-example.md 放進這個資料夾，貼上下面的提示詞，同意它建立檔案",
        "開一個新對話，打「幫我檢查 handout.md」，按 Enter",
        "它問要不要用這個 Skill，選 **Yes**",
      ],
      promptLabel: "提示詞（清單裡沒有時才用）",
      prompt: "請把 SKILL-example.md 的內容，一字不改存成 .claude/skills/patient-handout-check/SKILL.md。直接用寫檔工具，不要跑指令。",
      shots: [
        { img: "08-skill-in-menu", from: term, alt: "輸入 /patient，清單出現 patient-handout-check", cap: "①清單裡看得到，就表示已經載入。" },
        { img: "08-skill-permission", from: term, alt: "詢問要不要使用衛教單檢查 Skill", cap: "只說「幫我檢查」，它也會自己選中。①它想用的 Skill，圖裡的資料夾用中文命名，所以顯示中文。②同意。" },
      ],
    },
    {
      title: "看它自己記了什麼",
      why: "除了你寫的 CLAUDE.md，它也會把你糾正過的事自己記下來。這叫 auto memory（自動記憶），預設是開的。",
      do: [
        "輸入 `/memory`。桌面版也可以看右側 **Environment** 卡片的 **Memory**",
        "選 **Open auto-memory folder**，打開它記的內容，刪掉錯的、過期的",
        "不想讓它自己記，就在 `/memory` 把 **Auto-memory** 關掉",
      ],
      shots: [
        { img: "15-memory", from: term, alt: "/memory 畫面，Auto-memory 是 on，下面有 Project instructions", cap: "①自動記憶開著。②這個資料夾的 CLAUDE.md。灰色橫條是遮掉的電腦路徑。" },
      ],
      warn: "記憶檔存在你的電腦上，下次會再讀進對話。不要叫它記病人或學生的資料。",
    },
  ],
  stuck: [
    { q: "寫了 CLAUDE.md，它還是沒照做", a: "先確認你開了新對話，檔名是 CLAUDE.md，而且放在資料夾最外層。再輸入 `/context all`，看 Memory files 裡有沒有它。都對了還是沒做到，就把那一條寫得更具體，或刪掉互相矛盾的規則。" },
    { q: "存檔後變成 CLAUDE.md.txt", a: "電腦自動多加了 .txt，這樣它讀不到。請 Claude Code 幫你改名，或刪掉重來，照步驟 2 讓它直接建立。" },
    { q: "我打了 /init，它寫了一堆看不懂的東西", a: "`/init` 會看資料夾內容自己起草，偏向寫程式的專案。我們在衛教資料夾試，它寫了 22 行，裡面還有「沒有建置、測試指令」這種話。照步驟 2 的範本改比較合用。" },
    { q: "每個資料夾都要放一份嗎？", a: "放在資料夾裡，只管那個資料夾。想讓這台電腦的每個資料夾都用，請它幫你寫到 `~/.claude/CLAUDE.md`（你電腦上的共用設定位置）。共用那份只放語言、語氣這種到哪裡都一樣的規則。" },
  ],
  check: [
    "CLAUDE.md 在資料夾最外層，自己打開看得懂每一條",
    "開新對話、不提規則，回答也照著規則寫",
    "每一條都看得出有沒有做到",
    "檔案裡沒有姓名、病歷號、電話、密碼",
  ],
  sources: [
    { label: "Claude Code 說明：CLAUDE.md 和自動記憶", href: "https://code.claude.com/docs/en/memory" },
    { label: "Claude Code 說明：怎麼寫好 CLAUDE.md", href: "https://code.claude.com/docs/en/best-practices" },
    { label: "Claude Code 說明：Skills", href: "https://code.claude.com/docs/en/skills" },
    { label: "Claude Code 說明：桌面版", href: "https://code.claude.com/docs/en/desktop" },
  ],
};

export default ch;
