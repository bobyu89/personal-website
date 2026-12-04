/**
 * 02、03、04 的講稿：src/data/kits/scripts/<slug>-<n>.md，一個檔案一場課。
 * frontmatter：title（場次名稱）、len（全場分鐘）、unit（對應哪一個天／站，投影從那裡開始）。
 * 講稿頁：/workshop/<slug>/script/（目錄）、/workshop/<slug>/script/<n>/（儀表板）。
 */
import type { Kit } from "./types";

export interface ScriptSession {
  slug: string;
  n: number;
  title: string;
  len: number;
  unit: number;
  Content: any;
}

const files = import.meta.glob<{ frontmatter: { title: string; len: number; unit: number }; Content: any }>("./scripts/*.md", {
  eager: true,
});

export const scripts: ScriptSession[] = Object.entries(files)
  .map(([path, mod]) => {
    const m = path.match(/\/([a-z-]+)-(\d+)\.md$/)!;
    return { slug: m[1], n: Number(m[2]), ...mod.frontmatter, Content: mod.Content };
  })
  .sort((a, b) => (a.slug === b.slug ? a.n - b.n : a.slug.localeCompare(b.slug)));

export const scriptsOf = (slug: string) => scripts.filter((s) => s.slug === slug);

/** 投影裡這個天／站的分隔頁是第幾頁（1 開始），跟 slides/index.astro 的順序一致 */
export function slideOf(k: Kit, unit: number): number {
  let p = 3 + (k.meetups ? 1 : 0) + (k.samples ? 1 : 0);
  for (const u of k.units) {
    if (u.no === unit) return p + 1;
    p += 1 + u.steps.length;
  }
  return 1;
}
