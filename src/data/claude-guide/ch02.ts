import type { Chapter } from "./types";

const ch: Chapter = {
  no: 2,
  part: "start",
  title: "四個模型怎麼選",
  sub: "Haiku、Sonnet、Opus、Fable 各適合做什麼，答錯時先改哪裡",
  goal: "模型是實際在回答你的那顆 AI。看完會選一個開始用，也知道答得不好時要先改什麼。",
  time: "25 分鐘",
  need: "Claude 帳號。免費版可以用 Haiku 和 Sonnet，Opus 要 Pro 以上。",
  output: "一份自己的比較：同一份筆記，請兩個模型各改寫一次",
  files: [{ label: "衛教重點原始筆記", href: "files/claude-guide/raw-notes.txt", note: "步驟 7 用，內容是虛構的" }],
  steps: [
    {
      title: "找到換模型的地方",
      why: "先知道現在是誰在回答。",
      do: [
        "打開一個對話，看傳送按鈕旁邊。① 會寫現在的模型和 effort",
        "點它，選 ② 你要的模型。沒看到就點「More models」",
        "同一個選單裡的 ③「Effort」，可以調它要花多少力氣，從 Low 到 Max 共五級",
      ],
      shots: [
        {
          alt: "訊息框右邊、傳送按鈕旁邊寫著模型名稱和 effort",
          cap: "「Medium」就是現在的 effort。實際位置在訊息框的右下方。",
          ui: {
            frame: "web",
            bar: "claude.ai",
            main: [
              { t: "你的問題", k: "field" },
              { t: "Sonnet 5.6　Medium", k: "row", r: "傳送按鈕旁邊", n: 1 },
            ],
          },
        },
        {
          alt: "模型選單列出幾個模型，下面有 Effort 和 More models",
          cap: "你的選單順序可能不同。標著「Default」的是建議值。",
          ui: {
            frame: "menu",
            bar: "模型選單",
            main: [
              { t: "Opus 5.6", k: "row" },
              { t: "Sonnet 5.6", k: "row", on: true, n: 2 },
              { t: "Haiku 5.5", k: "row" },
              { t: "Effort", k: "row", r: "Medium（Default）", n: 3 },
              { t: "More models", k: "row" },
            ],
          },
        },
      ],
      note: "對話中途也可以換，從下一則回答開始算。",
    },
    {
      title: "記住四個模型的分工",
      why: "記一句就夠：**平常用 Sonnet，重要或複雜的用 Opus，又多又簡單的用 Haiku，Opus 做不好的大工程才用 Fable。**",
      do: ["先看「適合」，找和你的工作最像的", "再看「先不要拿它做」", "還是選不出來，就用 Sonnet"],
      table: {
        cap: "「適合」照官方說明整理；護理例子和「先不要拿它做」是我們整理的，官方沒有這樣寫。例子請用虛構或公開資料。",
        head: ["模型", "適合", "護理例子", "先不要拿它做", "速度（官方）", "知識到"],
        rows: [
          ["Haiku 5.5", "量大、簡單的工作：分類、抓欄位、簡短問答", "把 200 則課後回饋分成五類", "要細想、答錯代價高的事", "最快", "2026 年 6 月"],
          ["Sonnet 5.6", "寫作、摘要、看圖、範圍清楚的網頁", "把衛教重點改寫成國中生看得懂", "很長、講不清楚範圍的大任務", "快", "2026 年 10 月"],
          ["Opus 5.6", "讀很多資料再整合、做完整網站", "讀 15 篇文獻，做成比較表，指出互相矛盾的地方", "簡單小事，比較耗用量", "中等", "2026 年 10 月"],
          ["Fable 5.2", "最吃推理、要跑很久的任務", "從一整個資料夾的文獻，做到報告和簡報初稿", "日常問答", "中等", "2026 年 6 月"],
        ],
      },
      shots: [
        {
          img: "02-overview",
          alt: "官方的四個模型比較表",
          from: "真實畫面・官方網頁・2026-12-23",
          cap: "官方原表，欄的順序和上面相反，最左邊是 Fable。① 速度、② 給工程師的計價、③ 預設的 effort、④ 知識到什麼時候。重點已經整理在上面的表，想看原文再點開放大。",
        },
      ],
      note: "「知識到」之後的事，它不一定知道。問新的指引時，把檔案給它，或請它上網查。官方給工程師的建議是多數工作從 Opus 5.6 開始。我們的建議是寫給剛開始用、想省用量的人。",
    },
    {
      title: "看你的方案有哪幾個模型",
      why: "選單裡沒有的，通常是方案不含。",
      do: [
        "① Fable：免費版沒有。Pro 要另外付費（usage credits）；Max 和 Ultra 最多用到每週額度的一半，超過也要另外付費",
        "② Opus：Pro 以上才有",
        "③ Sonnet 和 Haiku：每個方案都有。免費版預設是 Sonnet 5.6",
      ],
      shots: [
        {
          img: "02-pricing-models",
          alt: "價格頁的模型比較，Fable、Opus、Sonnet、Haiku 在四個方案能不能用",
          from: "真實畫面・官方網頁・2026-12-23",
          cap: "四欄由左到右是 Free、Pro、Max、Ultra。",
        },
      ],
      warn: "用 Pro 的人選 Fable 前，先確認會不會另外收錢。",
    },
    {
      title: "看官方成績（可以先跳過）",
      why: "網路上常貼這張表。會看，才不會以為分數高的就一定適合你。",
      do: [
        "趕時間就直接到[步驟 6](claude-guide/2/#s6)。記得平常用 Sonnet 就好",
        "同一個測驗的分數放在一起比，越高越好",
        "醫療那一項，Sonnet 和 Opus 只差 0.6 個百分點，這一項差不多",
        "Fable 是官方定位最高的一級，但這三項都是後來發表的 Opus 5.6 比較高",
        "這些分數由 Anthropic 自己挑選和公布，當參考就好",
      ],
      table: {
        cap: "**每個模型開到最高 effort 的成績**。你平常用的是預設值，分數會不同。",
        head: ["測驗", "Sonnet 5.6", "Opus 5.6", "Fable 5.2"],
        rows: [
          ["綜合能力（AA Intelligence Index v5.1）", "59", "65", "62"],
          ["醫療專業（HealthBench Professional）", "76.1%", "76.7%", "71.1%"],
          ["寫程式（Terminal-Bench 4.1）", "67.9%", "73.0%", "68.0%"],
        ],
      },
      note: "以綜合能力為例，effort 改成 Medium 時，Opus 5.6 是 59，Sonnet 5.6 是 49。Haiku 5.5 沒有列在這張表。",
      warn: "醫療測驗分數高，不代表可以拿來判斷病人怎麼處理。四個模型都會說錯。",
    },
    {
      title: "看我們試的三題（可以先跳過）",
      why: "官方題目離護理工作很遠，所以我們出了三題小的，題目都是虛構的。",
      do: [
        "2026 年 12 月 23 日，在 Claude Code 裡用預設 effort，每題每個模型各做 3 次",
        "分類和改寫，三個模型每次都過關。這兩題太簡單，分不出高下",
        "找錯那一題，Haiku 有 1 次只找到 6 個錯裡的 1 個，還多列了 1 句沒有錯的",
        "那次的格式很整齊，也沒有錯誤訊息。要讀它寫的理由，才看得出來沒做完",
        "這題我們再各跑 10 次，三個模型都全對",
      ],
      table: {
        cap: "前三項是 3 次裡有幾次完全正確，最後一項是時間。Fable 沒有測，因為可能另外收費。",
        head: ["題目", "Haiku 5.5", "Sonnet 5.6", "Opus 5.6"],
        rows: [
          ["把 40 則課後回饋分成五類", "3 次", "3 次", "3 次"],
          ["比對衛教單和來源，找出 6 個錯", "2 次", "3 次", "3 次"],
          ["改寫成 200–250 字，5 個警訊照抄", "3 次", "3 次", "3 次"],
          ["找錯題做完的時間（中位數）", "7.1 秒", "4.5 秒", "3.3 秒"],
        ],
      },
      note: "題目少，不能說誰比較準。官方標示 Haiku 最快。在我們這三題，它整題做完卻最慢，因為寫出來的字（含思考過程）比較多。換成別的工作，結果可能不同。",
      warn: "同一個模型，這次對，下次不一定對。重要的內容要自己核對，做法在 [第 5 章](claude-guide/5/)。",
    },
    {
      title: "答得不好時，照順序改",
      why: "很多時候是資料沒給夠，換模型也沒用。",
      do: [
        "先看自己有沒有講清楚：給誰看、根據哪份資料、要什麼格式",
        "講清楚了還是不好，再照下面的表選一個改",
        "一次只改一樣，才知道是哪一個有用",
      ],
      table: {
        head: ["你看到的狀況", "先改什麼"],
        rows: [
          ["答得很空，或不是你要的", "補背景和範例，設定先不動"],
          ["漏看一份檔案、沒有檢查、做一半就停", "把 effort 調高一級"],
          ["資料都給了，它也認真做了，還是錯", "換強一點的模型"],
          ["事情很簡單，每次都做對", "換小一點的模型，或把 effort 調低"],
        ],
      },
      shots: [
        {
          img: "18-effort-menu",
          alt: "Claude Code 的 effort 選單，從 low 到 max 五級，目前在 medium",
          from: "真實畫面・終端機版 Claude Code・2026-12-23",
          cap: "① 越左邊越快，越右邊做得越仔細。這是 Claude Code 的畫面；網頁版在模型選單的「Effort」裡，同樣有五級。",
        },
      ],
      note: "官方建議多數工作用預設的 effort 就好。調高會比較慢，也比較快用完額度。我們拿找錯那題用 Sonnet 試 Low、Medium、High 各 3 次，都全對；這種小題看不出差別。",
    },
    {
      title: "拿同一份筆記，自己比一次",
      why: "你最清楚自己的工作要什麼，自己比過才選得準。",
      do: [
        "還沒用過 Claude，先跳過這一步。做完[第 4 章](claude-guide/4/)再回來，那裡會教怎麼開新對話、上傳檔案",
        "下載上面的「衛教重點原始筆記」",
        "開一個新對話，選 Haiku，上傳筆記，貼上提示詞",
        "**再開另一個新對話**，選 Sonnet，做一模一樣的事",
        "兩份並排，看下面表裡的三件事",
        "哪一份你要改的地方最少，平常就用那個模型",
      ],
      prompt: `請把我上傳的筆記改寫成國中生看得懂的衛教單，一頁以內。
規則：
1. 只用筆記裡的內容，不要加新的。
2. 要回醫院的警訊，一條都不能少。
3. 筆記寫「問醫師」的地方，不要自己填數字。
最後另外列出：你改了哪些說法，哪些地方不確定。`,
      table: {
        cap: "我們 2026-12-23 在 Claude Code 各試一次的結果。只有一次，不能拿來說誰比較好。",
        head: ["看什麼", "Haiku 5.5", "Sonnet 5.6"],
        rows: [
          ["警訊有沒有少", "沒有少", "沒有少"],
          ["提重物的限制（筆記寫要問醫師）", "寫成超過 5 公斤先不要提，並註明請你確認", "公斤數留白，請醫師填"],
          ["有沒有提醒你要確認的事", "列出 5 公斤的寫法、發燒的單位等", "另外問「咳血、比平常喘」要不要改成打 119"],
        ],
      },
      note: "你的結果會和我們的不同。這份筆記只拿來練習，做出來的衛教單不要直接給病人。",
    },
  ],
  stuck: [
    { q: "畫面說它換了另一個模型回答", a: "問到病毒學、毒理學、分子設計這類題目時，安全檢查可能把 Sonnet 5.6 換成 Sonnet 5.5，或把 Opus 5.6 換成 Opus 5。官方說一般的健康和教育問題可以用，但有時會誤擋。換過之後，這個對話會停在舊的模型，要自己從選單換回來。" },
    { q: "選單裡沒有 Opus", a: "免費版沒有 Opus。先用 Sonnet，把大工作拆成幾個小工作分開做。" },
    { q: "可以把錄音檔丟給它嗎？", a: "這四個模型能讀的是文字和圖片。錄音要先用別的工具轉成逐字稿。有病人聲音的錄音不要上傳。" },
    { q: "換成最強的模型，還是答錯", a: "回頭看你給的資料。請它列出「還缺什麼資料才能回答」，補齊了再問一次。" },
    { q: "網路上說的 Mythos 是什麼？", a: "它和 Fable 用同一個底層模型，只開放給通過審核的機構，一般人用不到。" },
  ],
  check: ["我知道現在回答我的是哪一個模型", "我說得出 Sonnet 和 Opus 各適合做什麼", "答得不好時，我會先檢查自己給的資料", "我用同一份筆記比過兩個模型"],
  sources: [
    { label: "官方模型比較表", href: "https://platform.claude.com/docs/en/models/overview" },
    { label: "官方：怎麼選模型", href: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model" },
    { label: "Opus 5.6 和 Sonnet 5.6 發表文（成績表）", href: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6" },
    { label: "Claude 說明中心：換模型和 effort", href: "https://support.claude.com/en/articles/8664678" },
    { label: "官方文章：模型和 effort 怎麼搭配（2026-07-07，寫的是上一代模型）", href: "https://claude.com/resources/articles/claude-model-and-effort-level-in-claude-code" },
    { label: "Claude 價格和各方案的模型", href: "https://claude.com/pricing" },
    { label: "Claude 說明中心：各方案怎麼用 Fable", href: "https://support.claude.com/en/articles/15424964" },
    { label: "Claude 說明中心：為什麼 Sonnet 換了模型", href: "https://support.claude.com/en/articles/17161993" },
    { label: "Claude 說明中心：為什麼 Opus 換了模型", href: "https://support.claude.com/en/articles/16049681" },
    { label: "Fable 5.2 和 Mythos 5.2 發表文", href: "https://www.anthropic.com/claude-fable-and-mythos-5-2" },
  ],
};

export default ch;
