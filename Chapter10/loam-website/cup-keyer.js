/* ============================================================
   cup-keyer.js
   Per-frame compositing of the tea video onto a transparent layer.
   Uses a spatial ROI mask (cup + saucer + steam column) combined with
   a hard luminance threshold to keep cup colours saturated.
   ============================================================ */

(function () {
  function setup(container) {
    const canvas = container.querySelector('canvas');
    if (!canvas) return;

    const video = document.createElement('video');
    video.src = container.dataset.videoSrc || 'assets/tea-brewing.mp4';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = true;
    video.preload = 'auto';
    video.style.cssText = 'position:absolute;opacity:0;pointer-events:none;width:1px;height:1px;';
    container.appendChild(video);

    // Crop region in source pixels (video is 1920x1080).
    // Tight around the cup + saucer + spoon + steam plume.
    const cropX = 540, cropY = 0, cropW = 1000, cropH = 940;

    // Display canvas sized to its CSS box * dpr
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
    }
    resize();
    window.addEventListener('resize', resize);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    // Offscreen for raw frame
    const off = document.createElement('canvas');
    off.width = cropW;
    off.height = cropH;
    const offCtx = off.getContext('2d', { willReadFrequently: true });

    // -------- ROI mask --------
    const roi = new Uint8Array(cropW * cropH);
    const steamMap = new Uint8Array(cropW * cropH); // 1 = pixel is in steam region
    (function buildROI() {
      const inEllipse = (px, py, cx, cy, rx, ry) => {
        const dx = (px - cx) / rx, dy = (py - cy) / ry;
        return dx * dx + dy * dy <= 1;
      };
      for (let y = 0; y < cropH; y++) {
        for (let x = 0; x < cropW; x++) {
          let m = 0;
          let isSteam = 0;
          // Saucer ellipse - tight enough to exclude wood on the right
          if (inEllipse(x, y, 460, 800, 420, 135)) m = 255;
          // Cup body ellipse
          else if (inEllipse(x, y, 455, 580, 305, 220)) m = 255;
          // Steam column: triangular plume, narrow at top
          else if (y < 560) {
            const cy = y / 560;
            const halfW = 60 + cy * 260;
            const cx = 470;
            const dist = Math.abs(x - cx);
            if (dist <= halfW) {
              const t = dist / halfW;
              m = Math.round(Math.min(1, (1 - t * t * t) * 1.2) * 255);
              isSteam = 1;
            }
          }
          roi[y * cropW + x] = m;
          steamMap[y * cropW + x] = isSteam;
        }
      }
    })();

    // Cup region threshold (catches cream + tea + spoon)
    const LUM_CUP_LO = 85;
    const LUM_CUP_HI = 120;
    // Steam region threshold (keep only bright steam pixels)
    const LUM_STEAM_LO = 165;
    const LUM_STEAM_HI = 210;

    // Autoplay (defer until first interaction if blocked)
    const tryPlay = () => {
      const p = video.play();
      if (p && p.catch) p.catch(() => {
        const onUx = () => { video.play().catch(()=>{}); document.removeEventListener('pointerdown', onUx); };
        document.addEventListener('pointerdown', onUx, { once: true });
      });
    };
    if (video.readyState >= 2) tryPlay();
    else video.addEventListener('loadeddata', tryPlay, { once: true });

    function processFrame() {
      try {
        if (video.readyState >= 2 && !video.paused) {
          offCtx.drawImage(video, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

          const img = offCtx.getImageData(0, 0, cropW, cropH);
          const d = img.data;
          const len = d.length;

          for (let i = 0, p = 0; i < len; i += 4, p++) {
            const m = roi[p];
            if (m === 0) {
              d[i + 3] = 0;
              continue;
            }
            const r = d[i], g = d[i + 1], b = d[i + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            let a;
            if (steamMap[p]) {
              if (lum <= LUM_STEAM_LO) a = 0;
              else if (lum >= LUM_STEAM_HI) a = 255;
              else a = Math.round(((lum - LUM_STEAM_LO) / (LUM_STEAM_HI - LUM_STEAM_LO)) * 255);
            } else {
              if (lum <= LUM_CUP_LO) a = 0;
              else if (lum >= LUM_CUP_HI) a = 255;
              else a = Math.round(((lum - LUM_CUP_LO) / (LUM_CUP_HI - LUM_CUP_LO)) * 255);
            }
            d[i + 3] = (a * m) >> 8;
          }
          offCtx.putImageData(img, 0, 0);

          // Draw to display canvas using object-fit: contain
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          const dw = canvas.width, dh = canvas.height;
          const sAR = cropW / cropH, dAR = dw / dh;
          let drawW, drawH, dx, dy;
          if (dAR > sAR) {
            // canvas wider than crop -> fit height, letterbox sides
            drawH = dh;
            drawW = dh * sAR;
            dy = 0; dx = (dw - drawW) / 2;
          } else {
            drawW = dw;
            drawH = dw / sAR;
            dx = 0; dy = (dh - drawH) / 2;
          }
          ctx.drawImage(off, dx, dy, drawW, drawH);
        }
      } catch (e) { /* swallow */ }
    }
    setInterval(processFrame, 1000 / 30);
  }

  function init() {
    document.querySelectorAll('[data-cup-keyer]').forEach(setup);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
