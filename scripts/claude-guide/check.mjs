/** 攻略資料檢查：node scripts/claude-guide/check.mjs [章號…] [--links]
 *  圖有沒有、紅色編號對不對得上、每步有沒有圖、禁用字、連結開不開得了。 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
const args = process.argv.slice(2);
const only = args.filter((a) => /^\d+$/.test(a)).map(Number);
const dir = path.resolve("src/data/claude-guide");
const sizes = JSON.parse(fs.readFileSync(path.join(dir, "img.json"), "utf8"));
const files = fs.readdirSync(dir).filter((f) => /^ch\d+\.ts$/.test(f));
const bad = [];
const urls = new Set();
const CN = "①②③④⑤⑥⑦⑧⑨";
const ban = ["\u6d0b\u6d41", "賦能", "一鍵", "視頻", "軟件", "信息", "默認", "用戶", "鼠標", "屏幕", "點擊", "文件夾", "網絡", "TODO", "待補"];
let steps = 0, real = 0, draw = 0;
const used = new Set();
for (const f of files) {
  const c = (await import(pathToFileURL(path.join(dir, f)))).default;
  if (only.length && !only.includes(c.no)) continue;
  const say = (m) => bad.push(`第 ${c.no} 章：${m}`);
  const all = JSON.stringify(c);
  for (const w of ban) if (all.includes(w)) say(`出現「${w}」`);
  if (/[\w.+-]+@[\w-]+\.\w{2,}/.test(all.replace(/@[\w-]+\/[\w-]+/g, ""))) say("有 email");
  for (const m of all.matchAll(/https?:\/\/[^)"\\\s]+/g)) urls.add(m[0]);
  for (const x of c.files ?? []) if (!/^https?:/.test(x.href) && !fs.existsSync("public/" + x.href)) say(`檔案不存在 ${x.href}`);
  c.steps.forEach((s, i) => {
    steps++;
    const at = `步驟 ${i + 1}「${s.title}」`;
    if (!s.shots?.length && !s.table) say(`${at}沒有圖也沒有表`);
    const nums = new Set();
    let hasReal = false;
    for (const h of s.shots ?? []) {
      if (!h.alt) say(`${at}圖沒有 alt`);
      if (h.img) {
        real++; hasReal = true; used.add(h.img);
        if (!sizes[h.img]) say(`${at}找不到圖 ${h.img}`);
        if (!h.from) say(`${at}真實畫面沒寫 from`);
      } else if (h.ui) {
        draw++;
        for (const it of [...(h.ui.side ?? []), ...h.ui.main]) if (it.n) nums.add(it.n);
      } else say(`${at}空的圖`);
    }
    const inText = new Set([...(s.do.join("") + (s.note ?? "") + (s.warn ?? ""))].filter((x) => CN.includes(x)).map((x) => CN.indexOf(x) + 1));
    for (const n of nums) if (!inText.has(n)) say(`${at}示意圖有 ${n}，文字沒提到`);
    if (!hasReal) for (const n of inText) if (!nums.has(n)) say(`${at}文字有 ${CN[n - 1]}，圖上沒有`);
  });
}
const idle = Object.keys(sizes).filter((k) => !used.has(k));
console.log(`${files.length} 章、${steps} 步、真實畫面 ${real} 張、示意圖 ${draw} 張、外部連結 ${urls.size} 個`);
if (!only.length && idle.length) console.log("沒用到的圖：", idle.join("、"));
if (args.includes("--links")) {
  const q = [...urls];
  await Promise.all(Array.from({ length: 12 }, async () => {
    for (let u; (u = q.pop()); ) {
      const { execFileSync, execFile } = await import("node:child_process");
      const code = await new Promise((r) => execFile("curl", ["-sL", "-o", "/dev/null", "-m", "25", "-A", "Mozilla/5.0", "-w", "%{http_code}", u], (_, o) => r(o)));
      if (code !== "200") bad.push(`連結 ${code} ${u}`);
    }
  }));
}
console.log(bad.length ? bad.join("\n") : "沒有問題");
process.exit(bad.length ? 1 : 0);
