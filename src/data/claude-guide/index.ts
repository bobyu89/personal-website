import type { Chapter } from "./types";

export type { Chapter, Step, Shot, Ui, UiItem, Table } from "./types";

const files = import.meta.glob<{ default: Chapter }>("./ch*.ts", { eager: true });
export const chapters: Chapter[] = Object.values(files)
  .map((m) => m.default)
  .sort((a, b) => a.no - b.no);

export const guide = {
  title: "Claude 與 Claude Code 全方位攻略",
  sub: "不會寫程式也跟得上：一步一張圖，從第一次交辦，做到自己的網頁上線",
  key: "forest-claude-guide",
  checked: "2026-12-23",
  unofficial: "這是 Bob 整理的學習教材，不是 Anthropic 的官方教材。",
};

export const parts: { id: Chapter["part"]; name: string; lead: string }[] = [
  { id: "start", name: "開始之前", lead: "選對工具、選對模型，先把安全設定好。" },
  { id: "claude", name: "上篇：Claude", lead: "在網頁或桌面 app 裡交辦工作，把成品拿回來檢查。" },
  { id: "code", name: "下篇：Claude Code", lead: "讓它在你電腦的資料夾裡做事：整理檔案、做網頁、放上網路。" },
];
