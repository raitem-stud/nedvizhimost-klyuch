"""Локальный просмотр сайта: python3 server.py, затем http://localhost:8080
Заявки из форм здесь никуда не уходят. Недостающие картинки один раз берутся с kluch53.ru."""
import http.server, mimetypes, os, re, socketserver, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
LIVE = "https://kluch53.ru"
mimetypes.add_type("text/javascript", ".mjs")
mimetypes.add_type("image/webp", ".webp")


class Handler(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *a): pass

    def reply(self, code, kind, body=b"", extra=()):
        self.send_response(code)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-cache")
        for k, v in extra: self.send_header(k, v)
        self.end_headers()
        try: self.wfile.write(body)
        except OSError: pass

    def do_POST(self):
        self.rfile.read(int(self.headers.get("Content-Length") or 0))
        self.reply(200, "application/json", b'{"status":1,"lead_id":1}')

    def do_GET(self):
        path = urllib.parse.unquote(self.path.split("?")[0])
        file = os.path.normpath(ROOT + path)
        if file != ROOT and not file.startswith(ROOT + os.sep): return self.reply(403, "text/plain")
        if os.path.isdir(file):
            if not path.endswith("/"): return self.reply(301, "text/plain", extra=[("Location", urllib.parse.quote(path) + "/")])
            file = os.path.join(file, "index.html")
        if not os.path.isfile(file) and re.match(r"/(img|_s|_app|api/theme)/", path):
            try:
                data = urllib.request.urlopen(urllib.request.Request(LIVE + self.path, headers={"User-Agent": "Mozilla/5.0"}), timeout=30).read()
                os.makedirs(os.path.dirname(file), exist_ok=True)
                with open(file, "wb") as f: f.write(data)
            except Exception: pass
        if not os.path.isfile(file): return self.reply(404, "text/html; charset=utf-8", "Такой страницы нет. <a href='/'>На главную</a>".encode())
        kind = mimetypes.guess_type(file)[0] or "application/octet-stream"
        if kind.startswith("text/"): kind += "; charset=utf-8"
        size = os.path.getsize(file)
        rng = re.match(r"bytes=(\d+)-(\d*)$", self.headers.get("Range") or "")
        with open(file, "rb") as f:
            if rng and int(rng[1]) < size:  # перемотка видео
                a = int(rng[1]); b = min(int(rng[2] or size - 1), a + 2**21 - 1, size - 1)
                f.seek(a)
                return self.reply(206, kind, f.read(b - a + 1), [("Content-Range", f"bytes {a}-{b}/{size}"), ("Accept-Ranges", "bytes")])
            self.reply(200, kind, f.read(), [("Accept-Ranges", "bytes")])


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == "__main__":
    print("http://localhost:8080")
    Server(("127.0.0.1", 8080), Handler).serve_forever()
