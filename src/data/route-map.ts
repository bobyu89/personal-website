/**
 * 研究路線地圖：護理研究 × AI。
 * 架構與「AI 界線」的概念參考自〈AI 賦能學術研究與寫作資源地圖〉（研究者基地 Vista Cheng，CC BY 4.0），
 * 內容改寫成護理與實證情境。站內連結不加開頭斜線，頁面會補上 base。
 */

export interface StopLink {
  label: string;
  href: string;
  note: string;
}
export interface Stuck {
  says: string;
  first: string;
}
export interface Stop {
  no: string;
  id: string;
  title: string;
  solves: string;
  can: string;
  stuck: Stuck[];
  links: StopLink[];
  line: string;
  check: string[];
}

/** 頁首：AI 可以幫忙 vs 一定由你來做 */
export const split = [
  { ai: "初篩、整理、比對文獻", you: "決定臨床問題要問什麼" },
  { ai: "追問你，幫你把 PICO 想清楚", you: "決定收錄標準和檢索式" },
  { ai: "先寫一份讀書筆記草稿", you: "評讀：這篇可不可信、用不用得上" },
  { ai: "指出段落不清楚、論證跳躍的地方", you: "詮釋證據、提出主張" },
  { ai: "檢查 APA 格式、引用對不對得上", you: "回原文查證每一筆引用" },
  { ai: "扮演審查委員、口委、病人來提問", you: "回答問題，並為每一個字負責" },
];

export const redLines = [
  { t: "捏造或竄改資料", d: "不管是你自己做的，還是 AI 產生而你沒發現。" },
  { t: "把沒查證過的 AI 參考文獻放進去", d: "AI 給的文獻清單一律當成「待查」，用 DOI 或 PMID 在 PubMed 找到原文才算數。" },
  { t: "把不是自己的判斷掛上自己的名字", d: "核心主張和詮釋是 AI 寫的，你只改了字句，就不是你的研究。" },
];

export const patientRule = {
  t: "護理多一條：病人資料不進 AI",
  d: "姓名、病歷號、床號、認得出是誰的細節，都不放進任何雲端 AI。研究資料要先去識別化，而且只在 IRB 核定的範圍內使用。",
};

/** 依卡住的事找站 */
export const tasks = [
  { says: "我不確定研究裡哪些事可以用 AI", to: "s00" },
  { says: "我只知道哪裡怪怪的，寫不成一個問題", to: "s01" },
  { says: "搜出來不是幾萬篇，就是零篇", to: "s02" },
  { says: "下載了一堆 PDF，不知道先讀哪一篇", to: "s03" },
  { says: "讀了二十篇，還是說不出結論", to: "s04" },
  { says: "看到 RR、CI、p 值就想跳過", to: "s05" },
  { says: "文獻探討寫成甲說、乙說、丙說", to: "s06" },
  { says: "不知道用了 AI 要寫在哪裡", to: "s07" },
  { says: "研究做完了，只有一篇沒人看的論文", to: "s08" },
  { says: "每週都在做一樣的整理，好累", to: "s09" },
];

/** 依身分 */
export const roles = [
  { who: "臨床護理師", why: "要做實證報告、讀書報告、專案", order: ["01", "02", "03", "04", "05", "08"] },
  { who: "護理研究生", why: "要寫論文、投稿、口試", order: ["00", "01", "02", "03", "04", "05", "06", "07"] },
  { who: "老師、帶學生的學姊學長", why: "要定課堂與實驗室的 AI 規範", order: ["00", "07", "09"] },
];

export const stops: Stop[] = [
  {
    no: "00",
    id: "s00",
    title: "先修：AI 用在研究裡的界線",
    solves: "還沒開始用 AI 之前，先知道哪些事可以交出去、哪些一定自己做，用了之後怎麼交代。",
    can: "說得出三條紅線，能把自己研究的每一個步驟，放到「我主導、AI 輔助、AI 代勞」其中一格。",
    stuck: [
      {
        says: "大家都在用 AI，我不知道哪裡會踩線。",
        first: "把研究從問題到投稿列成八個步驟，每一步旁邊寫「我主導」「AI 輔助」或「AI 代勞」。寫「AI 代勞」的，多半要收回來自己做；拿去和指導老師討論。",
      },
    ],
    links: [
      { label: "打造你的 AI 研究團隊｜第 7 站 守門", href: "workshop/ai-team/#u7", note: "交出去之後，誰檢查？" },
      { label: "AI 陪你做研究｜第 1 站", href: "workshop/ai-research/1/", note: "開課先講的三條規則" },
      { label: "AI Agent 學習地圖｜研究人員延伸路線", href: "https://wenyuchiou.github.io/awesome-agentic-ai-zh/branches/for-researcher/", note: "核對引用、哪些資料不能上傳、留下可重現的紀錄" },
    ],
    line: "研究問題、評讀與詮釋、引用查證、作者掛名，這四件事不交給 AI。",
    check: [
      "我說得出這次用 AI 做了哪幾件事，每一件都留了紀錄。",
      "交出去的每一段文字，我都能逐字負責。",
      "我知道我的學校、單位或目標期刊對 AI 的規定寫在哪裡。",
    ],
  },
  {
    no: "01",
    id: "s01",
    title: "問題：把臨床疑問寫成 PICO",
    solves: "把「這樣做好像不太對」變成一句查得到證據的問題。",
    can: "寫得出一句 PICO（或質性的 PICo）問題，說得出它為什麼在臨床上重要。",
    stuck: [
      {
        says: "我只知道哪裡怪怪的，寫不成一個問題。",
        first: "寫下上個月一件「做了，但不確定對不對」的事，照 P、I、C、O 四格填。填不出來的那一格，就是你還沒想清楚的地方。",
      },
      {
        says: "老師說我的題目太大。",
        first: "把 P 縮到一個單位、一種病人，把 O 縮到一個量得到的結果。例如從「老人跌倒」縮成「內科病房夜間下床的老人，離床警報器有沒有減少跌倒」。",
      },
    ],
    links: [
      { label: "AI 陪你做研究｜第 1 站 PICO", href: "workshop/ai-research/1/", note: "請 AI 追問你，但不替你寫" },
    ],
    line: "AI 可以一次問你一個問題，幫你想清楚；但要問什麼，是你決定的。",
    check: ["問題是一句話，P、I、C、O 每一格都具體。", "說得出這個問題的答案，會改變臨床上的哪一個做法。"],
  },
  {
    no: "02",
    id: "s02",
    title: "找文獻：檢索式自己跑",
    solves: "把 PICO 拆成檢索式，在資料庫裡查過，留下別人可以重跑的紀錄。",
    can: "有一張檢索紀錄表：資料庫、日期、檢索式、筆數；候選文獻每一筆都查過 DOI 或 PMID。",
    stuck: [
      {
        says: "搜出來不是幾萬篇，就是零篇。",
        first: "PICO 每一格列出同義詞和 MeSH，同一格用 OR 接，不同格用 AND 接。先只放 P 和 I，筆數太多再加 O。",
      },
      {
        says: "AI 給我的文獻，我查不到。",
        first: "這很常見，不是你查錯。一篇研究請 ChatGPT 寫文獻回顧，GPT-3.5 給的引用有 55% 是捏造的，GPT-4 也有 18%。把 DOI 或 PMID 貼到 PubMed 查，查不到的直接刪掉。",
      },
    ],
    links: [
      { label: "AI 陪你做研究｜第 2 站", href: "workshop/ai-research/2/", note: "一張可以重跑的檢索紀錄表" },
      { label: "ZotMax", href: "https://bobyu89.github.io/ZotMax/", note: "在 Zotero 裡快速搜尋文獻" },
      { label: "打造你的 AI 研究團隊｜第 5 站", href: "workshop/ai-team/#u5", note: "讓 Claude 接上 PubMed 查文獻" },
    ],
    line: "檢索式和收錄標準你定。AI 直接給的文獻清單，一律當成待查。",
    check: ["檢索式、資料庫、日期都記下來，別人照著跑會得到一樣的結果。", "每一筆候選文獻，我都在 PubMed 或期刊網站看過原文頁面。"],
  },
  {
    no: "03",
    id: "s03",
    title: "讀文獻與評讀：讀得懂、記得住、找得回",
    solves: "先讀對的那幾篇，讀完留下一則能回到原文的筆記。",
    can: "有三篇以上的文獻筆記，每一則都有評讀結果，連得回原文的頁碼。",
    stuck: [
      {
        says: "下載了一堆 PDF，不知道先讀哪一篇。",
        first: "先只看摘要，標出研究設計。系統性回顧、隨機對照試驗先讀，其他的等一下再說。",
      },
      {
        says: "讀完就忘，要寫的時候找不到。",
        first: "每篇一則筆記，第一行寫一句「這篇對我的問題說了什麼」，後面附原文頁碼。筆記放進 Obsidian，以後用關鍵字就找得回來。",
      },
    ],
    links: [
      { label: "AI 陪你做研究｜第 3 站", href: "workshop/ai-research/3/", note: "筆記長在 Obsidian" },
      { label: "Obsidian 研究筆記課", href: "workshop/obsidian/", note: "Zotero、ZotMax、Obsidian 串起來" },
      { label: "ZotMax", href: "https://bobyu89.github.io/ZotMax/", note: "PDF 劃線、筆記、評讀表" },
    ],
    line: "AI 可以先寫一份讀書筆記草稿；這篇可不可信、用不用得上，你回原文看過才下結論。",
    check: ["每一則筆記都標了研究設計，也做了評讀（例如用 CASP 或 JBI 的檢核表）。", "筆記裡每一個數字，我都對過原文。"],
  },
  {
    no: "04",
    id: "s04",
    title: "整理證據：做一張文獻矩陣",
    solves: "把一篇一篇的文獻，攤成一張可以比較的表，看出哪裡一致、哪裡不一致。",
    can: "有一張「文獻 × 欄位」的矩陣，說得出證據大致指向哪裡、還缺什麼。",
    stuck: [
      {
        says: "讀了二十篇，還是說不出結論。",
        first: "開一張表，每一列一篇，欄位是對象、介入、比較、結果、研究設計、限制。填完後，用色筆標出結果一致和不一致的那幾列。",
      },
    ],
    links: [{ label: "AI 陪你做研究｜第 4 站", href: "workshop/ai-research/4/", note: "一張文獻矩陣" }],
    line: "AI 可以幫你填表、對齊欄位；「這些研究合起來代表什麼」要你自己寫。",
    check: ["矩陣裡每一格都回得到原文。", "我寫得出一句：證據大致支持什麼，在哪一群人身上還不清楚。"],
  },
  {
    no: "05",
    id: "s05",
    title: "看懂數字：統計讀得下去",
    solves: "讀結果段時不再跳過數字，知道效果的方向、大小和可信程度。",
    can: "看得懂 RR、OR、平均差和 95% 信賴區間，說得出這個結果在臨床上重不重要。",
    stuck: [
      {
        says: "看到 RR、CI、p 值就想跳過。",
        first: "先只看三件事：效果往哪個方向、有多大、信賴區間有沒有跨過「沒有差別」的那條線（比值看 1，差值看 0）。",
      },
    ],
    links: [{ label: "白話統計學", href: "https://bobyu89.github.io/Statistics-in-Plain-English/", note: "用圖和比喻讀懂統計" }],
    line: "數字由統計軟體算。AI 可以幫你看懂輸出、寫分析程式，但不產生任何數字。",
    check: ["我能用一句白話說出主要結果，不用到「顯著」兩個字。", "我寫出來的每一個數字，都來自原文或我自己跑的分析。"],
  },
  {
    no: "06",
    id: "s06",
    title: "寫作與引用：AI 改語氣，不改主張",
    solves: "把文獻摘要寫成有主張、有比較的文獻探討，引用一鍵排好。",
    can: "每一段的第一句都是主張；參考文獻全部由 Zotero 產生，符合 APA 7。",
    stuck: [
      {
        says: "文獻探討寫成甲說、乙說、丙說。",
        first: "把每段第一句改成你的主張，例如「多數研究支持……，但對象集中在……」，文獻放在括號裡當證據。",
      },
      {
        says: "參考文獻格式排到快崩潰。",
        first: "引用一律從 Zotero 插入，不手打。送出前再用 APA 7 檢查 Skill 對一次內文和清單。",
      },
    ],
    links: [
      { label: "AI 陪你做研究｜第 5 站", href: "workshop/ai-research/5/", note: "一段 APA 7 檢查過的文獻探討" },
      { label: "nursing-claude-skills", href: "https://github.com/bobyu89/nursing-claude-skills", note: "APA 7 引用檢查" },
      { label: "bob-research-skills", href: "https://github.com/bobyu89/bob-research-skills", note: "繁中學術寫作與潤飾" },
    ],
    line: "AI 可以改語氣、指出論證跳躍的地方；主張和詮釋是你的，每一筆引用自己對過原文。",
    check: ["每段第一句的主詞是概念或主張，不是作者名字。", "內文的每一個引用，都在參考文獻清單裡，反過來也是。"],
  },
  {
    no: "07",
    id: "s07",
    title: "投稿、揭露與回覆審查",
    solves: "照實寫 AI 使用揭露，收到審查意見後，有條理地改、有條理地回。",
    can: "有一份照實寫的 AI 使用揭露；回覆信裡每一則意見都對得到修改的位置。",
    stuck: [
      {
        says: "不知道用了 AI 要寫在哪裡。",
        first: "照 ICMJE 的建議：寫作協助寫在致謝；用在資料收集、分析或做圖，寫在研究方法；投稿信也要說明。AI 不能列為作者。送出前，再讀一次目標期刊的規定原文。",
      },
      {
        says: "收到審查意見，不知道從哪裡改起。",
        first: "把每一則意見編號，表格三欄：意見、你怎麼改、改在第幾頁第幾行。不同意的意見，也要有禮貌地說明理由。",
      },
    ],
    links: [{ label: "bob-research-skills", href: "https://github.com/bobyu89/bob-research-skills", note: "三位審稿人模擬、回覆審稿意見" }],
    line: "AI 不能掛名。揭露要寫兩件事：用了什麼、用在哪裡，以及你怎麼查證它的產出。",
    check: ["揭露聲明寫了工具、用途和範圍，也寫了我怎麼查證。", "回覆信裡每一則意見，都對得到修改的位置。"],
  },
  {
    no: "08",
    id: "s08",
    title: "讓研究被看見：一份研究，做成五種形式",
    solves: "研究做完，先想清楚給誰看、要他記住哪一句，再做成衛教單、圖卡、短文或簡報。",
    can: "說得出一句核心訊息，做出一份給病人或同事看得懂的版本。",
    stuck: [
      {
        says: "研究做完了，只有一篇沒人看的論文。",
        first: "寫下三個需要知道這件事的人，各寫一句你希望他記住的話。挑最重要的一個人，先做一張給他的圖卡。",
      },
    ],
    links: [{ label: "讓好內容被看見", href: "workshop/be-seen/", note: "衛教與研究傳播" }],
    line: "AI 可以改寫、排版、做圖；證據只寫到原文說的，原文沒說的就不寫。",
    check: ["每一句衛教內容，都找得到原文的出處。", "我請一位目標讀者看過，他說得出我要他記住的那一句。"],
  },
  {
    no: "09",
    id: "s09",
    title: "把反覆做的事交出去",
    solves: "把每週重複的整理、查詢、格式工作，交給 Claude 的 Project、Skill 或小工具，你留在需要判斷的位置。",
    can: "列得出三件已經交出去的事，每一件都說得出：交出去之後，誰檢查？",
    stuck: [
      {
        says: "每週都在做一樣的整理，好累。",
        first: "列出這週做過的事，標出做了三次以上的。挑一件做錯也不會傷到人的，先交出去。",
      },
    ],
    links: [
      { label: "打造你的 AI 研究團隊", href: "workshop/ai-team/", note: "研究秘書、知識庫、內容產線" },
      { label: "七天做出你的第一個護理小工具", href: "workshop/first-tool/", note: "不會寫程式也能開始" },
    ],
    line: "交出去的是流程，判斷留給自己；每一件交出去的事，都要有人檢查。",
    check: ["交出去的每一件事，我都寫好了檢查的方法。", "沒有任何一個流程會碰到病人資料。"],
  },
];

export const sources = [
  {
    text: "International Committee of Medical Journal Editors. (2026). Recommendations for the conduct, reporting, editing, and publication of scholarly work in medical journals: Artificial intelligence (AI)-assisted technology.",
    href: "https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html",
  },
  {
    text: "Walters, W. H., & Wilder, E. I. (2023). Fabrication and errors in the bibliographic citations generated by ChatGPT. Scientific Reports, 13, 14045.",
    href: "https://doi.org/10.1038/s41598-023-41032-5",
  },
];

export const credit = {
  text: "這張地圖的架構，以及「AI 可以幫忙／一定由你來做」「三條紅線」的概念，參考自〈AI 賦能學術研究與寫作資源地圖〉（研究者基地 Vista Cheng，CC BY 4.0），改寫成護理與實證的版本。",
  href: "https://github.com/iamvista/awesome-ai-academic-research-zh",
};
