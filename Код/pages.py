"""Копия site/ для GitHub Pages: сайт там лежит в подпапке, поэтому к адресам «/...» добавляем её имя.
Запуск: python3 Код/pages.py ПАПКА"""
import os, re, shutil, sys
BASE = "/nedvizhimost-klyuch"
SRC = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "site")
OUT = sys.argv[1]
names = sorted(n for n in os.listdir(SRC) if n not in ("server.py", "api") and not n.startswith("."))
LINK = re.compile(r"""(["'`(=]|&quot;)/(?=(?:%s|api/theme)(?:[/?#"'`)&]|$))""" % "|".join(map(re.escape, names)))
HOME = re.compile(r"""(["'])/(?=\1|#[a-z]|\?service)""")
shutil.copytree(SRC, OUT, dirs_exist_ok=True, ignore=shutil.ignore_patterns("server.py", "__pycache__"))
for d, _, files in os.walk(OUT):
    if os.sep + ".git" in d: continue
    for f in files:
        if not f.endswith((".html", ".css", ".js", ".mjs")): continue
        p = os.path.join(d, f)
        s = open(p, encoding="utf-8", errors="surrogateescape", newline="").read()
        n = LINK.sub(lambda m: m[1] + BASE + "/", s)
        if f.endswith(".html"):
            n = re.sub(r'href="/(?=["#?])', 'href="%s/' % BASE, n)
            n = n.replace('content="0;url=/', 'content="0;url=%s/' % BASE)
            n = n.replace("<head>", '<head><meta name="robots" content="noindex">', 1)
        elif f == "header.js": n = HOME.sub(lambda m: m[1] + BASE + "/", n)
        elif f == "klyuch-view-v1.js":
            n = n.replace('"%s/srochny-vykup":' % BASE, '"/srochny-vykup":')  # имя раздела, не адрес
            n = re.sub(r'(href:")/(?=["#?])', r"\1%s/" % BASE, n)
        if n != s: open(p, "w", encoding="utf-8", errors="surrogateescape", newline="").write(n)
open(os.path.join(OUT, ".nojekyll"), "w").close()
