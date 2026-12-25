(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const KEY = document.body.dataset.key, NAME = document.body.dataset.name;
  const art = JSON.parse($("#art").textContent);
  const read = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(d) ? d : []; } catch { return []; } };
  const save = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} };
  const draw = (r) => $$("img[data-art]", r).forEach((i) => { if (!i.src) i.src = art[i.dataset.art]; });

  // 進度：每章勾了幾步
  const paint = () => {
    const done = read();
    $$("[data-step]").forEach((b) => { b.checked = done.includes(b.dataset.step); b.closest(".step").classList.toggle("is-done", b.checked); });
    $$("[data-prog]").forEach((p) => { const bs = $$("[data-step]", p.closest(".page")); p.textContent = `已完成 ${bs.filter((b) => b.checked).length}／${bs.length}`; });
    let next = null;
    $$("a.ch[data-ch]").forEach((a) => {
      const n = done.filter((d) => d.startsWith(a.dataset.ch + "-")).length, all = +a.dataset.n, st = $("[data-st]", a);
      st.dataset.time ??= st.textContent;
      st.textContent = n ? (n >= all ? "做完了" : `${n}／${all}`) : st.dataset.time;
      if (!next && n < all) next = a;
    });
    const go = $("[data-go]");
    if (go && done.length && next) { go.href = next.getAttribute("href"); go.textContent = `接著做第 ${next.dataset.ch} 章 →`; }
  };

  // 換頁：#/3 是第 3 章，#/3/s2 是第 3 章步驟 2
  let cur = null;
  const show = () => {
    const m = location.hash.match(/^#\/([^/]*)\/?(.*)$/);
    if (!m && cur) return;
    const id = (m && decodeURIComponent(m[1])) || "home", at = m && m[2];
    const p = document.getElementById("p-" + id) || $("#p-home"), changed = p !== cur;
    if (changed) { $$(".page").forEach((x) => (x.hidden = x !== p)); draw(p); cur = p; document.title = p.id === "p-home" ? NAME : `${p.dataset.title}｜${NAME}`; }
    $$(".top nav a").forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === "#/" + (id === "home" ? "" : id)));
    const t = at && document.getElementById(`${p.id.slice(2)}-${decodeURIComponent(at)}`);
    if (t) { if (t.tagName === "DETAILS") t.open = true; t.scrollIntoView(); } else if (changed || !at) scrollTo(0, 0);
    if (changed && show.ready) $("#main").focus({ preventScroll: true });
    show.ready = true;
  };
  addEventListener("hashchange", show);

  document.addEventListener("click", async (ev) => {
    const again = ev.target.closest('a[href^="#/"]');
    if (again && again.getAttribute("href") === location.hash) show();
    const b = ev.target.closest(".cp");
    if (!b) return;
    const pre = $("pre", b.closest(".codebox")), text = pre.textContent;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      try { ok = document.execCommand("copy"); } catch {}
      if (ok) s.removeAllRanges();
    }
    b.textContent = ok ? "已複製" : "請長按文字複製";
    setTimeout(() => (b.textContent = "複製"), 1800);
  });
  document.addEventListener("change", (ev) => {
    const b = ev.target.closest("[data-step]");
    if (b) { const d = read().filter((x) => x !== b.dataset.step); if (b.checked) d.push(b.dataset.step); save(d); paint(); }
  });

  // 篩選：data-filter 的按鈕和搜尋框一起作用在同一頁的 [data-tags]
  $$("[data-filters]").forEach((box) => {
    const pg = box.closest(".page"), q = $("input", box), none = $("[data-none]", pg), sel = {};
    const run = () => {
      const w = (q?.value || "").trim().toLowerCase(); let n = 0;
      $$("[data-tags]", pg).forEach((i) => {
        const tags = i.dataset.tags.split("|"), hit = Object.values(sel).every((v) => !v || tags.includes(v)) && (!w || (i.textContent + (i.dataset.s || "")).toLowerCase().includes(w));
        i.hidden = !hit; n += hit;
      });
      $$("[data-group]", pg).forEach((g) => (g.hidden = !$$("[data-tags]", g).some((i) => !i.hidden)));
      if (none) none.hidden = n > 0;
      const c = $("[data-count]", pg); if (c) c.textContent = n;
    };
    q?.addEventListener("input", run);
    $$("select", box).forEach((s, k) => s.addEventListener("change", () => { sel[k] = s.value; run(); }));
  });
  paint(); show();
})();
