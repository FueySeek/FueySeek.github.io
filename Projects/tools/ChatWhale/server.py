from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from pathlib import Path
import os
import sys
import threading
import webbrowser

ROOT = Path(__file__).resolve().parent
HOST = os.environ.get("HOST", "127.0.0.1")
PORT = int(os.environ.get("PORT", "8501"))
PREFIX = "/api/breeze/"
TARGET = "https://api.breeze.blue/"


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, format, *args):
        pass

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, xi-api-key")
        self.end_headers()

    def do_POST(self):
        if not self.path.startswith(PREFIX):
            self.send_error(404)
            return
        length = int(self.headers.get("Content-Length", "0") or "0")
        data = self.rfile.read(length) if length > 0 else None
        headers = {}
        if self.headers.get("Content-Type"):
            headers["Content-Type"] = self.headers.get("Content-Type")
        if self.headers.get("xi-api-key"):
            headers["xi-api-key"] = self.headers.get("xi-api-key")
        request = Request(TARGET + self.path[len(PREFIX):], data=data, headers=headers, method="POST")
        try:
            with urlopen(request, timeout=120) as upstream:
                body = upstream.read()
                status = upstream.status
                content_type = upstream.headers.get("Content-Type", "application/octet-stream")
        except HTTPError as error:
            body = error.read()
            status = error.code
            content_type = error.headers.get("Content-Type", "application/json") if error.headers else "application/json"
        except Exception:
            body = b'{"error":"upstream_unreachable"}'
            status = 502
            content_type = "application/json"
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        try:
            self.wfile.write(body)
        except BrokenPipeError:
            pass


class LocalServer(ThreadingHTTPServer):
    allow_reuse_address = False
    daemon_threads = True


if __name__ == "__main__":
    browser_host = "127.0.0.1" if HOST in ("0.0.0.0", "::") else HOST
    url = f"http://{browser_host}:{PORT}/"
    try:
        server = LocalServer((HOST, PORT), Handler)
    except OSError:
        if os.environ.get("CHATWHALE_NO_OPEN") != "1":
            webbrowser.open(url)
        sys.exit(0)
    try:
        print(f"ChatWhale is running at {url}")
    except Exception:
        pass
    if "--no-open" not in sys.argv[1:] and os.environ.get("CHATWHALE_NO_OPEN") != "1":
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
