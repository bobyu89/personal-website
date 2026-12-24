"""把攻略的 PNG 轉成 WebP，並更新尺寸表。只轉新的或改過的，四張同時轉。
用法：python3 scripts/claude-guide/img.py [PNG 資料夾]   不給資料夾就只重算尺寸表。"""
import glob, json, os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image

OUT = "public/img/claude-guide"


def convert(p):
    dst = os.path.join(OUT, os.path.basename(p)[:-4] + ".webp")
    if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(p):
        return
    im = Image.open(p)
    im = im.convert("RGBA" if "A" in im.mode else "RGB")
    cap = 900 if im.height > im.width * 1.25 else 1500
    if im.width > cap:
        im = im.resize((cap, round(im.height * cap / im.width)), Image.LANCZOS)
    tmp = f"{dst}.{os.getpid()}.tmp"
    im.save(tmp, "WEBP", quality=86, method=4)
    os.replace(tmp, dst)


if __name__ == "__main__":
    if len(sys.argv) > 1:
        with ProcessPoolExecutor(4) as ex:
            list(ex.map(convert, sorted(glob.glob(os.path.join(sys.argv[1], "[0-9]*.png")))))
    size = {os.path.basename(p)[:-5]: list(Image.open(p).size) for p in sorted(glob.glob(OUT + "/*.webp"))}
    json.dump(size, open("src/data/claude-guide/img.json", "w"), indent=1)
    print(len(size), "張")
