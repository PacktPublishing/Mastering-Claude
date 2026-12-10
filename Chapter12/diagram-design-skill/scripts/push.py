"""
Canvas API helpers for pushing diagrams to the Excalidraw server.

Three functions:
    clear_then_batch(elements)  — clear canvas first, then add elements
    batch_append(elements)      — add elements without clearing (sits next to existing)
    sync(elements)              — POST /api/elements/sync (clear+write atomically; UNRELIABLE if browser tab is open — use clear_then_batch instead)

Set EXCALIDRAW_URL env var to override the default http://127.0.0.1:3000.
"""

import json
import os
import urllib.request

URL = os.environ.get("EXCALIDRAW_URL", "http://127.0.0.1:3000")

def _post(path, data=None, method="POST"):
    body = json.dumps(data).encode() if data is not None else None
    req = urllib.request.Request(f"{URL}{path}", data=body, method=method,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req) as r:
        return r.status, r.read().decode()

def clear():
    """DELETE /api/elements/clear — broadcasts to frontend over WebSocket."""
    return _post("/api/elements/clear", method="DELETE")

def batch_append(elements):
    """POST /api/elements/batch — adds elements alongside existing ones.

    Use when you want to draw next to an existing diagram without overwriting.
    Frontend WebSocket receives new elements and adopts them into its state.
    """
    status, body = _post("/api/elements/batch", {"elements": elements})
    print(f"BATCH {status}  ·  added {len(elements)} elements")
    return status, body

def clear_then_batch(elements):
    """DELETE /api/elements/clear → POST /api/elements/batch.

    The canonical 'fresh diagram' workflow. Reliable even with a browser tab open.
    """
    s1, _ = clear()
    s2, body = _post("/api/elements/batch", {"elements": elements})
    print(f"CLEAR {s1}  ·  BATCH {s2}  ·  pushed {len(elements)} elements")
    return s2, body

def sync(elements):
    """POST /api/elements/sync — atomic clear+write.

    WARNING: if a browser tab is open, the frontend's auto-push will overwrite
    your sync within ~30 seconds. Prefer clear_then_batch().
    """
    status, body = _post("/api/elements/sync", {"elements": elements})
    print(f"SYNC {status}  ·  wrote {len(elements)} elements (may be clobbered by frontend auto-push)")
    return status, body

def status():
    """GET /api/sync/status — element count + WebSocket clients."""
    req = urllib.request.Request(f"{URL}/api/sync/status")
    with urllib.request.urlopen(req) as r:
        d = json.loads(r.read().decode())
    print(f"server: {d['elementCount']} elements, {d['websocketClients']} ws clients")
    return d
