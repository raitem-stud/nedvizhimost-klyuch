"""Фото для сайта.
python3 Код/foto.py add ФАЙЛ "имя латиницей или по-русски"   сжать и положить в папку и в копию сайта
python3 Код/foto.py match https://kluch53.ru/foto/            найти загруженные фото и подставить их адреса
"""
import hashlib, os, re, shutil, subprocess, sys, tempfile, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOX = os.path.join(ROOT, "Фото для сайта")
NEW, DONE = os.path.join(BOX, "Загрузить"), os.path.join(BOX, "Уже на сайте")
LIST = os.path.join(BOX, "Список.md")
SITE = os.path.join(ROOT, "site")
HEAD = """# Фото для сайта

- `Загрузить` — этих фото на kluch53.ru ещё нет. Их загружают на страницу с фотографиями во Flexbe.
- `Уже на сайте` — загружать не нужно, адреса ниже.

| Файл | Адрес в коде | Состояние |
|---|---|---|
"""


def rows():
    if not os.path.isfile(LIST): return {}
    found = re.findall(r"^\| (.+?) \| `(.+?)` \| (.+?) \|$", open(LIST, encoding="utf8").read(), re.M)
    return {name: [url, state] for name, url, state in found}


def save(table):
    order = sorted(table.items(), key=lambda r: (r[1][1] != "загрузить", r[0]))
    with open(LIST, "w", encoding="utf8") as f:
        f.write(HEAD + "".join(f"| {n} | `{u}` | {s} |\n" for n, (u, s) in order))


def add(src, name):
    os.makedirs(NEW, exist_ok=True)
    ext = os.path.splitext(src)[1].lower()
    if ext not in (".svg", ".png"): ext = ".jpg"
    if ext == ".png":  # прозрачность сохраняет webp, он в разы легче
        opaque = subprocess.check_output(["identify", "-format", "%[opaque]", src]).lower().startswith(b"true")
        ext = ".jpg" if opaque else ".webp"
    out = os.path.join(NEW, name + ext)
    table = rows()
    if name + ext in table: sys.exit(f"Имя уже занято: {name + ext}")
    if ext == ".svg": shutil.copy2(src, out)
    else: subprocess.check_call(["convert", src, "-auto-orient", "-strip", "-resize", "1920x1920>", "-quality", "85", out])
    url = "/img/new/" + re.sub(r"[\s-]+", "-", name) + ext
    os.makedirs(SITE + "/img/new", exist_ok=True)
    shutil.copy2(out, SITE + url)
    table[name + ext] = [url, "загрузить"]
    save(table)
    print(f"{name + ext}: {os.path.getsize(src) // 1024} КБ -> {os.path.getsize(out) // 1024} КБ, в коде {url}")


def pixels(path):
    return subprocess.check_output(["convert", path, "-background", "#7f7f7f", "-flatten", "-resize", "32x32!", "-depth", "8", "rgb:-"])


def distance(a, b):
    if a.endswith(".svg") or b.endswith(".svg"):
        return 0 if hashlib.md5(open(a, "rb").read()).digest() == hashlib.md5(open(b, "rb").read()).digest() else 999
    x, y = pixels(a), pixels(b)
    return sum(abs(i - j) for i, j in zip(x, y)) / len(x)


def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()


def match(page):
    html = get(page).decode("utf8", "ignore")
    urls = {}
    for path, num in re.findall(r"(/img/(\d+)[\w]*\.(?:jpe?g|png|webp|svg))", html): urls.setdefault(num, path)
    os.makedirs(DONE, exist_ok=True)
    table, moved = rows(), {}
    with tempfile.TemporaryDirectory() as tmp:
        live = []
        for path in urls.values():
            file = os.path.join(tmp, os.path.basename(path))
            try:
                with open(file, "wb") as f: f.write(get(urllib.parse.urljoin(page, path)))
                live.append((path, file))
            except Exception as e: print("не скачалось", path, e)
        for name, (url, state) in table.items():
            if state != "загрузить": continue
            best = sorted((distance(os.path.join(NEW, name), f), p, f) for p, f in live)[:1]
            if not best or best[0][0] > 4:
                print("не найдено на странице:", name); continue
            moved[url] = best[0][1]
            shutil.copy2(best[0][2], SITE + best[0][1])
            shutil.move(os.path.join(NEW, name), os.path.join(DONE, name))
            table[name] = [best[0][1], "на сайте"]
            print(name, "->", best[0][1])
    # новые адреса в коде: своя вёрстка, движок Flexbe не трогаем
    for base in (SITE, os.path.join(ROOT, "Код")):
        for d, dirs, files in os.walk(base):
            dirs[:] = [x for x in dirs if x not in ("_s", "_app", "api", "img")]
            for f in files:
                if not f.endswith((".html", ".css", ".js")): continue
                p = os.path.join(d, f)
                old = text = open(p, encoding="utf8").read()
                for a, b in moved.items(): text = text.replace(a, b)
                if text != old:
                    with open(p, "w", encoding="utf8") as out: out.write(text)
    save(table)


if __name__ == "__main__":
    if len(sys.argv) == 4 and sys.argv[1] == "add": add(sys.argv[2], sys.argv[3])
    elif len(sys.argv) == 3 and sys.argv[1] == "match": match(sys.argv[2])
    else: sys.exit(__doc__)
