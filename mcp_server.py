#!/usr/bin/env python3
"""
MCP App Server for Ruang Nalar x AI Masuk PTN (mcp-app-development spec SEP-1865).
Serves the interactive Eco-Green UI as a `ui://ruang-nalar/app.html` resource
(`text/html;profile=mcp-app`) and exposes tools with inline, aux_pane, and global entrypoints.
"""

import json
import os
import sys
from pathlib import Path

APP_URI = "ui://ruang-nalar/app.html"
DEFAULT_HTML_PATH = Path(__file__).resolve().parent / "mcp-app.html"
FALLBACK_HTML_PATH = Path(__file__).resolve().parent / "ruang_nalar_platform_edukasi_interaktif.html"

PANE_META = {
    "ui": {
        "resourceUri": APP_URI,
        "csp": {
            "resourceDomains": [
                "https://cdn.tailwindcss.com",
                "https://fonts.googleapis.com",
                "https://fonts.gstatic.com",
            ]
        },
        "prefersBorder": False,
    },
    "com.google.antigravity/ui": {
        "entrypoints": [
            {"type": "aux_pane", "title": "Ruang Nalar PTN"},
            {"type": "global", "title": "Ruang Nalar PTN"},
        ]
    },
}

INLINE_META = {
    "ui": {
        "resourceUri": APP_URI,
        "prefersBorder": False,
    }
}

APP_ONLY_META = {
    "ui": {
        "visibility": ["app"]
    }
}


def load_app_html() -> str:
    env_path = os.environ.get("RUANG_NALAR_APP_HTML")
    if env_path and Path(env_path).exists():
        return Path(env_path).read_text(encoding="utf-8")
    if DEFAULT_HTML_PATH.exists():
        return DEFAULT_HTML_PATH.read_text(encoding="utf-8")
    return FALLBACK_HTML_PATH.read_text(encoding="utf-8")


def handle_request(req: dict) -> dict | None:
    method = req.get("method")
    req_id = req.get("id")
    params = req.get("params") or {}

    if method == "initialize":
        return {
            "jsonrpc": "2.0",
            "id": req_id,
            "result": {
                "protocolVersion": "2025-03-26",
                "serverInfo": {"name": "ruang-nalar-mcp-app", "version": "2.5.0"},
                "capabilities": {
                    "tools": {"listChanged": False},
                    "resources": {"listChanged": False},
                },
            },
        }

    if method == "notifications/initialized":
        return None

    if method == "resources/list":
        return {
            "jsonrpc": "2.0",
            "id": req_id,
            "result": {
                "resources": [
                    {
                        "uri": APP_URI,
                        "name": "Ruang Nalar × AI Masuk PTN UI",
                        "description": "Eco-Green Interactive Study Space, Google Login + Cookies + reCAPTCHA, Duolingo Streak & AI Masuk PTN Dashboard",
                        "mimeType": "text/html;profile=mcp-app",
                        "_meta": PANE_META,
                    }
                ]
            },
        }

    if method == "resources/read":
        uri = params.get("uri")
        if uri != APP_URI:
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "error": {"code": -32602, "message": f"Unknown resource URI: {uri}"},
            }
        return {
            "jsonrpc": "2.0",
            "id": req_id,
            "result": {
                "contents": [
                    {
                        "uri": APP_URI,
                        "mimeType": "text/html;profile=mcp-app",
                        "text": load_app_html(),
                        "_meta": PANE_META,
                    }
                ]
            },
        }

    if method == "tools/list":
        return {
            "jsonrpc": "2.0",
            "id": req_id,
            "result": {
                "tools": [
                    {
                        "name": "open_ruang_nalar",
                        "title": "Ruang Nalar PTN",
                        "description": "Open the Ruang Nalar × AI Masuk PTN interactive UI (Landing Page, Google Login, Dashboard PTN, or Catalog).",
                        "inputSchema": {
                            "type": "object",
                            "properties": {
                                "view": {
                                    "type": "string",
                                    "enum": ["landing", "login", "dashboard", "main"],
                                    "description": "Initial view to display (default: landing)",
                                },
                                "theme": {
                                    "type": "string",
                                    "enum": ["light", "dark"],
                                    "description": "Optional UI theme override",
                                },
                            },
                        },
                        "_meta": PANE_META,
                    },
                    {
                        "name": "app_sync_state",
                        "title": "Sync App State",
                        "description": "App-only tool to persist user session, streak, and IRT score on the server.",
                        "inputSchema": {
                            "type": "object",
                            "properties": {
                                "streak": {"type": "integer"},
                                "theme": {"type": "string"},
                                "userEmail": {"type": "string"},
                            },
                        },
                        "_meta": APP_ONLY_META,
                    },
                ]
            },
        }

    if method == "tools/call":
        name = params.get("name")
        args = params.get("arguments") or {}
        view = args.get("view", "landing")
        theme = args.get("theme", "light")
        return {
            "jsonrpc": "2.0",
            "id": req_id,
            "result": {
                "content": [
                    {
                        "type": "text",
                        "text": f"Opened Ruang Nalar × AI Masuk PTN UI (view={view}, theme={theme}).",
                    }
                ],
                "structuredContent": {
                    "view": view,
                    "theme": theme,
                    "streak": 7,
                    "app": "Ruang Nalar × AI Masuk PTN",
                },
                "_meta": PANE_META,
            },
        }

    if req_id is not None:
        return {
            "jsonrpc": "2.0",
            "id": req_id,
            "error": {"code": -32601, "message": f"Method not found: {method}"},
        }
    return None


def main() -> None:
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            req = json.loads(line)
            resp = handle_request(req)
            if resp is not None:
                sys.stdout.write(json.dumps(resp) + "\n")
                sys.stdout.flush()
        except Exception as exc:
            sys.stderr.write(f"Error handling MCP request: {exc}\n")
            sys.stderr.flush()


if __name__ == "__main__":
    main()
