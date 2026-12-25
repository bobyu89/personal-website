#!/usr/bin/env python3
"""產生「國外高手怎麼用 Claude」。用法：python3 guides/build_experts.py。內容在 data/claude-experts/，外觀在 style.css。"""
import json, re, sys
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlparse
from lib import *
D = K / "data/claude-experts"
I = json.loads((D / "items.json").read_text("utf-8"))       # 每一條做法
M = json.loads((D / "main.json").read_text("utf-8"))        # 反覆出現的做法、分類說明、資源、查核說明
TITLE = "國外高手怎麼用 Claude"
SITE = "https://bobyu89.github.io/personal-website/"
CHECKED = "2026-12-24"
GUIDE = {1: "先選對工具和方案", 2: "四個模型怎麼選", 3: "先把安全設定好", 4: "第一次好好交辦", 5: "怎麼確認它說的是真的", 6: "用 Projects 放固定資料", 7: "做出 Word 和簡報", 8: "把做法存成 Skills", 9: "連接器和研究", 10: "長任務和排程", 11: "安裝桌面版", 12: "整理資料夾", 13: "做一頁衛教網頁", 14: "權限模式和退回", 15: "CLAUDE.md", 16: "放上網和 QR code", 17: "進階功能", 18: "用量和卡關"}
CAT = [(c["id"], c["name"], c["lead"], c["art"], c["alt"], c["thumb"]) for c in M["cats"]]
CN_OF = {c[1]: c[0] for c in CAT}
by = {i["id"]: i for i in I}
ref = lambda k: f'#/{CN_OF[by[k]["category"]]}/{k}'
hostn = lambda u: re.sub(r"^www\.", "", urlparse(u).netloc)

def item(i):
    k = i["id"]
    r = f'<article class="step" id="{CN_OF[i["category"]]}-{k}"><p class="who"><b>{e(i["person"])}</b>{e(i["date_zh"])}</p><h2>{phr(i["title_zh"])}</h2><p class="bio">{fmt(i["who_zh"])}</p><p>{fmt(i["what_zh"])}</p>'
    r += '<ol class="do">' + "".join(f"<li>{fmt(s)}</li>" for s in i["steps_zh"]) + "</ol>"
    if i.get("prompt_zh"): r += copybox(i["prompt_zh"], "提示詞（我們改寫的）")
    if i.get("nursing_zh"): r += f'<p class="note"><b>護理可以這樣用</b>{fmt(i["nursing_zh"])}</p>'
    if i.get("caveat"): r += f'<p class="warn">{fmt(i["caveat"])}</p>'
    r += f'<div class="srcline"><p class="tags"><span>{e(i["level"])}</span><span>{e(i["src_zh"])}</span><span class="v">{e(i["check_zh"])}</span></p>'
    if i.get("quote"): r += f'<blockquote lang="{i.get("quote_lang","en")}">{e(i["quote"])}</blockquote>'
    r += f'<p><a href="{e(i["source_url"])}" target="_blank" rel="noopener">打開來源：{e(hostn(i["source_url"]))} ↗</a>'
    if i.get("chapter"): r += f'<span class="ch-ref">搭配 Claude 攻略第 {i["chapter"]} 章「{GUIDE[i["chapter"]]}」</span>'
    return r + "</p></div></article>"

def cat(n):
    cid, name, lead, a, alt, _ = CAT[n]
    its = [i for i in I if i["category"] == name]
    r = f'<p class="crumb"><a href="#/">← 回目錄</a><a href="#/find">用關鍵字找 →</a></p><header class="head"><p class="eyebrow">{len(its)} 個做法</p><h1>{name}</h1>{art(a, alt)}<p class="goal">{lead}</p></header>'
    r += '<nav class="toc" aria-label="這一類的做法"><p><b>這一類有</b></p><ol class="one">' + "".join(f'<li><a href="{ref(i["id"])}">{e(i["title_zh"])}<small>{e(i["person"])}</small></a></li>' for i in its) + "</ol></nav>"
    r += "".join(map(item, its))
    p, x = CAT[n-1] if n else None, CAT[n+1] if n + 1 < len(CAT) else None
    r += '<nav class="pn" aria-label="上一類下一類">' + (f'<a class="go quiet" href="#/{p[0]}">← {p[1]}</a>' if p else "") + (f'<a class="go" href="#/{x[0]}">下一類：{x[1]} →</a>' if x else '<a class="go" href="#/sources">看來源總表 →</a>') + "</nav>"
    return page(cid, r, name)

def home():
    people = {i["person"] for i in I}
    easy = sum(i["level"] == "新手可做" for i in I)
    r = f'''<header class="opening"><div class="name"><p class="eyebrow">Claude 與 Claude Code 全方位攻略　<span class="ph">延伸篇</span></p><h1><i>國外高手</i><i>怎麼用</i> <span>Claude</span></h1></div>{art("finish", "三個夥伴圍著攤開的書，兔子舉起打勾的紀錄", h=501)}
<div class="intro"><p class="sub">{len(I)} 個可以照著做的操作，每一個都附步驟、能直接貼的提示詞、護理可以怎麼用，還有原文連結。</p><div class="begin"><a class="go" href="#home-common">先看反覆出現的做法 ↓</a><a href="#/find">用關鍵字找</a></div></div></header>
<section class="block" id="home-common"><h2>這些人反覆在做的 {len(M["patterns"])} 件事</h2><p>{M["pattern_lead"]}</p><ol class="pat">'''.replace('href="#home-common"', 'href="#/home/common"')
    for p in M["patterns"]:
        r += f'<li><h3>{e(p["t"])}</h3><p>{fmt(p["d"])}</p><ul>' + "".join(f'<li><a href="{ref(k)}">{e(by[k]["title_zh"])}</a><small>{e(by[k]["person"])}</small></li>' for k in p["ids"]) + "</ul></li>"
    r += '</ol></section>'
    r += f'<section class="block" id="home-evidence"><h2>研究量到什麼</h2><p>{M["evidence_lead"]}</p>' + table({"head": ["研究", "量到什麼", "所以怎麼做"], "rows": [[f'[{x["who"]}]({ref(x["id"])})', x["found"], x["do"]] for x in M["evidence"]]}) + '</section>'
    r += '<section class="block two"><div><h2>從你現在的狀況挑</h2><p>不用全部看完。先選一個，這週做一次。</p></div><ul class="starts">'
    r += "".join(f'<li><b>{e(s["t"])}</b>' + "、".join(f'<a href="{ref(k)}">{e(by[k]["title_zh"])}</a>' for k in s["ids"]) + "</li>" for s in M["starts"]) + "</ul></section>"
    r += '<section class="part"><div class="part-name"><h2>分類目錄</h2><p>' + f'{easy} 個新手就能做，不用寫程式。</p></div><ol class="chs">'
    for cid, name, lead, a, alt, th in CAT:
        n = sum(i["category"] == name for i in I)
        r += f'<li><a class="ch cat" href="#/{cid}">{art(th, "", "thumb", 418, 418)}<div class="entry"><div class="meta"><span>{n} 個做法</span></div><h3>{name}</h3></div><div class="detail"><p>{lead}</p></div></a></li>'
    r += f'</ol></section><section class="block"><h2>怎麼查的</h2>' + "".join(f"<p>{fmt(x)}</p>" for x in M["how"]) + "</section>"
    return page("home", r, TITLE)

def find():
    opt = lambda xs: '<option value="">全部</option>' + "".join(f"<option>{e(x)}</option>" for x in xs)
    r = '<header class="head"><h1>找做法</h1></header><div class="filters" data-filters><label>關鍵字<input type="search" placeholder="例如：文獻、簡報、信箱"></label>'
    r += f'<label>分類<select>{opt(c[1] for c in CAT)}</select></label><label>難度<select>{opt(["新手可做","需要付費或桌面版","需要終端機或程式"])}</select></label><label>攻略章節<select>{opt(f"第 {n} 章 {t}" for n, t in GUIDE.items() if any(i["chapter"] == n for i in I))}</select></label></div>'
    r += f'<p>找到 <b data-count>{len(I)}</b> 個。</p><p data-none hidden>沒有符合的做法，少選一個條件再試一次。</p><ul class="found">'
    for i in I:
        g = f'第 {i["chapter"]} 章 {GUIDE[i["chapter"]]}' if i["chapter"] else ""
        r += f'<li data-tags="{e("|".join([i["category"], i["level"], g]))}" data-s="{e(i["nursing_zh"] + " ".join(i["steps_zh"]) + (i["prompt_zh"] or ""))}"><a href="{ref(i["id"])}">{e(i["title_zh"])}</a><small>{e(i["person"])}・{e(i["category"])}・{e(i["level"])}</small><p>{fmt(i["what_zh"])}</p></li>'
    return page("find", r + "</ul>", "找做法")

def people():
    g = defaultdict(list)
    for i in I: g[i["person"]].append(i)
    r = '<header class="head"><h1>依人物看</h1>' + art("lookup", "狗在索引櫃前翻找資料") + '<p class="goal">想跟著一個人學，從這裡找。做法多的排前面。</p></header><dl class="gloss ppl">'
    for p, xs in sorted(g.items(), key=lambda x: (-len(x[1]), x[0].lower())):
        r += f'<dt>{e(p)}</dt><dd>{fmt(xs[0]["who_zh"])}<ul>' + "".join(f'<li><a href="{ref(i["id"])}">{e(i["title_zh"])}</a></li>' for i in xs) + "</ul></dd>"
    return page("people", r + "</dl>", "依人物看")

def srcs():
    r = f'<header class="head"><h1>來源總表</h1><p class="goal">{len(I)} 條做法的出處和查核結果，{CHECKED} 查。「本人原文」是作者自己寫的；「二手整理」是別人轉述，引用時要再找原文。</p></header>'
    r += table({"head": ["編號", "做法", "誰・日期", "來源", "查核"], "rows": [[f'[{i["id"]}]({ref(i["id"])})', i["title_zh"], f'{i["person"]}\n{i["date_zh"]}', f'[{hostn(i["source_url"])}]({i["source_url"]})\n{i["src_zh"]}', i["check_zh"] + (f'\n{i["note_zh"]}' if i.get("note_zh") else "")] for i in I]})
    r += '<section class="sec" id="sources-more"><h2>還想多學，從這些開始</h2>' + "".join(f'<h3>{e(g["t"])}</h3><ul>' + "".join(f'<li>{fmt("["+x["name"]+"]("+x["url"]+")")}<br>{fmt(x["who_for_zh"])}</li>' for x in g["list"]) + "</ul>" for g in M["resources"]) + "</section>"
    r += '<section class="sec" id="sources-gap"><h2>沒查到、沒放進來的</h2><ul>' + "".join(f"<li>{fmt(x)}</li>" for x in M["gaps"]) + "</ul></section>"
    return page("sources", r, "來源總表", "wide")

if __name__ == "__main__":
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else K.parent / "public/claude-experts/index.html"
    write(out, "claude-experts", TITLE, "國外高手使用 Claude 與 Claude Code 的實際操作，附步驟、提示詞和原文連結", [("目錄", "#/"), ("找做法", "#/find"), ("人物", "#/people"), ("來源", "#/sources")],
          [home(), *(cat(n) for n in range(len(CAT))), find(), people(), srcs()],
          f"內容查證日 {CHECKED}。做法是各作者的個人經驗，不代表 Anthropic 的建議，也不能取代所屬機構的規定。提示詞由我們改寫，範例為虛構。[回到學習森林]({SITE})")
