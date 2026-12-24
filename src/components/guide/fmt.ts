/** 教材文字的小標記：**粗體**、`程式字`、[文字](網址)。先跳脫再轉，內容不會變成 HTML。 */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const fmt = (s: string, base = "/") =>
  esc(s)
    .replace(/([①-⑨]) ?([，。、；：）」]?)/g, (_, c, p) => {
      const b = `<b class="cn">${"①②③④⑤⑥⑦⑧⑨".indexOf(c) + 1}</b>`;
      return p ? `<span class="nb">${b}${p}</span>` : b; // 標點不要掉到下一行開頭
    })
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => (/^https?:/.test(h) ? `<a href="${h}" target="_blank" rel="noopener">${t} ↗</a>` : `<a href="${h.startsWith("#") ? h : base + h}">${t}</a>`));
