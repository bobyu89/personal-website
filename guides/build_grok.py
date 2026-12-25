#!/usr/bin/env python3
"""產生 Grok Bot 攻略。用法：python3 guides/build_grok.py
內容在 data/grok-bot/，外觀在 style.css，插圖在 art/，真畫面放 shots/（ch 檔裡把 "ui" 換成 "img": "檔名.png"）。"""
import json, re, sys
from pathlib import Path
from lib import *
import lib
D = K / "data/grok-bot"
TITLE, NAME = "Grok Bot 全方位攻略", "Grok Bot"
SITE = "https://bobyu89.github.io/personal-website/"
CHECKED = "2026-12-24"
CH = [json.loads((D / f"ch{n:02}.json").read_text("utf-8")) for n in range(1, 19) if (D / f"ch{n:02}.json").exists()]
X = json.loads((D / "extra.json").read_text("utf-8")) if (D / "extra.json").exists() else {}
PARTS = [("know", "先搞懂", "它能做什麼、要付多少錢、哪些東西不能交給它。"),
         ("start", "開始用", "從安裝到第一份成品，再教它記得你的習慣。"),
         ("helper", "變成固定幫手", "連接信箱和行事曆，看懂它要你核准什麼，再讓它定時做事。"),
         ("reach", "到處用、用得久", "手機、語音、分享頁面、三個完整範例，還有額度和清理。")]
# 每章的大圖（art/ 裡的檔名、圖說）。之後要換插圖，改這裡或直接換檔案。
ART = {1: ("scene-01", "兔子在路標前選方向，狗抱著筆電"), 2: ("scene-02", "熊比較四顆毛線球，兔子做紀錄"), 3: ("scene-03", "狗拿起大鎖，和熊一起保護筆電"),
       4: ("scene-11", "熊和兔子從紙箱拿出筆電"), 5: ("scene-04", "狗把一疊筆記交給筆電前的熊"), 6: ("scene-17", "狗用扳手調整齒輪，兔子在旁邊看"),
       7: ("scene-07", "熊展示完成的圖表，兔子拍手"), 8: ("scene-15", "狗把規則寫進貼了書籤的筆記本"), 9: ("scene-09", "狗用一條線把筆電接到書堆"),
       10: ("scene-14", "熊拿著鑰匙，桌上有一個上鎖的箱子"), 11: ("verify", "熊用放大鏡看清楚，兔子圈出重點"), 12: ("scene-08", "熊用印章蓋出一樣的圖案"),
       13: ("scene-10", "兔子和熊在桌曆和沙漏旁等筆電做完"), 14: ("finish", "三個夥伴一起完成工作"), 15: ("scene-16", "兔子拿手機對著筆電測試"),
       16: ("scene-13", "熊對照手上的單張和螢幕上的網頁"), 17: ("scene-12", "狗和兔子把文件分類放好"), 18: ("scene-18", "熊在沙漏旁喝茶休息")}
# 目錄上的小圖
THUMB = {1: 1, 2: 2, 3: 3, 4: 11, 5: 4, 6: 17, 7: 7, 8: 15, 9: 9, 10: 14, 11: 5, 12: 8, 13: 10, 14: 6, 15: 16, 16: 13, 17: 12, 18: 18}
STARTS = [("還在想要不要付錢", [1, 2]), ("剛訂閱，第一次打開", [3, 4, 5, 6]), ("想讓它每週固定幫我做事", [9, 11, 13]), ("卡住了，或額度用太快", [18])]
T = {c["no"]: c["title"] for c in CH}
total = sum(len(c["steps"]) for c in CH)
sources = lambda ss: "<ul>" + "".join(f"<li>{fmt('['+s['label']+']('+s['href']+')')}</li>" for s in ss) + "</ul>"

def chapter(c):
    n, i = c["no"], CH.index(c)
    pn = next(p[1] for p in PARTS if p[0] == c["part"])
    a = ART[n]
    r = f'''<p class="crumb"><a href="#/">← 回目錄</a><a href="#/{n}/steps">跳到步驟 ↓</a></p>
<header class="head"><p class="eyebrow">{pn}・第 {n} 章</p><h1>{phr(c["title"])}</h1>{art(a[0], a[1])}<p class="goal">{fmt(c["goal"])}</p>
<dl class="facts"><div><dt>這章做出</dt><dd>{fmt(c["output"])}</dd></div><div><dt>要準備</dt><dd>{fmt(c["need"])}</dd></div><div><dt>大約</dt><dd>{e(c["time"])}</dd></div></dl></header>
<nav class="toc" id="{n}-steps" aria-label="這一章的步驟"><p><b>這章的步驟</b><span data-prog></span></p><ol>''' + "".join(f'<li><a href="#/{n}/s{k}">{e(s["title"])}</a></li>' for k, s in enumerate(c["steps"], 1)) + "</ol></nav>"
    for k, s in enumerate(c["steps"], 1):
        do = s.get("do") or []
        mk = any(d[0] in CN for d in do)
        r += f'<article class="step" id="{n}-s{k}"><div class="step-h"><span>步驟 {k}</span><label class="done"><input type="checkbox" data-step="{n}-{k}">做完了</label></div><h2>{phr(s["title"])}</h2>'
        if s.get("why"): r += f'<p class="why">{fmt(s["why"])}</p>'
        if do: r += f'<ol class="do{" marked" if mk else ""}">' + "".join(f'<li{" class=mk" if d[0] in CN else ""}>{fmt(d)}</li>' for d in do) + "</ol>"
        if s.get("prompt"): r += copybox(s["prompt"], s.get("promptLabel") or "提示詞")
        if s.get("table"): r += table(s["table"])
        if s.get("shots"): r += shots(s["shots"])
        if s.get("note"): r += f'<p class="note">{fmt(s["note"])}</p>'
        if s.get("warn"): r += f'<p class="warn">{fmt(s["warn"])}</p>'
        if s.get("link") and s["link"].get("href"): r += f'<p>{fmt("["+s["link"]["label"]+"]("+s["link"]["href"]+")")}</p>'
        r += f'<a class="back" href="#/{n}/steps">回到步驟清單 ↑</a></article>'
    r += '<section class="sec"><h2>卡住怎麼辦</h2>' + "".join(f'<details><summary>{e(x["q"])}</summary><p>{fmt(x["a"])}</p></details>' for x in c["stuck"]) + "</section>"
    r += '<section class="sec"><h2>自己檢查</h2><ul class="check">' + "".join(f"<li>{fmt(x)}</li>" for x in c["check"]) + "</ul></section>"
    r += f'<section class="sec src"><h2>資料來源</h2><p>{CHECKED} 查。畫面和價格常改，和這裡不一樣時以官方說明為準。</p>{sources(c["sources"])}</section>'
    pv, nx = (CH[i-1] if i else None), (CH[i+1] if i + 1 < len(CH) else None)
    r += '<nav class="pn" aria-label="上一章下一章">' + (f'<a class="go quiet" href="#/{pv["no"]}">← {pv["no"]}. {e(pv["title"])}</a>' if pv else "") + (f'<a class="go" href="#/{nx["no"]}">下一章：{e(nx["title"])} →</a>' if nx else '<a class="go" href="#/help">看常見問答 →</a>') + "</nav>"
    return page(n, r, f'{n}. {c["title"]}')

def home():
    r = f'''<header class="opening"><div class="name"><p class="eyebrow">護理人的自學手冊</p><h1><span>Grok Bot</span>全方位攻略</h1></div>{art("forest-desk", "森林裡，兔子和狗陪熊一起用筆電", h=512)}
<div class="intro"><p class="sub">把事情交給一個有自己電腦的 AI 助理。從安裝開始，一步一步做到它每週固定幫你完成工作。</p><div class="begin"><a class="go" href="#/1" data-go>從第 1 章開始 →</a><span>{len(CH)} 章・{total} 個步驟</span></div></div></header>
<section class="block two"><div><h2>你現在在哪裡？</h2><p>寫給不會寫程式的護理師、護理教師和研究生。範例全部是虛構的，跟著做不需要用到真的病人或學生資料。</p></div><ul class="starts">'''
    r += "".join(f'<li><b>{t}</b>' + "、".join(f'<a href="#/{n}">{n}. {e(T[n])}</a>' for n in ns if n in T) + "</li>" for t, ns in STARTS) + "</ul></section>"
    for pid, pn, lead in PARTS:
        r += f'<section class="part" id="home-{pid}"><div class="part-name"><h2>{pn}</h2><p>{lead}</p></div><ol class="chs">'
        for c in (c for c in CH if c["part"] == pid):
            n = c["no"]
            r += f'<li><a class="ch" href="#/{n}" data-ch="{n}" data-n="{len(c["steps"])}">{art(f"chapter-{THUMB[n]:02}", "", "thumb", 418, 418)}<div class="entry"><div class="meta"><span>第 {n} 章</span><span data-st>{e(c["time"])}</span></div><h3>{phr(c["title"])}</h3></div><div class="detail"><p>{e(plain(c["sub"]))}</p><p class="out">做出：{e(plain(c["output"]))}</p></div></a></li>'
        r += "</ol></section>"
    r += f'<section class="block"><h2>圖和資料怎麼看</h2><p>標「示意圖」的，是照官方說明畫出按鈕在哪裡，樣子會和你的畫面不同。按鈕上的英文和官方說明一致，你把介面換成中文後，字會不一樣，位置可以照著找。</p><p>功能、價格和規定的查證日是 {CHECKED}。這份教材不是 Grok 的官方文件。</p></section>'
    return page("home", r, TITLE)

def prompts():
    r = '<header class="head"><h1>提示詞總表</h1>' + art("prompts", "兔子打字，熊把紙卡疊好") + '<p class="goal">每章用到的提示詞都在這裡。按「複製」，貼進對話，把 ＿＿＿ 換成你的內容再送出。</p></header>'
    for c in CH:
        ps = [(k, s) for k, s in enumerate(c["steps"], 1) if s.get("prompt")]
        if ps: r += f'<section class="sec"><h2>第 {c["no"]} 章　{e(c["title"])}</h2>' + "".join(f'<h3>{e(s.get("promptLabel") or s["title"])}</h3>{copybox(s["prompt"], "提示詞")}<a class="back" href="#/{c["no"]}/s{k}">看步驟 {k} 怎麼用</a>' for k, s in ps) + "</section>"
    return page("prompts", r, "提示詞總表")

def helpp():
    r = '<header class="head"><h1>常見問答和名詞</h1>' + art("help", "狗拿指南針，熊看地圖找路") + "</header>"
    r += '<section class="sec"><h2>常見問答</h2>' + "".join(f'<details><summary>{e(x["q"])}</summary><p>{fmt(x["a"])}</p></details>' for x in X.get("faq", [])) + "</section>"
    r += '<section class="sec" id="help-words"><h2>名詞白話解釋</h2><dl class="gloss">' + "".join(f'<dt>{e(x["t"])}</dt><dd>{fmt(x["zh"])}</dd>' for x in X.get("glossary", [])) + "</dl></section>"
    r += '<section class="sec" id="help-new"><h2>最近改了什麼</h2>' + table({"head": ["日期", "改了什麼"], "rows": [[x["date"], x["t"]] for x in X.get("changes", [])]}) + "</section>"
    return page("help", r, "常見問答和名詞")

def more():
    r = '<header class="head"><h1>別人怎麼用</h1>' + art("lookup", "狗在索引櫃前翻找資料") + '<p class="goal">國外使用者公開分享的做法，還有官方提供的範本 Bot。這些是個人經驗，照做前先看「要注意」。</p></header>'
    for x in X.get("experts", []):
        r += f'<section class="sec"><h2>{e(x["title"])}</h2><p class="why">{e(x["who"])}・{e(x["date"])}</p><ol class="do">' + "".join(f"<li>{fmt(s)}</li>" for s in x["how"]) + "</ol>" + (f'<p class="warn">{fmt(x["caveat"])}</p>' if x.get("caveat") else "") + f'<p>{fmt("[打開原文]("+x["href"]+")")}</p></section>'
    r += '<section class="sec" id="more-templates"><h2>官方範本 Bot</h2><p>範本已經寫好工作內容，加進來再改成自己的需要。</p>' + table({"head": ["範本", "適合做什麼", "需要連接"], "rows": [[f'[{x["name"]}]({x["href"]})', x["for"], x["needs"]] for x in X.get("templates", [])]}) + "</section>"
    return page("more", r, "別人怎麼用")

if __name__ == "__main__":
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else K.parent / "public/grok-bot/index.html"
    pages = [home(), *map(chapter, CH), prompts(), helpp(), more()]
    write(out, "grok-bot-guide", TITLE, "寫給不會寫程式的護理師、護理教師和研究生的 Grok Bot 中文自學手冊", [("目錄", "#/"), ("提示詞", "#/prompts"), ("問答", "#/help"), ("別人怎麼用", "#/more")], pages,
          f"內容查證日 {CHECKED}。這是自學教材，不是 Grok 的官方文件。範例為虛構，衛教內容不能取代醫療團隊的指示。[回到學習森林]({SITE})")
    m = ["# 之後可以補拍的真畫面", "", "拍好後把圖檔放進 `guides/shots/`，再把該章 JSON 裡那張圖的 `ui` 整段換成 `\"img\": \"檔名.png\"`，重新執行 `python3 guides/build_grok.py`。", "拍之前先遮掉姓名、email、帳號，不要拍到病人或學生資料。", ""]
    for c in CH:
        m.append(f'## 第 {c["no"]} 章　{c["title"]}')
        for k, s in enumerate(c["steps"], 1):
            for sh in s.get("shots") or []:
                if sh.get("ui"): m.append(f'- [ ] 步驟 {k}（{s["title"]}）：{sh.get("shoot") or sh["alt"]}')
        m.append("")
    (K / "截圖清單.md").write_text("\n".join(m), "utf-8")
