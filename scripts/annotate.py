"""
在截圖上畫標註：紅色圓角框、編號圓點、箭頭、說明小標籤，裁切後存成 WebP。
用法：python3 scripts/annotate.py <spec.json> <原圖資料夾> <輸出資料夾>
spec.json 是一個陣列，每一項：
  {"src": "z04-gear.png", "out": "zm-04-gear", "crop": [x1,y1,x2,y2],
   "marks": [{"box": [x1,y1,x2,y2], "n": 1, "label": "點齒輪", "pos": "below"},
             {"arrow": [x1,y1,x2,y2]}]}
座標都是原圖座標。
"""
import json, os, sys, math
from PIL import Image, ImageDraw, ImageFont

RED = (214, 58, 47)
FONT = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"


def font(size):
    for f in (FONT, "/usr/share/fonts/truetype/noto/NotoSansCJK-Bold.ttc", "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"):
        if os.path.exists(f):
            return ImageFont.truetype(f, size, index=3 if f.endswith(".ttc") else 0)
    return ImageFont.load_default()


def badge(d, cx, cy, n, r=17):
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=RED, outline="white", width=3)
    f = font(int(r * 1.15))
    w = d.textlength(str(n), font=f)
    d.text((cx - w / 2, cy - r * 0.72), str(n), fill="white", font=f)


def label(d, x, y, text, anchor="lt"):
    f = font(20)
    w = d.textlength(text, font=f)
    pad = 9
    if anchor == "rt":
        x -= w + pad * 2
    d.rounded_rectangle((x, y, x + w + pad * 2, y + 36), radius=10, fill=RED)
    d.text((x + pad, y + 4), text, fill="white", font=f)


def arrow(d, x1, y1, x2, y2):
    d.line((x1, y1, x2, y2), fill=RED, width=6)
    a = math.atan2(y2 - y1, x2 - x1)
    L = 22
    p1 = (x2 - L * math.cos(a - 0.45), y2 - L * math.sin(a - 0.45))
    p2 = (x2 - L * math.cos(a + 0.45), y2 - L * math.sin(a + 0.45))
    d.polygon([(x2, y2), p1, p2], fill=RED)


def run(spec_path, src_dir, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    for s in json.load(open(spec_path)):
        im = Image.open(os.path.join(src_dir, s["src"])).convert("RGB")
        scale = s.get("scale", 1)
        if scale != 1:
            im = im.resize((int(im.width * scale), int(im.height * scale)), Image.LANCZOS)
        d = ImageDraw.Draw(im)
        for m in s.get("marks", []):
            if "box" in m:
                x1, y1, x2, y2 = [v * scale for v in m["box"]]
                pad = 5
                d.rounded_rectangle((x1 - pad, y1 - pad, x2 + pad, y2 + pad), radius=10, outline=RED, width=5)
                if "n" in m:
                    badge(d, x1 - pad, y1 - pad, m["n"])
                if "label" in m:
                    pos = m.get("pos", "below")
                    if pos == "below":
                        label(d, x1 - pad, y2 + pad + 8, m["label"])
                    elif pos == "above":
                        label(d, x1 - pad, y1 - pad - 46, m["label"])
                    elif pos == "right":
                        label(d, x2 + pad + 12, (y1 + y2) / 2 - 18, m["label"])
                    elif pos == "left":
                        label(d, x1 - pad - 12, (y1 + y2) / 2 - 18, m["label"], anchor="rt")
            if "arrow" in m:
                arrow(d, *[v * scale for v in m["arrow"]])
        if "crop" in s:
            im = im.crop(tuple(int(v * scale) for v in s["crop"]))
        if im.width > 1400:
            im = im.resize((1400, int(im.height * 1400 / im.width)), Image.LANCZOS)
        im.save(os.path.join(out_dir, s["out"] + ".webp"), "WEBP", quality=82, method=6)
        print(s["out"], im.size, os.path.getsize(os.path.join(out_dir, s["out"] + ".webp")) // 1024, "KB")


if __name__ == "__main__":
    run(*sys.argv[1:4])
