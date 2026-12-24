import type { Chapter } from "./types";

const web = "真實畫面・官方網頁・2026-12-23";
const cc = "真實畫面・終端機版 Claude Code・2026-12-23";
const app = "真實畫面・繁中介面・2026-12-04";

const ch: Chapter = {
  no: 9,
  part: "claude",
  title: "連接器和深入研究",
  sub: "讓 Claude 直接查 PubMed，做出一張附 DOI 的文獻表",
  goal: "沒接資料庫時，Claude 可能憑記憶寫出不存在的文獻。這章把 PubMed 接上去，讓它真的去查，你再挑一篇回原文核對。",
  time: "35 分鐘",
  need: "Claude 帳號。只有步驟 7 的「研究」要付費方案（Pro 以上），其他步驟免費版就可以",
  output: "一張文獻表，每一列都有 DOI、PMID 和主要數字",
  steps: [
    {
      title: "加入 PubMed 連接器",
      why: "連接器讓 Claude 連到外面的服務。PubMed 是免費的醫學文獻資料庫，這個連接器由 Anthropic 製作，不用另外登入。",
      do: ["打開 [PubMed 連接器頁](https://claude.com/marketplace/plugins/pubmed-connector)", "① 看有沒有「Verified」（驗證過），再看「Made by」寫誰做的", "②「Not required」表示不用登入", "③ 都沒問題，再按「Add to Claude」", "回到 Claude，跳出確認就同意。在下一步的連接器清單看得到 PubMed，就是加好了"],
      shots: [{ img: "09-pubmed-plugin", from: web, alt: "PubMed 連接器頁，框出 Verified、Not required、Add to Claude", cap: "官方網站的公開頁。加其他連接器時，也先看 ① 和「Made by」，再按 ③。" }],
      note: "也可以在 Claude 裡加：側欄「Plugins」→「Discover」，搜尋 PubMed。側欄寫「Customize」的帳號，走 Customize → Connectors。",
    },
    {
      title: "在對話裡打開 PubMed",
      why: "加入之後，每個對話還可以決定要不要用。只開這次需要的，它就讀不到其他服務。",
      do: ["① 按「＋」", "② 選「外掛程式」", "③ 選「連接器」", "④ 打開 PubMed 的開關，這次用不到的（例如 Gmail、Google Drive）關掉"],
      shots: [{ img: "09-connectors", from: app, alt: "按加號，選外掛程式、連接器，打開 PubMed 開關", cap: "右邊那一排是示範帳號接過的服務，你的清單會短很多。只看 PubMed 那一列。" }],
      note: "在專案以外關掉的連接器，之後的新對話也會是關的，要用時再打開。",
    },
    {
      title: "貼上找文獻的提示詞",
      why: "先規定範圍、欄位和「沒寫就說沒寫」，之後才好核對。",
      do: ["換成你的主題，貼上送出", "它要用 PubMed 時會先問你，按「Allow once」（只允許這次）", "等它查完"],
      prompt: `用 PubMed 找文獻，不要用你自己的記憶回答。
主題：一般外科手術病人的出院衛教，對手術部位感染或再入院有沒有幫助
範圍：近五年的 systematic review 或 meta-analysis，最多 5 篇
列成表格：作者年份、題目（英文照抄）、收了幾篇幾人、主要結果（含數字）、作者怎麼說證據品質、DOI、PMID
規則：
- 摘要沒寫的，填「摘要沒寫」，不要推測
- 結果「沒有顯著差異」要照實寫，不要寫成有效
- 表格上面先寫：搜尋字串、搜尋日期、總共找到幾篇、怎麼挑出這幾篇`,
      shots: [{ img: "09-help-allow", from: web, alt: "官方說明：可以選 Allow once 或 Always allow", cap: "官方說明頁，不是 app 畫面。「Always allow」是以後都不再問，剛開始先不要選。" }],
    },
    {
      title: "確認它真的查了",
      why: "它可能沒查資料庫就回答。看這一行就知道。",
      do: ["① 找回答裡的「已使用 PubMed」", "點開它，看它搜尋了哪些字", "沒有這一行，就說：「你沒有用 PubMed，請重新查」"],
      shots: [{ img: "09-pubmed", from: app, alt: "回答上方出現已使用 PubMed", cap: "這張是另一個題目（跌倒預防）的畫面，看紅框的位置就好。" }],
    },
    {
      title: "先看它怎麼找、怎麼挑",
      why: "搜尋字串不對，後面的表再漂亮也沒用。你之後寫報告也要交代怎麼找的。",
      do: ["看搜尋字串有沒有包含你的主題，日期範圍對不對", "看找到幾篇、挑了幾篇、為什麼挑這些", "把搜尋字串複製存下來，貼到 PubMed 網站也能重查"],
      shots: [{ img: "09-search-top", from: cc, alt: "Claude 說只有一篇直接相關，並列出搜尋日期和篇數", cap: "我們在 2026-12-23 用上面的提示詞試一次。① 它說只有 1 篇直接回答問題，共列 4 篇，沒有湊滿 5 篇 ② 三組搜尋去掉重複後是 34 篇。" }],
      note: "同樣的提示詞，每次用的搜尋字串會不一樣，找到的篇數也會不同。這張表適合用來初步了解。正式的系統性回顧，搜尋策略要自己訂，建議和圖書館員討論。",
    },
    {
      title: "挑一篇回原文核對",
      why: "文獻是真的，不代表它的整理是對的。數字和結論都要回去看。",
      do: ["點 DOI，看打開的題目和表格上的是不是同一篇", "在摘要裡找到主要結果的數字，和表格一個一個對", "看作者的結論那一段，不要只看最後一句", "每一列都做完，這張表才能用"],
      table: {
        cap: "用這次查到的 Gillespie 等人（2023）示範，右欄根據 PubMed 摘要。OR（勝算比）是兩組的比較，1 代表一樣。括號裡是可能的範圍，範圍裡有 1，就不能說有差別。GRADE 是評證據可不可靠的方法，very low 是最低一級。",
        head: ["要對的", "摘要寫的"],
        rows: [
          ["篇數和人數", "10 篇、965 人"],
          ["28 天內再入院", "OR 0.88（95% CI 0.56–1.38），範圍裡有 1，沒有顯著差異"],
          ["手術部位感染", "OR 0.84（95% CI 0.39–1.82），一樣沒有顯著差異"],
          ["證據品質", "GRADE 都是 very low"],
          ["作者結論", "無法確定出院衛教的效果（cannot be determined）"],
        ],
      },
      shots: [{ img: "09-search-caution", from: cc, alt: "Claude 提醒第一篇的推文摘要寫 may reduce，但結果沒有顯著差異", cap: "看紅框：這篇摘要最後給社群用的一句話寫「may reduce」（可能降低），但數字沒有顯著差異。只抄那一句，就會寫成「衛教有效」。" }],
      link: { label: "打開這篇文獻的 DOI", href: "https://doi.org/10.1016/j.ijnurstu.2023.104471" },
      note: "完整的核對方法在 [第 5 章](claude-guide/5/)。",
    },
    {
      title: "題目很大時，用「研究」（付費）",
      why: "「研究」會自己連續查很多輪，適合題目還很模糊、想先看全貌的時候。它比較耗用量，小問題不需要。",
      do: ["先把這次用不到的連接器關掉", "① 按「＋」", "② 選「研究」", "③ 寫清楚題目、範圍和要附的欄位，送出", "做完之後，一樣照步驟 6 核對"],
      prompt: `我想了解：＿＿＿
已經知道的：＿＿＿
請找：指引、systematic review、近五年的研究。
不要用：新聞、廠商網頁、部落格。
每一個重點後面附來源網址或 DOI，並分開寫「研究結果」和「你的推論」。
最後列出：來源之間互相矛盾的地方、你沒有查到的地方。`,
      shots: [
        {
          alt: "按加號，在選單裡選研究",
          cap: "「研究」和步驟 2 的「外掛程式」在同一個選單。手機上沒看到，先點「More」。",
          ui: { frame: "menu", bar: "訊息框左邊的選單", main: [{ t: "＋", k: "btn", n: 1 }, { t: "上傳或新增檔案", k: "row", r: "Ctrl+U" }, { t: "外掛程式", k: "row" }, { t: "研究", k: "row", on: true, n: 2 }, { t: "我想了解：＿＿＿ …", k: "field", n: 3 }] },
        },
        { img: "09-help-research", from: web, alt: "官方說明：研究時會自動使用連接器，手機版不會用連接器", cap: "官方說明頁。上面的紅框：研究進行中，它會直接使用打開的連接器，不會每次問你。下面的紅框：從手機 app 開始的，只查網路，不會查 PubMed 連接器，也不會提醒你。" },
      ],
      note: "免費版沒有這個功能。可以把大題目拆成三個小問題，分三次用步驟 3 的提示詞查。",
    },
    {
      title: "接 Drive 或 Notion 前，先設好權限",
      why: "這類連接器碰得到你自己的檔案，有些還能新增、修改或寄出。你的帳號看得到的，它就可能讀得到。",
      do: ["先確認那個帳號裡沒有病人或學生資料", "加入後打開這個連接器的頁面，找「Tool permissions」", "讀取類的留著讓它問；會寫入、寄出、刪除的，選「Always ask」（每次都問）或「Blocked」（擋掉）", "不用了就按「Disconnect」"],
      shots: [{ img: "09-help-permissions", from: web, alt: "官方說明：工具權限有四種選擇，也可以中斷連線", cap: "官方說明頁。① 四種權限，可以整組設，也可以一個一個設 ② 中斷連線的位置。" }],
      note: "官方寫明不是每個帳號都有「Always ask」。沒有的話，寫入和寄出的工具就選「Blocked」。",
    },
  ],
  stuck: [
    { q: "「＋」裡找不到 PubMed", a: "先到「Plugins」看有沒有加進來。加好後開一個新對話。用單位的團隊帳號時，要先由管理者加入，你可能只看到「Request」。" },
    { q: "它說找不到文獻", a: "範圍可能太窄。先請它把你的主題換成英文同義詞和 MeSH 詞（PubMed 的標準主題詞）給你看，再放寬年份或研究類型。" },
    { q: "DOI 打不開", a: "把題目貼到 PubMed 查。題目也查不到，就整筆刪掉。" },
    { q: "找到的都是摘要，沒有全文", a: "PubMed 主要提供摘要，全文要看期刊有沒有開放。用學校或醫院圖書館的帳號下載後，再上傳給 Claude 讀。" },
  ],
  check: ["回答裡有「已使用 PubMed」", "每個 DOI 都點開過，題目是同一篇", "主要數字都和摘要對過", "「沒有顯著差異」沒有被寫成有效", "用不到的連接器都關掉了"],
  sources: [
    { label: "PubMed 連接器（官方頁）", href: "https://claude.com/marketplace/plugins/pubmed-connector" },
    { label: "Claude 文件：開始使用連接器", href: "https://claude.com/docs/connectors/getting-started" },
    { label: "Claude 說明中心：用連接器擴充 Claude", href: "https://support.claude.com/en/articles/11176164" },
    { label: "Claude 說明中心：使用「研究」", href: "https://support.claude.com/en/articles/11088861" },
    { label: "Gillespie 等（2023）：一般外科出院衛教的系統性回顧", href: "https://doi.org/10.1016/j.ijnurstu.2023.104471" },
  ],
};

export default ch;
