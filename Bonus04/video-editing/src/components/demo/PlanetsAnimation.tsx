import { useEffect, useRef } from "react";

// Deterministic RNG so stars are stable across renders
function seededRng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const DURATION = 5000; // ms — full 5-second cycle
const TWO_PI = Math.PI * 2;
const BASE = TWO_PI / DURATION; // 1 full orbit = 1× speed

// All sizes/radii as fractions of SCALE = min(W,H)/2
const PLANETS = [
  { orbitFrac: 0.115, sizeFrac: 0.012, rgb: [190, 190, 195] as const, speed: BASE * 4.15, a0: 0.6,  ring: false }, // Mercury
  { orbitFrac: 0.185, sizeFrac: 0.020, rgb: [235, 200, 120] as const, speed: BASE * 2.62, a0: 2.1,  ring: false }, // Venus
  { orbitFrac: 0.265, sizeFrac: 0.024, rgb: [ 65, 148, 232] as const, speed: BASE * 1.00, a0: 4.5,  ring: false }, // Earth
  { orbitFrac: 0.335, sizeFrac: 0.018, rgb: [204,  72,  28] as const, speed: BASE * 0.53, a0: 1.0,  ring: false }, // Mars
  { orbitFrac: 0.440, sizeFrac: 0.048, rgb: [202, 142,  58] as const, speed: BASE * 0.21, a0: 3.2,  ring: true  }, // Saturn
] as const;

const TRAIL_LEN = 40;

type Vec2 = { x: number; y: number };

export function PlanetsAnimation({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let W = 0, H = 0, CX = 0, CY = 0, SCALE = 0;

    function resize() {
      const r = canvas!.getBoundingClientRect();
      W = r.width;  H = r.height;
      canvas!.width  = W * dpr;
      canvas!.height = H * dpr;
      ctx!.resetTransform();
      ctx!.scale(dpr, dpr);
      CX = W / 2;  CY = H / 2;
      SCALE = Math.min(W, H) / 2;
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Generate stars once
    const rand = seededRng(42);
    const stars = Array.from({ length: 220 }, () => ({
      x: rand(), y: rand(),
      r: rand() * 1.4 + 0.3,
      phase: rand() * TWO_PI,
      freq: rand() * 0.0015 + 0.0004,
    }));

    // Per-planet trail queues
    const trails: Vec2[][] = PLANETS.map(() => []);

    const t0 = performance.now();

    function draw(now: number) {
      const ms = (now - t0) % DURATION;

      ctx!.clearRect(0, 0, W, H);

      // ── Deep-space background ──────────────────────────────────────────────
      const bg = ctx!.createRadialGradient(CX, CY, 0, CX, CY, SCALE * 1.6);
      bg.addColorStop(0,   "#0e1c40");
      bg.addColorStop(0.6, "#060c1e");
      bg.addColorStop(1,   "#020408");
      ctx!.fillStyle = bg;
      ctx!.fillRect(0, 0, W, H);

      // ── Nebula blobs ───────────────────────────────────────────────────────
      const nebulas = [
        { fx: 0.28, fy: 0.38, fr: 0.72, c: "55,18,105" },
        { fx: 0.78, fy: 0.68, fr: 0.55, c: "18,48,112" },
        { fx: 0.42, fy: 0.80, fr: 0.44, c: "88,16,78"  },
      ];
      for (const n of nebulas) {
        const nx = W * n.fx,  ny = H * n.fy,  nr = SCALE * n.fr;
        const ng = ctx!.createRadialGradient(nx, ny, 0, nx, ny, nr);
        ng.addColorStop(0, `rgba(${n.c},0.10)`);
        ng.addColorStop(1, `rgba(${n.c},0)`);
        ctx!.fillStyle = ng;
        ctx!.fillRect(0, 0, W, H);
      }

      // ── Stars ──────────────────────────────────────────────────────────────
      for (const s of stars) {
        const bri = 0.5 + 0.5 * Math.sin(ms * s.freq + s.phase);
        ctx!.beginPath();
        ctx!.arc(s.x * W, s.y * H, s.r, 0, TWO_PI);
        ctx!.fillStyle = `rgba(255,255,255,${(0.25 + bri * 0.75).toFixed(2)})`;
        ctx!.fill();
      }

      // ── Orbit guide lines ──────────────────────────────────────────────────
      ctx!.save();
      ctx!.setLineDash([2, 6]);
      ctx!.strokeStyle = "rgba(255,255,255,0.06)";
      ctx!.lineWidth = 0.7;
      for (const p of PLANETS) {
        ctx!.beginPath();
        ctx!.arc(CX, CY, p.orbitFrac * SCALE, 0, TWO_PI);
        ctx!.stroke();
      }
      ctx!.setLineDash([]);
      ctx!.restore();

      // ── Sun ────────────────────────────────────────────────────────────────
      const SR = SCALE * 0.050;

      // Outer corona pulse (slow 3s cycle)
      const pulse = 0.85 + 0.15 * Math.sin((ms / 3000) * TWO_PI);
      const corona = ctx!.createRadialGradient(CX, CY, SR * 0.5, CX, CY, SR * 5 * pulse);
      corona.addColorStop(0,    "rgba(255,225,80,0.38)");
      corona.addColorStop(0.30, "rgba(255,130,20,0.18)");
      corona.addColorStop(0.60, "rgba(255,55,0,0.06)");
      corona.addColorStop(1,    "rgba(255,0,0,0)");
      ctx!.fillStyle = corona;
      ctx!.beginPath();
      ctx!.arc(CX, CY, SR * 5 * pulse, 0, TWO_PI);
      ctx!.fill();

      // Sun body
      const sunG = ctx!.createRadialGradient(
        CX - SR * 0.35, CY - SR * 0.35, SR * 0.04,
        CX, CY, SR
      );
      sunG.addColorStop(0,    "#ffffe8");
      sunG.addColorStop(0.20, "#fff4a0");
      sunG.addColorStop(0.55, "#ffb020");
      sunG.addColorStop(1,    "#ff5500");
      ctx!.beginPath();
      ctx!.arc(CX, CY, SR, 0, TWO_PI);
      ctx!.fillStyle = sunG;
      ctx!.shadowBlur  = SR * 2.5;
      ctx!.shadowColor = "#ff9900";
      ctx!.fill();
      ctx!.shadowBlur = 0;

      // ── Planets ────────────────────────────────────────────────────────────
      for (let i = 0; i < PLANETS.length; i++) {
        const p = PLANETS[i];
        const angle = p.a0 + p.speed * ms;
        const OR    = p.orbitFrac * SCALE;
        const PS    = p.sizeFrac  * SCALE;
        const px    = CX + Math.cos(angle) * OR;
        const py    = CY + Math.sin(angle) * OR;
        const [r, g, b] = p.rgb;

        // Maintain trail
        trails[i].push({ x: px, y: py });
        if (trails[i].length > TRAIL_LEN) trails[i].shift();

        // Trail dots (fading)
        for (let j = 1; j < trails[i].length; j++) {
          const frac = j / trails[i].length;
          const pt   = trails[i][j];
          ctx!.beginPath();
          ctx!.arc(pt.x, pt.y, PS * 0.30 * frac, 0, TWO_PI);
          ctx!.fillStyle = `rgba(${r},${g},${b},${(frac * 0.38).toFixed(2)})`;
          ctx!.fill();
        }

        // Saturn ring — back half (drawn below planet)
        if (p.ring) drawRing(ctx!, px, py, PS, 0.26, Math.PI, TWO_PI);

        // Atmosphere glow
        const glow = ctx!.createRadialGradient(px, py, 0, px, py, PS * 3.2);
        glow.addColorStop(0, `rgba(${r},${g},${b},0.28)`);
        glow.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx!.fillStyle = glow;
        ctx!.beginPath();
        ctx!.arc(px, py, PS * 3.2, 0, TWO_PI);
        ctx!.fill();

        // Planet body (lit from upper-left)
        const body = ctx!.createRadialGradient(
          px - PS * 0.32, py - PS * 0.32, PS * 0.04,
          px, py, PS
        );
        body.addColorStop(0,   `rgb(${Math.min(255, r + 95)},${Math.min(255, g + 95)},${Math.min(255, b + 95)})`);
        body.addColorStop(0.5, `rgb(${r},${g},${b})`);
        body.addColorStop(1,   `rgb(${Math.max(0, r - 75)},${Math.max(0, g - 75)},${Math.max(0, b - 75)})`);

        ctx!.beginPath();
        ctx!.arc(px, py, PS, 0, TWO_PI);
        ctx!.fillStyle = body;
        ctx!.shadowBlur  = PS * 2.0;
        ctx!.shadowColor = `rgba(${r},${g},${b},0.9)`;
        ctx!.fill();
        ctx!.shadowBlur = 0;

        // Saturn ring — front half (drawn above planet)
        if (p.ring) drawRing(ctx!, px, py, PS, 0.26, 0, Math.PI);
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={`block w-full h-full ${className}`} />;
}

// Draws one half of Saturn's ring as a tilted ellipse
function drawRing(
  ctx: CanvasRenderingContext2D,
  cx: number, cy: number,
  PS: number, tilt: number,
  startAngle: number, endAngle: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  const rg = ctx.createLinearGradient(-PS * 2.1, 0, PS * 2.1, 0);
  rg.addColorStop(0,    "rgba(215,190,125,0.18)");
  rg.addColorStop(0.25, "rgba(230,205,140,0.72)");
  rg.addColorStop(0.50, "rgba(245,220,155,0.85)");
  rg.addColorStop(0.75, "rgba(230,205,140,0.72)");
  rg.addColorStop(1,    "rgba(215,190,125,0.18)");
  ctx.strokeStyle = rg;
  ctx.lineWidth   = PS * 0.34;
  ctx.beginPath();
  ctx.ellipse(0, 0, PS * 2.1, PS * tilt * 2, 0.22, startAngle, endAngle);
  ctx.stroke();
  ctx.restore();
}
