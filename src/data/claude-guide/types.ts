/**
 * Claude 與 Claude Code 全方位攻略的教材格式。
 * 一章一個檔案（ch01.ts…ch18.ts），頁面 /claude-guide/<章號>/ 全部從資料長出來。
 * 文字裡可以用 **粗體**、`程式字`、[連結文字](網址)；站內網址不加開頭斜線。
 */

export interface UiItem {
  t: string;
  /** btn 一般按鈕、primary 主要按鈕、field 輸入框、toggle 開關、me 你說的話、ai 它的回答、file 檔案、row 選單或設定的一列、h 小標、code 程式字、text 一般文字 */
  k?: "btn" | "primary" | "field" | "toggle" | "me" | "ai" | "file" | "row" | "h" | "code" | "text";
  /** 右邊的小字 */
  r?: string;
  /** 紅色編號，對應步驟裡的 ①②③ */
  n?: number;
  /** 開關的狀態，或這一列目前被選中 */
  on?: boolean;
}

/** 拍不到真畫面時用的示意圖：只畫位置，不仿製官方介面 */
export interface Ui {
  frame: "web" | "app" | "menu" | "phone" | "term";
  /** 視窗標題或網址 */
  bar?: string;
  side?: UiItem[];
  main: UiItem[];
}

export interface Shot {
  /** public/img/claude-guide/<img>.webp */
  img?: string;
  ui?: Ui;
  alt: string;
  cap?: string;
  /** 真實畫面的出處，例如「真實畫面・終端機版 Claude Code・2026-12-23」。ui 不用填，會自動標「示意圖」 */
  from?: string;
}

export interface Table {
  cap?: string;
  head: string[];
  rows: string[][];
}

export interface Step {
  title: string;
  why?: string;
  do: string[];
  prompt?: string;
  /** 提示詞框的標題，預設「提示詞」 */
  promptLabel?: string;
  /** 這個框不是給 AI 的提示詞（例如終端機指令、檔案內容），不收進提示詞頁 */
  notPrompt?: boolean;
  table?: Table;
  shots?: Shot[];
  note?: string;
  warn?: string;
  link?: { label: string; href: string };
}

export interface Chapter {
  no: number;
  part: "start" | "claude" | "code";
  title: string;
  /** 目錄上的一句話 */
  sub: string;
  goal: string;
  time: string;
  /** 需要什麼：方案、電腦、檔案 */
  need: string;
  /** 這章做出什麼 */
  output: string;
  steps: Step[];
  stuck: { q: string; a: string }[];
  check: string[];
  files?: { label: string; href: string; note: string; save?: string }[];
  sources: { label: string; href: string }[];
}
