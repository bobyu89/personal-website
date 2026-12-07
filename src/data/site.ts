/**
 * 網站上的文字、連結都在這裡（新課程的內容在 courses.ts）。
 * 改這兩個檔案就能更新網站，不需要動版面程式。
 */

export const site = {
  name: "Bob 的學習森林",
  title: "Bob 的學習森林｜護理 × 研究 × AI",
  description:
    "Bob Yu 的學習網站：給護理人的 AI 課程、研究筆記課、文獻工具與 Claude Skills，全部放在同一片森林裡。",
  lang: "zh-Hant-TW",
  // 首頁插畫上方那一行弧形標語
  motto: "慢慢走，有一點光，一次撿一片葉子。",
};

export const contact = {
  email: "bobyu89@gmail.com",
  subject: "從學習森林來的信：",
  links: [
    { label: "GitHub", href: "https://github.com/bobyu89" },
    // 有的話填入網址，留空的不會顯示
    { label: "ORCID", href: "" },
    { label: "Google Scholar", href: "" },
  ],
};

/** 森林住民 */
export const cast = [
  { img: "bear", alt: "穿綠色毛衣、盤腿讀書的熊", name: "熊", role: "森林的主人", text: "最愛在銀杏樹下讀書。研究、文獻、寫作的事，問牠就對了。" },
  { img: "rabbit", alt: "穿芥末黃開襟衫、撐著一片銀杏葉的兔子", name: "兔子", role: "引路員", text: "撐著一片銀杏葉站在路標旁，替第一次來的人指路。" },
  { img: "dog", alt: "圍紅圍巾、穿吊帶褲、拿著信的狗", name: "狗", role: "送信員", text: "叼著信跑來跑去。想合作、想問問題，就交給牠送。" },
] as const;

export const about = {
  heading: "森林的主人",
  body: [
    "我是 Bob，做臨床護理、實證研究、AI 工具，也畫畫。",
    "這裡放的，是我教過的課、為自己和同學寫的工具，照「開始用 AI、做研究、做東西」三條路線排好；工具怎麼裝，放在我的學習檔案庫。每一樣都從同一個問題出發：臨床上反覆出現、卻沒有標準答案的那些時刻，能不能有更好的做法。",
  ],
};

export interface Link {
  title: string;
  sub: string;
  text: string;
  href: string;
  tag: string;
  /** 葉子顏色：ginkgo 金黃、rust 鏽紅、moss 苔綠、amber 琥珀 */
  tone: "ginkgo" | "rust" | "moss" | "amber";
}

/** 工具與 Skill */
export const tools: Link[] = [
  {
    title: "ZotMax",
    sub: "Zotero 10 文獻外掛",
    text: "把 Zotero 裡的文獻、PDF 劃線、筆記與評讀，整理成 Obsidian 筆記或 Notion 資料庫。附安裝精靈、文獻快速搜尋、評讀表。",
    href: "https://bobyu89.github.io/ZotMax/",
    tag: "文獻",
    tone: "ginkgo",
  },
  {
    title: "nursing-claude-skills",
    sub: "護理與生醫研究 Skills",
    text: "APA 7 引用檢查、PRISMA 2020 系統性回顧、混合方法、稿件審查、國考推理等可重複使用的 Claude Skills。",
    href: "https://github.com/bobyu89/nursing-claude-skills",
    tag: "Skill",
    tone: "moss",
  },
  {
    title: "bob-research-skills",
    sub: "個人科研 Skill 集",
    text: "台灣繁中、護理健康科學、APA 7 語境：寫作、潤飾、三位審稿人模擬、回覆審稿意見。",
    href: "https://github.com/bobyu89/bob-research-skills",
    tag: "Skill",
    tone: "amber",
  },
  {
    title: "Skill Bank",
    sub: "1,380 個 Skill 的收藏庫",
    text: "依用途分類：研究學術、臨床護理、技術開發、創意設計、影片動畫……找現成的做法，不用從零開始。",
    href: "https://github.com/bobyu89/skill-bank",
    tag: "收藏",
    tone: "rust",
  },
];
