"""Serve the game on this computer only. Run from any directory using Python 3.9+."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import argparse
import webbrowser

class Site(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".js":"text/javascript", ".bin":"application/octet-stream", ".webp":"image/webp", ".svg":"image/svg+xml"}
    def list_directory(self, path):
        self.send_error(404)
    def end_headers(self):
        self.send_header("X-Content-Type-Options","nosniff")
        self.send_header("Cache-Control","no-cache")
        super().end_headers()

def main():
    ap=argparse.ArgumentParser(description="昆工呈贡校园漫游")
    ap.add_argument("--port",type=int,default=8320)
    ap.add_argument("--no-open",action="store_true")
    args=ap.parse_args()
    home=Path(__file__).resolve().parent/"docs"
    if not (home/"index.html").is_file():
        raise SystemExit("找不到 docs/index.html，请完整解压仓库。")
    handler=partial(Site,directory=str(home))
    try:
        server=ThreadingHTTPServer(("127.0.0.1",args.port),handler)
    except OSError as exc:
        raise SystemExit(f"端口不可用，请尝试 python serve.py --port 8321  ({exc})") from exc
    with server:
        url=f"http://127.0.0.1:{server.server_port}/"
        print("打开",url,"  Ctrl+C 退出",flush=True)
        if not args.no_open:
            webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass

if __name__=="__main__":
    main()
