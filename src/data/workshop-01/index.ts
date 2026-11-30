/**
 * 01 AI 陪你做研究：兩天工作坊的資料。
 * 議程、課前清單、每一站的提示詞都在這裡；講稿在 s1-script.md（之後 s2…s6）。
 */

export const workshop = {
  slug: "ai-research",
  title: "AI 陪你做研究",
  sub: "兩天工作坊：從一個臨床疑問，走到一份自審過的研究計畫",
  tools: "Claude 或 ChatGPT（免費版也可以）",
  topicRule: "題目自己找：從你在臨床上卡住的那一刻開始。",
};

export const agenda = [
  {
    day: "第一天",
    theme: "從問題到讀懂文獻",
    rows: [
      { time: "09:00–09:20", what: "報到、環境檢查", station: 0 },
      { time: "09:20–10:50", what: "第 1 站　把臨床疑問寫成 PICO", station: 1 },
      { time: "10:50–11:10", what: "休息", station: 0 },
      { time: "11:10–12:40", what: "第 2 站　找文獻：檢索式自己跑", station: 2 },
      { time: "12:40–13:40", what: "午餐", station: 0 },
      { time: "13:40–15:10", what: "第 3 站　讀文獻：筆記長在 Obsidian", station: 3 },
      { time: "15:10–15:30", what: "第一天收尾、今晚的小作業", station: 0 },
    ],
    homework: "從第 2 站的檢索結果挑 6 篇摘要，加進 Zotero（20 分鐘內做得完）。",
  },
  {
    day: "第二天",
    theme: "從證據到寫成計畫",
    rows: [
      { time: "09:00–09:15", what: "回顧第一天", station: 0 },
      { time: "09:15–10:45", what: "第 4 站　整理證據", station: 4 },
      { time: "10:45–11:05", what: "休息", station: 0 },
      { time: "11:05–12:35", what: "第 5 站　寫作：AI 改語氣，不改主張", station: 5 },
      { time: "12:35–13:35", what: "午餐", station: 0 },
      { time: "13:35–15:05", what: "第 6 站　研究計畫書與補助提案", station: 6 },
      { time: "15:05–15:30", what: "成果分享、收尾", station: 0 },
    ],
  },
];

export const prep = [
  { what: "一台筆電", how: "兩天都要用。" },
  { what: "Claude 或 ChatGPT，已經登入", how: "免費版也可以。兩個都有更好，可以互相比較。" },
  {
    what: "Zotero 10＋ZotMax（要用 Notion 的話也準備好）",
    how: "第 3 站要用。照「工具準備站」的截圖一步一步裝，大約 20 分鐘。",
    href: "tools/",
    label: "打開工具準備站",
  },
  {
    what: "Obsidian",
    how: "第 3 站要用。可以直接用 Obsidian 研究筆記課的起點 vault。",
    href: "https://bobyu89.github.io/obsidian-research-notes/prep/",
    label: "Obsidian 課前準備",
  },
  { what: "想一想：最近在臨床上卡住的時刻", how: "不用寫成題目，第 1 站會一起找。不能有病人資料。" },
];

export const stations = [
  { no: 1, title: "把臨床疑問寫成 PICO", output: "一句 PICO 問題，加上刪掉的版本", ready: true },
  { no: 2, title: "找文獻：檢索式自己跑", output: "一張可以重跑的檢索紀錄表", ready: true },
  { no: 3, title: "讀文獻：筆記長在 Obsidian", output: "三篇有評讀、能回到原文的筆記", ready: true },
  { no: 4, title: "整理證據", output: "一張文獻矩陣", ready: true },
  { no: 5, title: "寫作：AI 改語氣，不改主張", output: "一段 APA 7 檢查過的文獻探討", ready: true },
  { no: 6, title: "研究計畫書與補助提案", output: "一份自審紀錄＋AI 使用聲明", ready: false },
];

/* ── 第 1 站 ─────────────────────────────────────────── */

export const s1 = {
  rules: [
    { t: "不打病人的資料", d: "名字、病歷號、床號、認得出是誰的細節，都不要。" },
    { t: "AI 說的都要查", d: "每一個事實、每一篇文獻，自己查過才算數。" },
    { t: "判斷是你的", d: "AI 寫得再好，簽名的是你。" },
  ],
  moments: [
    "上個月，有哪一件事你做了，但不太確定這樣做對不對？",
    "有哪一個衛教，你講了三次，病人或家屬還是做不對？",
    "有哪一個做法，兩位學姊、學長教你的不一樣？",
  ],
  // 寫不出來的人可以從這裡挑一個情境，改成自己單位的版本
  ideas: [
    "住院老人夜裡下床跌倒：離床警報器到底有沒有用？",
    "加護病房病人早一點下床活動，譫妄會不會比較少？",
    "化療時口含冰塊，口腔黏膜炎會不會比較輕？",
    "中心靜脈導管病人用氯己定擦澡，血流感染會不會比較少？",
    "失智症家屬在病人出院後第一個月，照顧起來是什麼感覺？",
    "新進護理師第一次獨立上夜班，最擔心的是什麼？",
  ],
  types: [
    { id: "pico", label: "介入、診斷、預後、病因", hint: "想比較做法、找原因、預測結果 → PICO" },
    { id: "pico-q", label: "經驗、感受、意義", hint: "想了解人怎麼經歷一件事 → PICo（質性）" },
  ],
  askPrompt: `你是一位護理研究的指導老師。我會告訴你一個我在臨床上卡住的時刻。
請遵守：
1. 不要給我答案，也不要替我寫研究問題或 PICO。
2. 一次只問我一個問題，等我回答再問下一個。
3. 幫我想清楚：對象是誰、在什麼情境、我想比較什麼、我在意的結果是什麼、要怎麼知道結果有沒有變。
4. 問完四到六個問題就停下來，說「可以自己寫了」。

我卡住的時刻是：{moment}`,
  checkPrompt: `這是我寫的研究問題：{question}

請用 FINER 原則（可行、有趣、新穎、合乎倫理、相關），每一項說一個你會擔心的地方。
請不要改寫我的問題，也不要給我新的版本。`,
  finer: [
    { k: "F", name: "可行", ask: "畢業前，找得到這群人、量得到這個結果嗎？" },
    { k: "I", name: "有趣", ask: "你自己想知道答案嗎？" },
    { k: "N", name: "新穎", ask: "有沒有一點點是還沒被回答的？" },
    { k: "E", name: "合乎倫理", ask: "會不會讓病人多承受不必要的風險？" },
    { k: "R", name: "相關", ask: "答案出來，會改變臨床上的什麼？" },
  ],
};

/* ── 第 2 站（太空主題：在文獻宇宙裡找星星） ─────────────── */

export const s2 = {
  // 每個 PICO 概念變成一團「星系」：同一個星系裡的詞用 OR，星系之間用 AND
  concepts: [
    { k: "p", label: "P 對象", hint: "例如：older adults, inpatients, aged" },
    { k: "i", label: "I 介入／暴露", hint: "例如：bed alarm, exit alarm" },
    { k: "c", label: "C 比較", hint: "通常不放進檢索式，先寫下來就好" },
    { k: "o", label: "O 結果", hint: "例如：accidental falls, falls" },
  ],
  synonymPrompt: `我的研究問題是：{question}

請把它拆成 P、I、C、O 四個概念。每個概念列出：
1. 常見的英文同義詞、不同拼法、縮寫
2. 可能對應的 MeSH 詞，每一個都標註「需要到 MeSH Browser 確認」

不要幫我寫檢索式，也不要推薦任何文獻。`,
  // 示範用：故意請 AI 直接給文獻，再一篇一篇查
  fakePrompt: `請給我五篇關於「{topic}」的研究文獻，附上作者、年份、期刊、DOI。`,
  fakeChecks: ["PubMed 查得到標題", "作者對", "期刊、年份對", "DOI 打得開", "內容真的在講這件事"],
  tunePrompt: `我在 PubMed 用這個檢索式：
{query}

找到 {n} 篇，我覺得{feel}。
請建議我可以怎麼調整（加或拿掉哪些詞、要不要用欄位標籤），每一個調整都說明理由。
不要推薦任何文獻。`,
  fakeStudy: {
    text: "2023 年一項研究請 ChatGPT 寫 84 篇短文獻回顧，逐一查證 636 筆引用：GPT-3.5 有 55% 是編造的，GPT-4 有 18%。就算是真的文獻，也分別有 43% 和 24% 的作者、年份、期刊等資料有錯。",
    cite: "Walters & Wilder（2023），Scientific Reports, 13, 14045",
    href: "https://doi.org/10.1038/s41598-023-41032-5",
  },
  links: [
    { label: "MeSH Browser", href: "https://meshb.nlm.nih.gov/" },
    { label: "PubMed", href: "https://pubmed.ncbi.nlm.nih.gov/" },
    { label: "ZotMax 醫學文獻快速搜尋", href: "https://bobyu89.github.io/ZotMax/search.html" },
  ],
};

/* ── 第 3 站（黑魔法森林主題：解讀魔法書） ───────────────── */

export const s3 = {
  // 研究設計 → 對應的評讀工具（JBI、CASP 都有的就兩個都列）
  designs: [
    { id: "rct", label: "隨機對照試驗（RCT）", tool: "JBI RCT 評讀表／CASP RCT" },
    { id: "quasi", label: "類實驗研究", tool: "JBI 類實驗研究評讀表" },
    { id: "cohort", label: "世代研究", tool: "JBI 世代研究評讀表／CASP 世代研究" },
    { id: "cc", label: "病例對照研究", tool: "JBI 病例對照研究評讀表／CASP 病例對照" },
    { id: "cross", label: "橫斷性研究", tool: "JBI 分析性橫斷研究評讀表" },
    { id: "qual", label: "質性研究", tool: "JBI 質性研究評讀表／CASP 質性研究" },
    { id: "sr", label: "系統性回顧", tool: "JBI 系統性回顧評讀表／CASP 系統性回顧" },
    { id: "other", label: "其他／不確定", tool: "先問老師，或對照 JBI 的工具清單" },
  ],
  steps: ["加進 Zotero", "ZotMax 同步到 Obsidian", "自己評讀完", "AI 摘要逐句對回原文"],
  summaryPrompt: `附件是一篇研究文獻。請用繁體中文寫一份研讀摘要，包含：研究目的、研究設計、對象與人數、介入或暴露、主要結果（含數字）、作者的結論、研究限制。

規則：
1. 每一句後面標註原文的頁碼與段落，例如［p.4 結果第 2 段］。
2. 原文沒有寫的，不要補充，直接寫「原文未提及」。
3. 不要評論研究品質，評讀我自己做。`,
  verdicts: [
    { id: "yes", label: "原文有寫" },
    { id: "infer", label: "AI 自己推論的" },
    { id: "no", label: "原文找不到" },
  ],
  links: [
    { label: "工具準備站（截圖教學）", href: "../tools/" },
    { label: "ZotMax 安裝精靈", href: "https://bobyu89.github.io/ZotMax/" },
    { label: "ZotMax 文獻評讀表", href: "https://bobyu89.github.io/ZotMax/appraisal.html" },
    { label: "JBI 評讀工具", href: "https://jbi.global/critical-appraisal-tools" },
    { label: "CASP 評讀工具", href: "https://casp-uk.net/casp-tools-checklists/" },
  ],
  homework: "今晚的小作業：從第 2 站的檢索結果再挑 6 篇摘要，加進 Zotero（20 分鐘內做得完）。明天第 4 站要用它們做文獻矩陣。",
};

/* ── 第 4 站（海洋主題：畫一張航海圖） ─────────────────────── */

export const s4 = {
  // 文獻矩陣的欄位（Garrard 的 Matrix Method）
  cols: [
    { k: "who", label: "作者（年）", w: 9 },
    { k: "design", label: "研究設計", w: 8 },
    { k: "n", label: "樣本數", w: 5 },
    { k: "setting", label: "場域／國家", w: 9 },
    { k: "i", label: "介入／暴露", w: 11 },
    { k: "c", label: "比較", w: 8 },
    { k: "o", label: "結果指標", w: 10 },
    { k: "find", label: "主要發現（含數字）", w: 16 },
    { k: "dir", label: "方向", w: 6 },
    { k: "light", label: "評讀", w: 6 },
  ],
  dirs: [
    { id: "up", label: "有效" },
    { id: "eq", label: "無差異" },
    { id: "down", label: "有害" },
    { id: "mix", label: "不一致" },
  ],
  lights: [
    { id: "g", label: "可以用" },
    { id: "y", label: "小心用" },
    { id: "r", label: "先不用" },
  ],
  currentPrompt: `下面是我整理的文獻矩陣（每一列是一篇研究）：

{matrix}

請幫我：
1. 找出結果互相矛盾的研究（例如有的有效、有的無差異），列出是哪幾篇。
2. 對每一組矛盾，列出「可能的原因」，只能從矩陣裡看得到的差異推測（研究設計、對象、場域、介入強度、結果指標、追蹤時間）。
3. 每一個推測都標明「矩陣裡的哪一欄支持這個推測」。

規則：不要加入矩陣以外的研究或數據；不要下結論說哪一篇是對的。`,
  prisma: [
    { k: "id", label: "資料庫找到的紀錄" },
    { k: "dup", label: "篩選前移除（重複等）" },
    { k: "ex1", label: "看標題摘要後排除" },
    { k: "nr", label: "找不到全文" },
    { k: "ex2", label: "讀全文後排除" },
  ],
  synth: [
    { k: "say", label: "目前的證據大致說" },
    { k: "split", label: "不一致的地方是" },
    { k: "why", label: "我認為可能的原因是" },
    { k: "gap", label: "還沒有被回答的是" },
  ],
  links: [
    { label: "工具準備站", href: "../tools/" },
    { label: "PRISMA 2020 流程圖（官方）", href: "https://www.prisma-statement.org/prisma-2020-flow-diagram" },
  ],
};

/* ── 第 5 站（毛線工坊主題：織一段文獻探討） ─────────────── */

export const s5 = {
  // 段落骨架：四股線織成一段
  frame: [
    { k: "claim", label: "主張句", hint: "這一段要讓讀者相信什麼？一句話。", from: "say" },
    { k: "evid", label: "證據句（附引用）", hint: "哪幾篇支持？寫出（作者，年份）。", from: "" },
    { k: "split", label: "分岔與原因", hint: "哪裡不一致？可能的原因？", from: "split" },
    { k: "gap", label: "缺口", hint: "還沒被回答的是什麼？（你的研究要站的位置）", from: "gap" },
  ],
  polishPrompt: `下面是我寫的一段文獻探討。請幫我把文字改得更通順、更像學術寫作。

規則：
1. 不要改變任何主張、結論或因果方向。
2. 不要加入我沒寫的事實、數字、研究或引用。
3. 所有（作者，年份）的引用原樣保留，不要改、不要刪、不要新增。
4. 改完後，條列你改了哪些地方、為什麼改。

我的段落：
{para}`,
  apa: [
    "文中引用格式一致：（作者，年份）或 作者（年份）",
    "1–2 位作者每次都列出；3 位以上從第一次就寫「第一作者等」／「et al.」",
    "同一個括號引用多篇時，依第一作者姓氏排序，用分號隔開",
    "文中每一個引用，參考文獻都找得到；參考文獻每一篇，文中都有引用",
    "直接引用原句時，加上頁碼",
    "參考文獻有 DOI 的，寫成 https://doi.org/ 開頭的網址",
  ],
  log: [
    { k: "tool", label: "我用了哪個 AI" },
    { k: "did", label: "AI 幫我做了什麼" },
    { k: "kept", label: "我沒有接受的修改" },
  ],
  links: [
    { label: "APA 7 官方：文中引用", href: "https://apastyle.apa.org/style-grammar-guidelines/citations" },
    { label: "apa7-master Skill", href: "https://github.com/bobyu89/nursing-claude-skills" },
  ],
};
