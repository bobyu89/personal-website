"""把 JSON 內容變成一個離線可開的 HTML。外觀全在 style.css，互動全在 app.js。"""
import base64, html, io, re
from pathlib import Path
K = Path(__file__).resolve().parent
e = lambda s: html.escape(str(s), quote=True)
CN = "①②③④⑤⑥⑦⑧⑨"

def fmt(s):
    """**粗體**、`程式字`、[文字](網址)、①②③"""
    keep = []
    def link(m):
        t, h = m[1], m[2]
        out = re.match(r"https?:", h)
        keep.append(f'<a href="{h}"' + (' target="_blank" rel="noopener"' if out else "") + f">{t}" + (" ↗" if out else "") + "</a>")
        return f"\x01{len(keep)-1}\x02"
    s = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", link, e(s))
    def bare(m):
        """直接寫出來的網址：變成連結，只顯示網站名稱（DOI 顯示全部）。"""
        u = m[0]; t = re.sub(r"^https?://(www\.)?", "", u)
        return link({1: t if t.startswith("doi.org") else t.split("/")[0], 2: u})
    s = re.sub(r"(?<!`)https?://[A-Za-z0-9\-._~:/?#@!$&'*+,;=%]+", bare, s)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\x01(\d+)\x02", lambda m: keep[int(m[1])], s)
    def num(m):
        b = f'<b class="cn">{CN.index(m[1])+1}</b>'
        return f'<span class="nb">{b}{m[2]}</span>' if m[2] else b
    return re.sub(r"([①-⑨]) ?([，。、；：）」]?)", num, s).replace("\n", "<br>")

def plain(s):
    """拿掉粗體、連結記號，只留文字（放在連結裡面時用）。"""
    return re.sub(r"[*`]", "", re.sub(r"\[([^\]]+)\]\([^)\s]+\)", r"\1", s))

def phr(s):
    """標題在標點後面才換行。"""
    return "".join(f'<span class="ph">{e(x)}</span>' for x in re.split(r"(?<=[，、：；])", str(s)) if x)

def data(p):
    p = Path(p); mime = {"webp": "image/webp", "woff2": "font/woff2", "png": "image/png"}[p.suffix[1:]]
    return f"data:{mime};base64," + base64.b64encode(p.read_bytes()).decode()

used_art = set()
def art(name, alt="", cls="scene", w=1024, h=512):
    """圖片只存一份，app.js 換頁時才放進去。"""
    used_art.add(name)
    return f'<img class="{cls}" data-art="{name}" alt="{e(alt)}" width="{w}" height="{h}" decoding="async">'

def copybox(text, label="提示詞"):
    body = re.sub(r"(＿{2,}|_{3,})", r'<span class="blank">\1</span>', e(text))
    return f'<div class="codebox"><p class="cb-h"><span>{e(label)}</span><button type="button" class="cp">複製</button></p><pre>{body}</pre></div>'

def table(t):
    h = t["head"]
    r = f'<table class="gt">' + (f'<caption>{fmt(t["cap"])}</caption>' if t.get("cap") else "")
    r += "<thead><tr>" + "".join(f'<th scope="col">{fmt(x)}</th>' for x in h) + "</tr></thead><tbody>"
    for row in t["rows"]:
        r += "<tr>" + "".join(
            f'<th scope="row"><small>{e(h[0])}</small><span>{fmt(c)}</span></th>' if i == 0 else f'<td data-h="{e(h[i])}"><span>{fmt(c)}</span></td>'
            for i, c in enumerate(row)) + "</tr>"
    return r + "</tbody></table>"

def _it(i):
    k = i.get("k", "text")
    c = " ".join(x for x in ["it", k, i.get("on") and "on", i.get("n") and "hit"] if x)
    num = f'<b class="num">{i["n"]}</b>' if i.get("n") else ""
    if k == "card":
        lines = "".join(f"<p>{e(x)}</p>" for x in i.get("lines", []))
        btns = "".join(_it(b) for b in i.get("btns", []))
        return f'<div class="{c}">{num}<div class="cardin"><strong>{e(i["t"])}</strong>{lines}' + (f'<div class="line">{btns}</div>' if btns else "") + "</div></div>"
    av = f'<i class="av" style="--h:{sum(map(ord, i["t"])) * 47 % 360}"></i>' if k == "bot" else ""
    return f'<div class="{c}">{num}{av}<span>{e(i["t"])}</span>' + (f'<small>{e(i["r"])}</small>' if i.get("r") else "") + ("<u></u>" if k == "toggle" else "") + "</div>"

def _rows(items):
    out, isb = [], lambda i: i.get("k") in ("btn", "primary")
    for i in items:
        if out and isb(i) and isb(out[-1][0]): out[-1].append(i)
        else: out.append([i])
    return "".join('<div class="line">' + "".join(map(_it, r)) + "</div>" for r in out)

def mock(ui, alt):
    s = "".join(map(_it, ui.get("side") or [])); p = _rows(ui.get("panel") or [])
    body = (f'<div class="side">{s}</div>' if s else "") + f'<div class="main">{_rows(ui.get("main") or [])}</div>' + (f'<div class="panel">{p}</div>' if p else "")
    kind = " ".join(x for x in ["mock", ui.get("frame", "app"), s and "has-side", p and "has-panel"] if x)
    return f'<div class="{kind}" role="img" aria-label="示意圖：{e(alt)}"><div class="bar" aria-hidden="true"><i></i><i></i><i></i><span>{e(ui.get("bar",""))}</span></div><div class="body" aria-hidden="true">{body}</div></div>'

def shots(ss):
    r = '<div class="shots">'
    for s in ss:
        if s.get("img"):  # 之後補上的真畫面：img 填 shots/ 裡的檔名
            f = K / "shots" / s["img"]
            from PIL import Image
            w, h = Image.open(f).size
            r += f'<figure class="shot{" tall" if h > w*1.25 else ""}"><img src="{data(f)}" alt="{e(s["alt"])}" width="{w}" height="{h}"><figcaption><b class="tag real">真實畫面</b><span>{fmt(s.get("cap") or s["alt"])}</span></figcaption></figure>'
        else:
            r += f'<figure class="shot {e(s["ui"].get("frame","app"))}">{mock(s["ui"], s["alt"])}<figcaption><b class="tag draw">示意圖</b><span>{fmt(re.sub(r"^示意圖[。：:，]?", "", s.get("cap") or s["alt"]))}</span></figcaption></figure>'
    return r + "</div>"

def _fonts(text):
    """只留用到的字，檔案才不會太大。"""
    from fontTools.ttLib import TTFont
    from fontTools import subset
    want = {ord(c) for c in text} | set(range(32, 127))
    css, have = [], set()
    for f in sorted((K / "fonts").glob("*.woff2")):
        fam = "Young Serif" if f.name.startswith("young") else "Iansui"
        ft = TTFont(f, recalcTimestamp=False); cps = set(ft.getBestCmap()) & (want if fam == "Iansui" else set(range(32, 127)))
        if fam == "Iansui": cps -= have; have |= cps
        if not cps: continue
        o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["kern", "liga", "vert"]; o.notdef_outline = True
        s = subset.Subsetter(o); s.populate(unicodes=cps); s.subset(ft)
        b = io.BytesIO(); ft.flavor = "woff2"; ft.save(b)
        ur = ",".join(f"U+{c:X}" for c in sorted(cps))
        css.append(f'@font-face{{font-family:"{fam}";font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2");unicode-range:{ur}}}')
    miss = sorted({c for c in text if 0x4E00 <= ord(c) <= 0x9FFF and ord(c) not in have})
    if miss: print("字型沒有的字（會用系統字）：", "".join(miss))
    return "\n".join(css)

def page(pid, body, title, cls=""):
    return f'<section class="page {cls}" id="p-{pid}" data-title="{e(title)}" hidden>{body}</section>'

def write(out, key, title, desc, nav, pages, foot):
    import json
    body = "\n".join(pages)
    imgs = {n: data(K / "art" / f"{n}.webp") for n in sorted(used_art)}
    navh = "".join(f'<a href="{h}">{e(t)}</a>' for t, h in nav)
    doc = f'''<!DOCTYPE html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title><meta name="description" content="{e(desc)}">
<style>
{_fonts(re.sub(r"<[^>]+>", "", body) + title + "".join(t for t, _ in nav) + foot + (K/"app.js").read_text("utf-8"))}
</style>
<style>
{(K/"style.css").read_text("utf-8")}
</style></head>
<body data-key="{key}" data-name="{e(title)}">
<a class="skip" href="#main">跳到內容</a>
<header class="top"><div class="wrap"><a class="brand" href="#/">{e(title)}</a><nav aria-label="主選單">{navh}</nav></div></header>
<main id="main" class="wrap" tabindex="-1">
{body}
</main>
<footer class="wrap foot"><p>{fmt(foot)}</p></footer>
<script type="application/json" id="art">{json.dumps(imgs)}</script>
<script>
{(K/"app.js").read_text("utf-8")}
</script></body></html>'''
    Path(out).write_text(doc, "utf-8"); print(out, round(len(doc.encode())/1e6, 2), "MB")
