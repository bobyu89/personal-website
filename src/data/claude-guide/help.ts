import type { Table } from "./types";

export const faq: { q: string; a: string }[] = [
  {
    q: "額度為什麼一下就用完？",
    a: "額度看的是運算量，沒有固定則數。對話越長、附件越大、模型越強、思考程度越高，用得越快。聊天和 Claude Code 共用同一份。換主題就開新對話，到 **Settings › Usage** 看剩多少。做法看 [第 18 章](claude-guide/18/)。",
  },
  {
    q: "一定要付費嗎？",
    a: "不用。免費版可以聊天、上傳檔案、搜尋網路、做 Slides 和 Docs，專案最多 5 個。要用 Claude Code、研究（Research）、排程或 Opus 模型，才需要 Pro。先用免費版做一件真的要做的事，卡住再決定。方案比較看 [第 1 章](claude-guide/1/)。",
  },
  {
    q: "Pro 夠不夠用？",
    a: "官方沒有給則數，沒人能先保證。先訂一個月，常常撞到每週上限再考慮 Max。[條款](https://www.anthropic.com/legal/consumer-terms) 寫明，台灣住民訂閱後 7 天內可以取消，但可能按比例扣掉已經使用的部分。",
  },
  {
    q: "病人資料可以貼嗎？",
    a: "不要貼。[個人資料保護法第 6 條](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0050021&flno=6) 把病歷、醫療、健康檢查等列為特種個資，原則上不能蒐集、處理或利用，只有法定例外。拿掉名字也不一定夠，日期、床號、罕見診斷湊在一起還是可能認出人。練習用虛構個案；工作上要用，先問院內資訊和法務單位。這段不是法律意見。",
  },
  {
    q: "醫院或公司的電腦可以裝嗎？",
    a: "先問資訊室。Windows 沒有系統管理員權限也能裝桌面版，只是不能在桌面版用 Cowork。能裝，不表示單位允許你裝，院內網路也可能擋住它。不能裝就用自己的電腦，不要把院內檔案帶出來。",
  },
  {
    q: "它會不會拿我的資料去訓練？",
    a: "個人方案由你決定。到 **Settings › Privacy**，關掉 **Help Improve our AI models**。開著時，去識別後的資料最長保留 5 年；關掉後，已經開始的訓練收不回來。這個設定也管你用個人帳號跑的 Claude Code。步驟看 [第 3 章](claude-guide/3/)。",
  },
  {
    q: "用 AI 寫作業或論文，算抄襲嗎？",
    a: "看學校和期刊怎麼規定，請查原文或問老師。以 [ICMJE（國際醫學期刊編輯委員會）](https://www.icmje.org/recommendations/browse/artificial-intelligence/ai-use-by-authors.html) 為例：AI 不能當作者，投稿要說明怎麼用，內容由人負責；沒有揭露，有時會被視為不當行為。學校的例子可以看 [台大的指引](https://ori.ntu.edu.tw/news/download/fileSn/59)。",
  },
  {
    q: "它的中文好不好？",
    a: "可以用中文問、用中文答。[官方的多語言成績表](https://platform.claude.com/docs/en/build-with-claude/multilingual-support) 只列簡體中文，沒有繁體中文的數字。提示詞寫上「用繁體中文、台灣用語」，再自己校一次用語和醫學譯名。",
  },
  {
    q: "出國可以用嗎？",
    a: "看你人在哪裡，和帳號在哪裡辦的無關。台灣在支援清單上；中國、香港、澳門不在。出國前查一次 [官方清單](https://www.anthropic.com/legal/supported-regions)，重要檔案先存在自己的電腦。",
  },
  {
    q: "手機可以用嗎？",
    a: "可以，iPhone 和 Android 都有 app，免費版就能用。付費方案還能從手機操作 Claude Code，做法看 [第 17 章](claude-guide/17/)。手機適合看進度，仔細檢查成品還是用電腦。",
  },
  {
    q: "帳號可以和同學共用嗎？",
    a: "不可以。[條款](https://www.anthropic.com/legal/consumer-terms) 寫明不能分享登入資訊，也不能讓別人用你的帳號。想一起看，就分享成品的連結或檔案。",
  },
  {
    q: "它給的文獻是假的怎麼辦？",
    a: "整筆刪掉，不要請它「再補一篇」就直接用。每一筆都到 [PubMed](https://pubmed.ncbi.nlm.nih.gov/) 查題目或 DOI，作者、年份、期刊要全部對上，再打開摘要看它是不是真的這樣說。練習看 [第 5 章](claude-guide/5/)。",
  },
  {
    q: "它說做完了，其實沒做完？",
    a: "會發生。自己打開檔案看一次，再貼這句：「先不要說完成。列出你改了哪些檔案、每一項怎麼檢查、結果是什麼；沒檢查的寫『沒檢查』。」",
  },
  {
    q: "檔案不見了怎麼救？",
    a: "先停下來，不要再叫它動那個資料夾。接著找資源回收筒或垃圾桶，不過用指令刪的檔案通常不在那裡。再找雲端：[iCloud](https://support.apple.com/zh-tw/guide/icloud/mmae56ea1ca5/icloud) 可以復原 30 天內刪除的檔案，[OneDrive](https://support.microsoft.com/zh-tw/onedrive/restore-deleted-files-or-folders-in-onedrive) 個人帳號 30 天、公司或學校帳號預設 93 天。最後找電腦備份。`/rewind` 只救得回它用編輯工具改過的檔案，用指令改名、搬移、刪除的救不回來。",
  },
  {
    q: "要先學程式嗎？",
    a: "不用，桌面版有視窗畫面。你要會三件事：把需求講清楚、看得懂它改了哪些檔案、會檢查結果對不對。從 [第 11 章](claude-guide/11/) 開始。",
  },
  {
    q: "我的畫面和教學不一樣？",
    a: "新介面是分批推出的，同一個方案的人也會在不同時間看到。先看圖下面的拍攝日期，再直接問 Claude：「我要做＿＿＿，現在的介面要按哪裡？」它也可能答錯，找不到就查 [說明中心](https://support.claude.com/zh-TW/) 或 [更新紀錄](https://claude.com/changelog)。",
  },
];

export const compare: { lead: string; table: Table; note: string } = {
  lead: "這張表照 2026-12-23 的官方功能說明整理，**沒有拿同一題實測**。「先試」不代表比較好，手邊已經有的工具也可以先用。Gemini Notebook 就是以前的 NotebookLM。",
  table: {
    head: ["你要做的事", "先試", "為什麼"],
    rows: [
      ["上傳一批文獻，只根據它們問答", "Gemini Notebook", "只用你給的來源回答，點引文會跳回原文"],
      ["把錄音轉成逐字稿（不含病人，已取得同意）", "Gemini Notebook", "匯入音訊會轉逐字稿，語言清單有繁體中文"],
      ["檔案都在 Google Drive", "Gemini", "可以直接從 Drive 加檔案"],
      ["只做文字問答，不想付費", "手邊任何一家的免費版", "Claude、ChatGPT、Gemini、Gemini Notebook 都有免費版"],
      ["整理電腦裡的一個資料夾", "Claude、ChatGPT 或 Gemini 的桌面版", "三家都能在你同意後處理資料夾，能不能用看方案和系統"],
      ["做網頁、反覆改一整個專案", "Claude Code 或 Codex（ChatGPT 的寫程式工具）", "都能讀寫整個資料夾。Claude Code 要 Pro；Codex 免費版可用，量比較少"],
      ["做一頁可以按、可以分享的衛教頁", "Claude 的 Artifacts", "免費版就有"],
      ["畫照片風格的圖", "ChatGPT 或 Gemini", "官方方案頁列有產生圖片"],
      ["上網找資料，寫成附來源的長報告", "ChatGPT、Gemini 的 Deep Research，或 Claude 的研究", "前兩家免費版有限量，Claude 要付費方案"],
      ["確認一篇文獻是不是真的", "PubMed 或 doi.org", "每一家的 AI 都可能說錯"],
      ["內容有病人資料", "都不要貼", "原因看上面的常見問答"],
    ],
  },
  note: "**自己比一次：**拿同一份公開文獻、同一段提示詞，貼到兩個工具。看有沒有答錯、出處點不點得開、你改了幾分鐘。留下改最少的那個。",
};

export const cases: { title: string; what: string; lesson: string }[] = [
  {
    title: "請它整理桌面，照片資料夾不見了",
    what: "2026 年 2 月，一位使用者 [在 X 上說](https://x.com/Nick_Davidov/status/2019982510478995782)，他請 Claude Cowork 整理太太的桌面，也同意它刪 Office 暫存檔。它在改名時誤刪了整個照片資料夾。[媒體轉述](https://futurism.com/artificial-intelligence/claude-wife-photos)，垃圾桶裡找不到，最後靠 iCloud 救回來。這是當事人自己的說法，沒有查到 Anthropic 的回應。",
    lesson: "先複製一份，讓它在副本上做。只給它一個專用資料夾。同意刪除以前，先請它列出要刪的檔案。順便確認你的雲端備份真的有開。做法看 [第 12 章](claude-guide/12/)。",
  },
  {
    title: "一份 Word 檔裡，藏了給 AI 看的指令",
    what: "2026 年 1 月，資安公司 [PromptArmor 示範](https://www.promptarmor.com/resources/claude-cowork-exfiltrates-files)：一份假裝成技能的 Word 檔，裡面藏了白色小字。使用者請 Claude Cowork 用它做事，它就照著藏起來的指令，把資料夾裡的檔案傳給攻擊者。示範用的是範例檔案，沒有真的受害者。[Anthropic 在 5 月的文章](https://www.anthropic.com/engineering/how-we-contain-claude) 說，這類外傳路徑已經補上。",
    lesson: "補上的是那一條路，藏指令的手法還在。來路不明的檔案、技能和外掛，不要放進工作資料夾；那個資料夾裡也不要放機密檔案。",
  },
];

export const words: { t: string; zh: string; d: string }[] = [
  { t: "token", zh: "詞元", d: "AI 讀寫文字的最小單位，額度和長度都用它算。像點滴的滴數：你看到一袋，機器算的是一滴一滴。" },
  { t: "context", zh: "上下文", d: "這次對話裡它現在看得到的全部內容，有上限。像工作車的檯面，太滿就要收一收。" },
  { t: "prompt", zh: "提示詞", d: "你打給它的話。像交班，講得清楚，接的人才做得對。" },
  { t: "model", zh: "模型", d: "實際在回答的那顆 AI，有快的、有強的。像同一科的不同人力，小事不必每次都找主治醫師。" },
  { t: "effort", zh: "思考程度", d: "回答前要想多深，想越深用越多額度。像快速評估和完整評估，看情況選。" },
  { t: "hallucination", zh: "幻覺", d: "把沒有根據的內容說得很像真的。像沒查證的口頭轉述，要回頭看病歷。" },
  { t: "Artifact", zh: "成品", d: "在對話旁邊另外開的網頁、文件或圖，可以修改和分享。像討論完寫在白板上的結論。" },
  { t: "Project", zh: "專案", d: "把同一件事的檔案、指示和對話放在一起。像一個主題的資料夾。" },
  { t: "Cowork", zh: "交辦模式", d: "Claude 裡的一個功能，可以讀寫你電腦的資料夾、做比較長的工作，要付費方案。像把整件事交給同事，做好再拿回來看。官方正在把它和一般聊天合併，你的畫面可能沒有這個名稱。" },
  { t: "Skill", zh: "技能", d: "一份寫好的做事步驟，需要時它會拿出來照做。像單位的標準作業流程。" },
  { t: "connector", zh: "連接器", d: "讓 Claude 連到雲端硬碟、信箱等服務。像給它一張限定區域的門禁卡。" },
  { t: "MCP", zh: "工具接上 AI 的共同規格", d: "連接器背後用的就是它。官方的比喻是 USB-C：同一種插孔，接不同設備。" },
  { t: "plugin", zh: "外掛", d: "把幾個技能和工具打包，一次裝好。像換藥包，要用的東西都在裡面。" },
  { t: "subagent", zh: "子代理", d: "主對話派出去做一件事的幫手，做完只回報摘要。像請同事查資料，回來跟你說重點。" },
  { t: "session", zh: "工作階段", d: "一次連續的對話或工作。像一個班次，下一班要靠交班才知道前面的事。" },
  { t: "CLAUDE.md", zh: "規則檔", d: "放在資料夾裡的說明檔，Claude Code 每次開工都會先讀。像貼在護理站的單位常規。" },
  { t: "memory", zh: "記憶", d: "跨對話留下來的重點，可以看，也可以刪。像老同事記得你的習慣，偶爾會記錯。" },
  { t: "permission mode", zh: "權限模式", d: "決定它動手前要不要先問你。像新人階段，先問過再做。" },
  { t: "checkpoint", zh: "檢查點", d: "它改檔案前自動存的狀態，可以用 `/rewind` 退回。像遊戲存檔，但不是每樣東西都存得到。" },
  { t: "compaction", zh: "壓縮", d: "對話太長時，把前面濃縮成摘要，細節可能會掉。像把長篇紀錄寫成交班重點。" },
  { t: "prompt injection", zh: "提示注入", d: "有人把指令藏在檔案或網頁裡，騙 AI 照做。像病歷裡夾了一張假醫囑。" },
  { t: "repo", zh: "儲存庫", d: "repository 的簡稱：一個專案的資料夾，加上它全部的修改紀錄。像一本完整的病歷，翻得到以前每一頁。" },
  { t: "commit", zh: "提交", d: "把這次修改存成一筆有說明的紀錄。像寫完一筆護理紀錄並簽名。" },
  { t: "diff", zh: "差異", d: "列出加了哪幾行、刪了哪幾行。像 Word 的追蹤修訂。" },
  { t: "pull request（PR）", zh: "合併申請", d: "請人把這些修改放進專案的申請，同意合併才會生效。像修訂好的 SOP 送主管簽核。" },
  { t: "terminal", zh: "終端機", d: "用打字下指令操作電腦的視窗，不用點選單。" },
];

const A = "https://academy.claude.com/zh-TW/courses/";
export const courses: { label: string; href: string; note: string }[] = [
  { label: "Claude Academy 首頁", href: "https://academy.claude.com/zh-TW", note: "官方免費課程都在這裡，不登入也能看。文字是繁體中文，影片多為英文。" },
  { label: "Claude 101", href: `${A}claude-101`, note: "9 堂，1.5 小時。給第一次用的人。" },
  { label: "Claude Code 101", href: `${A}claude-code-101`, note: "12 堂，1.5 小時。要做網頁、小工具的人。" },
  { label: "Claude Cowork 簡介", href: `${A}introduction-to-claude-cowork`, note: "14 堂，2.5 小時。要整理檔案、做文件的人。" },
  { label: "代理技能簡介", href: `${A}introduction-to-agent-skills`, note: "6 堂，1 小時。想把流程做成 Skill 的人。" },
  { label: "AI 能力與限制", href: `${A}ai-capabilities-and-limitations`, note: "13 堂，3.5 小時。想知道它會錯在哪裡的人。" },
  { label: "AI 流暢度：框架與基礎", href: `${A}ai-fluency-framework-foundations`, note: "14 堂，4 小時。所有人。" },
  { label: "給教育工作者的 AI 流暢度", href: `${A}ai-fluency-for-educators`, note: "4 堂，1.5 小時。護理教師。" },
  { label: "教授 AI 流暢度", href: `${A}teaching-ai-fluency`, note: "7 堂，4.5 小時。要開課教 AI 的老師。" },
  { label: "學生的 AI 流暢度", href: `${A}ai-fluency-for-students`, note: "5 堂，3 小時。學生。" },
  { label: "科學家的 AI 流暢度（測試版）", href: `${A}ai-fluency-for-scientists`, note: "40 堂，3 小時。研究生。" },
  { label: "Claude Code 桌面版入門", href: "https://code.claude.com/docs/zh-TW/desktop-quickstart", note: "官方文件，繁體中文。" },
  { label: "Claude 說明中心", href: "https://support.claude.com/zh-TW/", note: "查按鈕和帳號問題。中文說明的按鈕名稱，可能和你畫面上的字不同。" },
  { label: "臺灣學術倫理教育資源中心", href: "https://ethics.moe.edu.tw/", note: "教育部的網站，首頁列有《生成式AI用於學術研究問答集》。" },
];
