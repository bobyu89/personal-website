/**
 * 02、03、04 三門課共用的教材格式。
 * 一門課 = 幾個單元（天或站），一個單元 = 幾個步驟。
 * 網頁學習單（/workshop/<slug>/）和投影（/workshop/<slug>/slides/）都從同一份資料長出來。
 */

export interface KitStep {
  title: string;
  /** 為什麼要做這一步，一兩句話 */
  why: string;
  do: string[];
  /** 可以複製的提示詞 */
  prompt?: string;
  /** 學習單：請學員寫下來（只存在自己的瀏覽器） */
  ask?: string;
  note?: string;
  warn?: string;
  /** public/img/kits/<slug>/<img>.webp */
  img?: string;
  /** 只放在網頁學習單的補充截圖（投影只放 img） */
  more?: string[];
  link?: { label: string; href: string };
}

export interface KitUnit {
  no: number;
  /** 例如「第 1 天」「第 1 站」 */
  label: string;
  title: string;
  goal: string;
  time: string;
  output: string;
  steps: KitStep[];
}

export interface Meetup {
  label: string;
  len: string;
  rows: [string, string][];
}

export interface Kit {
  slug: string;
  /** courses.ts 裡的 slug */
  course: string;
  title: string;
  sub: string;
  /** localStorage 用的名字 */
  key: string;
  rules: { t: string; d: string }[];
  units: KitUnit[];
  meetups?: Meetup[];
  /** 示範作品 */
  samples?: { label: string; href: string; note: string; img?: string }[];
  check: string[];
  closing: { q: string; lead: string };
  /** 投影可以下載的檔名（public/files/kits/<slug>-slides.pdf/.pptx） */
  deckName: string;
}
