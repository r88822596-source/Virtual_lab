"""
Local Python Web Server & Superconductivity API for:
Superconductivity-and-Meissner-Effect

Usage:
    python server.py
    python server.py --port 8000 --no-browser
"""

from __future__ import annotations

import argparse
import json
import sys
import threading
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "python"))

from physics_engine import MATERIALS, evaluate_state, summarize_materials  # noqa: E402


class SuperconductivityLabHandler(SimpleHTTPRequestHandler):
    """Serves Virtual Lab static assets plus JSON physics endpoints."""

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send_json(self, status: int, payload: object) -> None:
        body = json.dumps(payload, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:  # noqa: N802
        if self.path == "/api/materials":
            self._send_json(200, {"materials": MATERIALS, "summary": summarize_materials()})
            return
        super().do_GET()

    def do_POST(self) -> None:  # noqa: N802
        if self.path == "/api/evaluate":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                raw = self.rfile.read(length).decode("utf-8") if length > 0 else "{}"
                params = json.loads(raw)
                res = evaluate_state(
                    material_key=params.get("material_key", "ybco"),
                    temp_k=float(params.get("temp_k", 77.0)),
                    b_app_t=float(params.get("b_app_t", 0.020)),
                    cool_mode=params.get("cool_mode", "fc"),
                )
                self._send_json(200, res.to_dict())
            except Exception as exc:
                self._send_json(400, {"error": str(exc)})
            return
        self._send_json(404, {"error": "Endpoint not found"})


def main() -> None:
    parser = argparse.ArgumentParser(description="Run Superconductivity Virtual Lab Server")
    parser.add_argument("--host", default="127.0.0.1", help="Host interface (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Port number (default: 8000)")
    parser.add_argument("--no-browser", action="store_true", help="Do not open browser automatically")
    args = parser.parse_args()

    handler = partial(SuperconductivityLabHandler, directory=str(ROOT))
    server = ThreadingHTTPServer((args.host, args.port), handler)
    url = f"http://{args.host}:{args.port}/"
    print(f"Serving Superconductivity Virtual Lab at {url}", flush=True)
    print("Press Ctrl+C to stop.", flush=True)

    if not args.no_browser:
        threading.Timer(0.8, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
        server.server_close()


if __name__ == "__main__":
    main()
