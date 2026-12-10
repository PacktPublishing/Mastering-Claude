# Wan 2.7 + Cinematic Studio 3.0 — Combined Reference

Two utility models. Worth knowing, rarely the first pick.

---

## Wan 2.7 (`wan2_7`)

### Params (verified via `higgsfield model get wan2_7`)

| Param | Values | Default | Notes |
|-------|--------|---------|-------|
| `aspect_ratio` | 16:9, 9:16, 1:1, 4:3, 3:4 | 16:9 | No 21:9 |
| `duration` | integer | 5 | Typical 5s |
| `resolution` | 720p, 1080p | 720p | 1080p available |
| `prompt` | string | — | Required |
| `medias` | array | — | Reference images |

### Strengths

- **Fast, balanced quality/cost** — good for iterative work
- **1080p available**
- **Standard aspect-ratio range** including 4:3 retro
- **Solid all-rounder** — no glaring weaknesses, no specialist strengths

### Weaknesses

- **No audio**
- **No 21:9 cinemascope**
- **No genre tags or quality knob** — flat-feature model
- **Less polished** than Veo 3.1 or Kling Pro mode for hero shots

### When to use Wan 2.7

- Iterating on a prompt before committing credits to Veo Ultra
- Quick b-roll where good-enough beats best
- 4:3 retro / TV look (Seedance is the only other option for this)
- Cost-sensitive output

### Recommended defaults

```
wan2_7
aspect_ratio: 16:9 or 9:16
duration: 5
resolution: 1080p
```

### CLI

```bash
higgsfield generate create wan2_7 \
  --prompt "<prompt>" \
  --aspect_ratio 16:9 \
  --duration 5 \
  --resolution 1080p \
  --wait --wait-timeout 20m
```

Reference image: `--medias ./image.jpg`

---

## Cinematic Studio 3.0 (`cinematic_studio_3_0`)

### Params (verified via `higgsfield model get cinematic_studio_3_0`)

| Param | Values | Default | Notes |
|-------|--------|---------|-------|
| `aspect_ratio` | 16:9, 9:16, 1:1 | 16:9 | Standard set |
| `duration` | integer | 5 | Typical 5s |
| `prompt` | string | — | Required |
| `medias` | array | — | Reference images |

The simplest video model on Higgsfield — just prompt, aspect, duration.

### Strengths

- **Higgsfield's signature cinematic look out of the box** — teal-amber, soft falloff, slightly desaturated, anamorphic-feel framing
- **Minimal knob-fiddling** — write a prompt, get a cinematic clip
- **Good for users new to video prompting** — fewer ways to mis-configure

### Weaknesses

- **Less control** — no quality, no genre, no resolution flag
- **Style is fixed-cinematic** — can't easily get clean documentary or bright commercial looks
- **No audio**
- **Output sometimes drifts** — fewer levers to correct it

### When to use Cinematic Studio 3.0

- You want "Higgsfield cinematic" without effort
- Quick polished social posts where the signature look is the goal
- Teaching materials / demos where you want consistent aesthetic across many shots

### Recommended defaults

```
cinematic_studio_3_0
aspect_ratio: 9:16 (Reels) or 16:9 (YT)
duration: 5
```

### CLI

```bash
higgsfield generate create cinematic_studio_3_0 \
  --prompt "<prompt>" \
  --aspect_ratio 9:16 \
  --duration 5 \
  --wait --wait-timeout 20m
```

Reference image: `--medias ./image.jpg`

---

## Decision rule of thumb

- **Prototype / iterate** → Wan 2.7 or Veo 3.1 Lite
- **Final hero** → Veo 3.1 Ultra or Kling Pro
- **"Make it look like Higgsfield" without thinking** → Cinematic Studio 3.0
- **Cinemascope** → Seedance 2.0 (21:9)
- **Audio** → Kling 3.0
- **10-second take** → Minimax Hailuo
- **Default** → Veo 3.1 high quality
