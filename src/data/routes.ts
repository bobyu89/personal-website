/**
 * 首頁的骨架：三條路線＋工具新手村＋我做的工具。
 * 新增一門課：放進對應路線的 items，照「先上的放前面」排。
 * 外部網站（https 開頭）會自動標「外部網站 ↗」。
 */

export type RouteId = "ai" | "research" | "make";

export interface RouteItem {
  title: string;
  sub: string;
  href: string;
  /** 多久 */
  time: string;
  /** 形式：工作坊、線上課、自學… */
  format: string;
  /** 建議先上哪一門；不用先修就留空 */
  pre?: string;
  /** 課程大綱頁（有的話） */
  outline?: string;
  tone: "ginkgo" | "rust" | "moss" | "amber";
}

export interface Route {
  id: RouteId;
  name: string;
  /** 「你現在想做什麼？」卡片上的那句話 */
  who: string;
  lead: string;
  items: RouteItem[];
  /** 做出來長這樣：作品範例 */
  examples?: { title: string; sub: string; href: string }[];
}

/** 工具新手村：Bob 的學習檔案庫（一個工具一支短片、一份簡報） */
export const archive = {
  name: "Bob 的學習檔案庫",
  href: "https://bobyu89.github.io/phd-forward/",
  topic: (slug: string) => `https://bobyu89.github.io/phd-forward/#/topics/${slug}`,
};

export const routeName: Record<RouteId, string> = {
  ai: "開始用 AI",
  research: "做研究",
  make: "做東西",
};

export const routes: Route[] = [
  {
    id: "ai",
    name: routeName.ai,
    who: "我才剛開始用 AI",
    lead: "先學會跟 AI 一起工作：把事情說清楚、檢查它給的東西、做出一份帶得走的成品。",
    items: [
      {
        title: "Claude 新手上路",
        sub: "找官網、註冊、上傳第一篇論文",
        href: archive.topic("claude"),
        time: "約 10 分鐘",
        format: "短片＋簡報・自學",
        tone: "amber",
      },
      {
        title: "第一次用 AI：10 分鐘先學會檢查",
        sub: "請 AI 摘要一份公開資料，再一句一句對回原文",
        href: "first-ai/",
        time: "10 分鐘",
        format: "站內小練習・網頁學習單",
        tone: "moss",
      },
      {
        title: "AI 不只是聊天",
        sub: "五個護理題目挑一個，做成一份 HTML 簡報帶走",
        href: "https://bobyu89.github.io/AI-hepatbase-learning-system/",
        time: "1 小時",
        format: "實作課・網頁學習單",
        tone: "ginkgo",
      },
      {
        title: "國外高手怎麼用 Claude",
        sub: "115 個可以照著做的操作，附步驟、提示詞和原文連結",
        href: "claude-experts/",
        time: "115 個・挑需要的看",
        format: "站內自學頁・可用關鍵字找",
        tone: "moss",
      },
      {
        title: "Grok Bot 全方位攻略",
        sub: "把事情交給一個有自己電腦的 AI 助理，從安裝做到每週固定幫你工作",
        href: "grok-bot/",
        time: "18 章・每章 15–60 分",
        format: "站內自學頁・網頁步驟",
        tone: "rust",
      },
    ],
  },
  {
    id: "research",
    name: routeName.research,
    who: "我在寫論文、讀很多文獻",
    lead: "照研究路線地圖的十站走：問題、找文獻、讀文獻、整理證據、看懂數字、寫作與投稿。每一站都寫了先看哪支短片、到哪一門課學。",
    items: [
      {
        title: "AI 陪你做研究",
        sub: "從找文獻、讀文獻到寫文獻探討",
        href: "workshop/ai-research/",
        outline: "courses/ai-research-writing/",
        time: "兩天・五站",
        format: "工作坊・學習單＋投影",
        pre: "AI 不只是聊天",
        tone: "ginkgo",
      },
      {
        title: "Obsidian 研究筆記課",
        sub: "Zotero、ZotMax、Obsidian 串成研究第二大腦",
        href: "workshop/obsidian/",
        outline: "courses/obsidian-research-notes/",
        time: "線上 80 分＋工作坊 3 小時",
        format: "線上課＋實體工作坊＋課後自學",
        tone: "moss",
      },
      {
        title: "讀過的，寫得出來",
        sub: "用 ZotMax 和 Obsidian 寫文獻探討：每一句引用都找得回原文和頁碼",
        href: "thesis-writing/",
        time: "六段・每段 30–60 分",
        format: "站內自學頁・網頁步驟",
        pre: "Obsidian 研究筆記課",
        tone: "amber",
      },
      {
        title: "白話統計學",
        sub: "用圖和比喻讀懂統計",
        href: "https://bobyu89.github.io/Statistics-in-Plain-English/",
        time: "逐章自學",
        format: "講義＋每章簡報",
        tone: "amber",
      },
      {
        title: "打造你的 AI 研究團隊",
        sub: "用 Claude 搭出研究秘書、知識庫與內容產線",
        href: "workshop/ai-team/",
        outline: "courses/ai-research-team/",
        time: "七站・每站 90 分",
        format: "工作坊・學習單＋投影",
        pre: "AI 陪你做研究",
        tone: "rust",
      },
    ],
  },
  {
    id: "make",
    name: routeName.make,
    who: "我想自己做出一個東西",
    lead: "不會寫程式也能開始：先做一個解決自己小麻煩的工具，再把好內容做成大家看得懂的樣子；想走更遠，接著讀 AI Agent 學習地圖。",
    items: [
      {
        title: "七天做出你的第一個護理小工具",
        sub: "Vibe Coding 實作：不會寫程式也能開始",
        href: "workshop/first-tool/",
        outline: "courses/first-ai-tool/",
        time: "七天・每天 30–60 分",
        format: "自學＋三次線上集合",
        pre: "AI 不只是聊天",
        tone: "ginkgo",
      },
      {
        title: "讓好內容被看見",
        sub: "一份研究，做成五種形式",
        href: "workshop/be-seen/",
        outline: "courses/be-seen/",
        time: "六站・每站 60–90 分",
        format: "工作坊・學習單＋投影",
        tone: "rust",
      },
      {
        title: "AI Agent 學習地圖",
        sub: "Wenyu Chiou 整理的繁中 awesome-agentic-ai-zh：從用 Claude Code 把工作做完，到自己打造 Agent",
        href: "https://wenyuchiou.github.io/awesome-agentic-ai-zh/",
        time: "自學・約 8–10 週起",
        format: "線上文件站・開源自學地圖",
        pre: "七天做出你的第一個護理小工具",
        tone: "moss",
      },
    ],
    examples: [
      { title: "cdss-training", sub: "可追溯的 AI 臨床推理訓練", href: "https://bobyu89.github.io/cdss-training-site/" },
      { title: "班守 ShiftGuard", sub: "排班與人力缺口決策支援", href: "https://bobyu89.github.io/nursing-agent/" },
    ],
  },
];

/** 工具新手村：每個工具一支兩分鐘短片＋一份簡報（在學習檔案庫） */
export const village = [
  { name: "AI 研究地鐵圖", text: "70 秒看懂 AI 怎麼陪你跑完一條研究線", slug: "opening" },
  { name: "Claude", text: "讀文獻、寫作的 AI 助理", slug: "claude" },
  { name: "Codex", text: "用說的請它寫 R／Python 分析程式", slug: "codex" },
  { name: "Zotero＋ZotMax", text: "收文獻、一鍵引用，再整理進筆記", slug: "zotero" },
  { name: "Obsidian＋Markdown", text: "會連起來的研究筆記", slug: "obsidian" },
  { name: "Notion", text: "文獻追蹤表、論文進度與研究室管理", slug: "notion" },
];

/** 研究路線地圖：每一站先看哪幾支工具短片暖身（stop id → village slug） */
export const warmup: Record<string, string[]> = {
  s00: ["opening", "claude"],
  s02: ["zotero"],
  s03: ["zotero", "obsidian"],
  s04: ["notion"],
  s05: ["codex"],
  s06: ["zotero"],
};
