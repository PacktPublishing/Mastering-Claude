#!/usr/bin/env python3
"""
Neural Network Animation
Uses FFmpeg's geq (general equation) filter — no Python image libs needed.
Output: 1280×720, 30 fps, 10 s MP4
"""
import math, subprocess

W, H   = 1280, 720
FPS    = 30
DUR    = 10
NODE_R = 22
GLOW_SQ = str(18**2)   # neuron glow sigma²

OUT = "media/neural_network.mp4"

# ── Layout ────────────────────────────────────────────────────────────────────
LAYERS   = [4, 6, 6, 3]
N_LAYERS = len(LAYERS)
X_MARGIN = 160
Y_MARGIN = 90

layer_x = [int(X_MARGIN + i*(W-2*X_MARGIN)/(N_LAYERS-1)) for i in range(N_LAYERS)]
layer_y = []
for li, n in enumerate(LAYERS):
    if n == 1:
        ys = [H // 2]
    else:
        ys = [int(Y_MARGIN + ni*(H-2*Y_MARGIN)/(n-1)) for ni in range(n)]
    layer_y.append(ys)

# ── Per-layer colors (R, G, B) ────────────────────────────────────────────────
LAYER_COLORS = [
    (0,   210, 255),   # input  — cyan
    (70,  100, 255),   # hidden 1 — blue
    (130,  60, 240),   # hidden 2 — indigo
    (255,  70, 170),   # output — pink
]

# ── Build geq expression for one channel ──────────────────────────────────────
def build_expr(ch: int) -> str:
    """ch: 0=r, 1=g, 2=b"""
    parts = []

    # Background: dark navy + subtle radial centre highlight
    bg_base   = (6,   3, 18)
    bg_center = (12,  6, 35)
    parts.append(str(bg_base[ch]))
    ctr_dist = f"sqrt(pow(X-{W//2},2)+pow(Y-{H//2},2))"
    parts.append(f"{bg_center[ch]}*max(0,1-{ctr_dist}/{W//2:.0f})")

    # ── Connection lines + signal pulses ─────────────────────────────────────
    line_c  = (45, 80, 190)   # dim blue connections
    pulse_c = (200, 235, 255) # bright white-blue pulse
    conn_idx = 0
    for li in range(N_LAYERS - 1):
        for ni in range(LAYERS[li]):
            x0, y0 = layer_x[li],   layer_y[li][ni]
            for nj in range(LAYERS[li+1]):
                x1, y1 = layer_x[li+1], layer_y[li+1][nj]
                dx = x1 - x0
                dy = y1 - y0
                L  = math.sqrt(dx*dx + dy*dy)

                # Distance to infinite line through (x0,y0)→(x1,y1)
                dline = f"abs((X-{x0})*{dy:.1f}-(Y-{y0})*{dx:.1f})/{L:.2f}"
                parts.append(f"{line_c[ch]}*0.22*exp(-pow({dline},2)/6.25)")

                # Signal pulse travelling along the connection
                phoff = round(conn_idx * 0.17 % 1.0, 3)
                sig_t = f"mod(T*0.65+{phoff},1)"
                spx   = f"({x0:.0f}+({sig_t})*{dx:.0f})"
                spy   = f"({y0:.0f}+({sig_t})*{dy:.0f})"
                sdist = f"sqrt(pow(X-{spx},2)+pow(Y-{spy},2))"
                # Pulses appear after first second
                active = f"min(1,max(0,(T-1)*2))"
                parts.append(f"{pulse_c[ch]}*{active}*exp(-pow({sdist},2)/49)")
                conn_idx += 1

    # ── Neurons ───────────────────────────────────────────────────────────────
    for li in range(N_LAYERS):
        nc  = LAYER_COLORS[li][ch]
        cx  = layer_x[li]
        rev = round(li * 0.3, 2)
        for ni, cy in enumerate(layer_y[li]):
            phase = round(ni * 0.7 + li * 1.1, 2)
            # Reveal ramp × idle pulse
            act = (f"min(1,max(0,(T-{rev})*2.8))"
                   f"*(0.75+0.25*sin(6.2832*0.85*T+{phase}))")
            dist = f"sqrt(pow(X-{cx},2)+pow(Y-{cy},2))"
            # Soft glow extending beyond hard edge
            parts.append(f"{nc}*({act})*exp(-pow(max(0,{dist}-{NODE_R}),2)/{GLOW_SQ})")
            # Bright inner core (white highlight)
            parts.append(f"200*({act})*exp(-pow({dist},2)/36)")

    return "min(255,max(0," + "+".join(parts) + "))"

# ── Assemble filtergraph ──────────────────────────────────────────────────────
r_e = build_expr(0)
g_e = build_expr(1)
b_e = build_expr(2)

# format=rgb24 so geq r/g/b components work correctly
geq_str  = f"geq=r='{r_e}':g='{g_e}':b='{b_e}'"
vf = f"format=rgb24,{geq_str},format=yuv420p"

cmd = [
    "ffmpeg", "-y",
    "-f", "lavfi",
    "-i", f"color=black:size={W}x{H}:rate={FPS}",
    "-t", str(DUR),
    "-vf", vf,
    "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-pix_fmt", "yuv420p",
    OUT,
]

print(f"Generating {DUR}s neural network animation ({W}×{H} @ {FPS}fps)…")
print("This may take 1-3 minutes (FFmpeg is doing all the math).\n")
result = subprocess.run(cmd, capture_output=True, text=True)
if result.returncode == 0:
    print(f"Done!  →  {OUT}")
else:
    print("FFmpeg error (last 3000 chars):")
    print(result.stderr[-3000:])
