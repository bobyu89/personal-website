import type { Chapter } from "./types";

const DOC = "真實畫面・官方網頁・2026-12-23";
const TERM = "真實畫面・終端機版 Claude Code・2026-12-23";

const ch: Chapter = {
  no: 18,
  part: "code",
  title: "用量和卡關",
  sub: "額度怎麼看、怎麼省，跳出訊息時怎麼辦",
  goal: "知道額度花在哪裡、怎麼省。卡住時，看得懂畫面在說什麼。",
  time: "20 分鐘",
  need: "付費方案和 Claude Code。只用免費版聊天的人，看步驟 1、2、7 就好",
  output: "一套自己的省額度習慣，和一張看得懂的訊息對照表",
  steps: [
    {
      title: "先知道額度怎麼算",
      why: "官方沒有給固定的則數。同樣問十次，用掉的量可能差很多。",
      do: [],
      table: {
        head: ["項目", "怎麼算"],
        rows: [
          ["5 小時上限", "從你送出第一則訊息開始算，5 小時後重置。通過驗證的 Ultra 帳號沒有這個上限"],
          ["每週上限", "每週固定時間重置，時間跟著你的帳號"],
          ["哪些共用", "網頁、桌面版、手機、Claude Code 都算同一份"],
          ["什麼會用得快", "對話很長、附件很大、模型較強、effort（思考程度）較高、接了很多工具"],
        ],
      },
      note: "**2026 年底的限時活動（2027 年 1 月 4 日以後看到這裡，請跳過）：**台灣時間 2026 年 12 月 22 日凌晨 3 點到 2027 年 1 月 4 日早上 8 點，符合資格的 Pro、Max、Ultra、Team 等付費方案，用量只算一半。帳號要在活動開始前就註冊，免費版不包括，官方也可能提早結束。活動期間覺得夠用，平常不一定夠。要不要換方案，等活動結束再決定。",
    },
    {
      title: "看還剩多少",
      why: "開始做大件的事以前先看一眼，比較不會做到一半停下來。",
      do: [
        "① 桌面版：點圓環（官方叫 usage ring），在輸入框下面，或側邊欄你的名字旁邊",
        "② 網頁版：進 **Settings › Usage**，看用了多少、什麼時候重置",
        "③ 終端機版：輸入 `/usage`。按 `d` 看 24 小時，按 `w` 看 7 天",
      ],
      shots: [
        {
          alt: "三個看用量的位置：桌面版的圓環、網頁版的 Settings、Usage，和終端機版的 /usage",
          cap: "任選一個看，都是同一份額度。",
          ui: {
            frame: "app",
            bar: "看用量",
            main: [
              { t: "桌面版", k: "h" },
              { t: "交代要做的事…", k: "field" },
              { t: "◯", k: "row", r: "圓環在這附近", n: 1 },
              { t: "網頁版", k: "h" },
              { t: "Settings › Usage", k: "row", n: 2 },
              { t: "終端機版", k: "h" },
              { t: "/usage", k: "code", n: 3 },
            ],
          },
        },
        {
          img: "18-usage-session",
          alt: "終端機版 /usage 的 Session 區塊，有 Estimated cost 金額",
          cap: "終端機版的 `/usage` 會出現一個金額（紅框）。官方說明，用 Pro、Max、Ultra 的人，這個金額不是帳單，看用量百分比就好。",
          from: TERM,
        },
      ],
    },
    {
      title: "看這段對話塞了多少",
      why: "Claude 每次回答都要重讀前面的內容。對話越長，每一句花得越多。",
      do: ["在輸入框輸入 `/context`，按 Enter", "看用了多少、佔幾成", "看還剩多少空間"],
      shots: [
        {
          img: "18-context",
          alt: "/context 的畫面，顯示已用 25.4k，剩下 941.6k",
          cap: "①用了 25.4k，剛開始的對話只佔 3%。②還剩 941.6k。圖上的 k 是一千個 token（AI 讀寫文字的單位）。",
          from: TERM,
        },
      ],
      note: "桌面版也可以輸入 `/context`。這裡看的是「這段對話」，和步驟 2 的方案額度是兩回事。",
    },
    {
      title: "換一件事，就開新對話",
      why: "衛教單做完要改做簡報，前面的內容用不到了，留著只會多花額度。",
      do: ["先確認成品已經存成檔案", "輸入 `/clear`，按 Enter", "桌面版也可以直接開一個新對話"],
      shots: [
        {
          img: "18-clear",
          alt: "輸入 /clear，選單說明這會開始一個空的新對話",
          cap: "打 `/clear`，上面會跳出說明。英文的意思是：開始一段空的新對話。",
          from: TERM,
        },
      ],
      note: "檔案都還在，新對話只是不記得剛才聊過什麼。要它記住的規則，寫進 [CLAUDE.md](claude-guide/15/)。",
    },
    {
      title: "同一件事聊太久，就壓縮",
      why: "還在做同一件事，只是對話很長。壓縮會把前面濃縮成摘要，再接著做。",
      do: ["輸入 `/compact`，後面寫要留下什麼", "按 Enter，等它說完成", "問它「現在的規則和進度是什麼」，確認重點還在"],
      prompt: "/compact 只留下衛教單的規則和目前進度",
      promptLabel: "壓縮指令",
      notPrompt: true,
      shots: [
        {
          img: "18-compact",
          alt: "輸入 /compact 加上要保留的內容，下面出現 Compacted",
          cap: "①指令下面出現 Compacted，就是壓縮好了。",
          from: TERM,
        },
      ],
      note: "壓縮本身也要讀完整段對話，會花額度，細節也可能掉。前面的內容都用不到時，用 `/clear` 比較省。",
    },
    {
      title: "簡單的事，換小一點的模型",
      why: "改錯字、分類這種小事，不需要最強的模型。怎麼挑看 [第 2 章](claude-guide/2/)。",
      do: [
        "輸入 `/model`。桌面版和網頁版也可以點輸入框旁的模型名稱",
        "用上下鍵選模型",
        "用左右鍵調 effort，越低越省",
        "按 `s` 只換這次；按 Enter 會變成以後的預設",
      ],
      shots: [
        {
          img: "18-model-menu",
          alt: "/model 選單，列出各模型、effort 和按鍵說明",
          cap: "終端機版的選單。①箭頭指著現在選的模型。②effort，這裡是 Medium（中）。③按鍵說明：`s` 只用在這次，Enter 會存起來。",
          from: TERM,
        },
      ],
    },
    {
      title: "一次交代清楚",
      why: "講得模糊，它就會多讀檔案、多猜幾次，做錯還要重來。",
      do: ["照下表改你的說法", "常用的話存起來，下次只改空格"],
      table: {
        head: ["比較花額度", "改成這樣"],
        rows: [
          ["「幫我改好一點」", "寫出哪個檔、哪一段、改成什麼樣子"],
          ["「把資料夾都看一遍」", "點名這次要讀的檔案"],
          ["大件的事直接開始做", "先用 Plan 看計畫，再動手"],
          ["連接器全部開著", "關掉這次用不到的"],
          ["CLAUDE.md 越寫越長", "官方建議 200 行以內"],
        ],
      },
      prompt: `只讀「＿＿＿」這個檔，只改「＿＿＿」這一段。
改成：＿＿＿
其他檔案不要讀，也不要改。
改完用三句話告訴我改了什麼。`,
    },
    {
      title: "看懂跳出來的訊息",
      why: "有的要等，有的換模型就好，有的和你的額度無關。",
      do: ["先看是哪一種上限，後面寫了重置的時間", "session（5 小時）或 weekly（每週）用完，換模型也沒用", "其他訊息對照下表"],
      shots: [
        {
          img: "18-docs-limit-message",
          alt: "官方說明頁列出四種額度用完的訊息",
          cap: "官方說明頁。①四種訊息，resets 後面是重置的時間。②只有 Opus 或 Sonnet 的上限，換模型才有用。",
          from: DOC,
        },
      ],
      table: {
        head: ["畫面上的字", "意思", "怎麼辦"],
        rows: [
          ["You've hit your session limit", "5 小時的額度用完", "等到訊息寫的時間"],
          ["You've hit your weekly limit", "這週的額度用完", "等到訊息寫的時間"],
          ["You've hit your Opus limit（或 Sonnet limit）", "只有這個模型用完", "用 `/model` 換另一種模型"],
          ["You've used 85% of your session limit", "快用完了", "先收尾、存檔"],
          ["Server is temporarily limiting requests", "官方暫時限流，和你的額度無關", "等一下再試"],
          ["529 Overloaded 或 500", "官方那邊太忙或出錯", "看 [服務狀態頁](https://status.claude.com)"],
          ["Context limit reached", "這段對話太長", "用 `/compact` 或 `/clear`"],
          ["Login expired", "登入過期", "重新登入；終端機版輸入 `/login`"],
        ],
      },
      warn: "額度重置後，它可能自己接著做。桌面版要勾 **Auto-continue when limits reset** 才會。終端機版預設就會，畫面寫 Continuing automatically，按 Esc 取消。人不在電腦前，就不要勾，或先取消。加購用量（usage credits）要另外付錢，打開前先設每月上限。",
    },
    {
      title: "找不到檔案時，先看資料夾",
      why: "開錯資料夾時，它可能自己跑去別的地方找。",
      do: [
        "看它現在在哪個資料夾",
        "看它說檔案在哪裡找到的",
        "不對就停下來，重新開正確的資料夾",
      ],
      shots: [
        {
          img: "18-wrong-folder",
          alt: "在下載資料夾要求檢查衛教單，Claude 自己到隔壁的衛教專案找到檔案",
          cap: "我們故意開錯資料夾。①它現在在「下載」，終端機版寫在最上面。②它說檔案在隔壁的「衛教專案」。Auto 模式沒有先問，就去讀了。",
          from: TERM,
        },
      ],
      note: "換成 Manual 模式再試一次，它讀隔壁的檔案前有先停下來問。模式怎麼切，看 [第 14 章](claude-guide/14/)。",
    },
  ],
  stuck: [
    { q: "才用一下，額度就快沒了", a: "先用 `/context` 看對話是不是太長，再看模型和 effort 是不是開得太高。然後想一下：剛才有沒有請它讀整個資料夾、開很多子代理，或有排程在跑。" },
    { q: "打了 /clear，用量好像沒差", a: "很短的對話省不了多少。我們在 2026-12-23 用很短的對話試，清除前 24.6k、清除後 22.2k，因為系統本身就佔了約 22k。" },
    { q: "它說找不到我的檔案", a: "確認檔案有放進這個資料夾，檔名一字不差。也可以在輸入框打 `@` 加檔名，直接指定檔案。" },
    { q: "一直出現 403", a: "通常是帳號或訂閱沒對上。登出再登入，確認登入的是有訂閱的帳號。" },
    { q: "都試過了，還是不行", a: "桌面版選 **Help → Get Support**，或到 [說明中心](https://support.claude.com/zh-TW/)。終端機版可以輸入 `/doctor` 檢查安裝。貼紀錄給別人以前，先看裡面有沒有檔案路徑和個資。" },
  ],
  check: ["我找得到用量在哪裡看", "換一件事時，我會開新對話", "看到額度訊息，我分得出要等，還是換模型就好", "加購用量沒開，或已經設了每月上限"],
  sources: [
    { label: "Claude 說明中心：用量和長度限制", href: "https://support.claude.com/en/articles/11647753" },
    { label: "Claude 說明中心：2026 年底用量活動（台灣時間 2027-01-04 早上 8 點結束）", href: "https://support.claude.com/en/articles/19096155" },
    { label: "Claude Code：看用量和節省", href: "https://code.claude.com/docs/en/costs" },
    { label: "Claude Code：錯誤訊息", href: "https://code.claude.com/docs/en/errors" },
    { label: "Claude Code 桌面版說明", href: "https://code.claude.com/docs/en/desktop" },
    { label: "Claude Code：指令清單", href: "https://code.claude.com/docs/en/commands" },
    { label: "加購用量怎麼管理", href: "https://support.claude.com/en/articles/12429409" },
  ],
};

export default ch;
