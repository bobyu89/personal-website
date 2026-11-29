# 工具準備站的截圖

`public/img/zotmax/` 裡的圖，是在乾淨的 Zotero 10.0、ZotMax 0.39.0、Obsidian 1.15 上實際操作時截的（2026 年 11 月）。

- 原始截圖沒有放進 repo（約 40 張、30 MB）。
- 標註（紅框、編號、箭頭、說明）由 `scripts/annotate.py` 依 `annotate-spec.json` 畫上去，座標是 1600×1000 的原始截圖座標。
- ZotMax、Zotero 改版畫面變了，要重新截圖時：照 `src/data/zotmax-guide.ts` 的步驟操作一次，存成 spec 裡的檔名，再執行

```bash
python3 scripts/annotate.py scripts/zotmax-shots/annotate-spec.json <原始截圖資料夾> public/img/zotmax
```

示範用的三篇文獻（PMID 37679503、33781348、23165660）都是公開的書目與摘要，截圖裡沒有任何個人資料或 API key。
