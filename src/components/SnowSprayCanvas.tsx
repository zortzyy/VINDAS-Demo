import { useEffect, useRef } from 'react';

interface Particle {
  kind: 'plume' | 'crystal' | 'streak' | 'wisp';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  aspect: number;
  alpha: number;
  life: number;
  maxLife: number;
  rot: number;
  vRot: number;
  drag: number;
  gravity: number;
}

interface AmbientFlake {
  depth: 0 | 1 | 2;
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  wobblePhase: number;
  wobbleSpeed: number;
  alpha: number;
}

interface SnowSprayCanvasProps {
  trackRef: React.RefObject<HTMLElement | null>;
}

/**
 * Generates an offscreen feathery powder-cloud sprite with bright sunlit white
 * crest and cool alpine ice-blue shadow underside so billowing spray looks
 * photographic and renders fast at 60–120fps on mobile.
 */
function createPowderSprite(size = 128): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;

  const cx = size / 2;
  const cy = size / 2;

  // Cool blue shadow base offset down-right (sun shines from upper-left)
  const lobes = [
    { x: cx + 6, y: cy + 8, r: size * 0.34, color: 'rgba(176, 212, 240, 0.34)' },
    { x: cx - 10, y: cy + 4, r: size * 0.28, color: 'rgba(205, 229, 247, 0.36)' },
    { x: cx + 14, y: cy - 4, r: size * 0.26, color: 'rgba(226, 241, 252, 0.38)' },
    { x: cx - 4, y: cy - 10, r: size * 0.32, color: 'rgba(248, 252, 255, 0.56)' },
    { x: cx - 12, y: cy - 6, r: size * 0.22, color: 'rgba(255, 255, 255, 0.62)' },
    { x: cx + 2, y: cy - 2, r: size * 0.24, color: 'rgba(255, 255, 255, 0.45)' },
  ];

  for (const lobe of lobes) {
    const grad = g.createRadialGradient(lobe.x, lobe.y, 0, lobe.x, lobe.y, lobe.r);
    grad.addColorStop(0, lobe.color);
    grad.addColorStop(0.5, lobe.color.replace(/[\d.]+\)$/, '0.16)'));
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(lobe.x, lobe.y, lobe.r, 0, Math.PI * 2);
    g.fill();
  }

  return c;
}

/** Soft out-of-focus snow bokeh sprite for depth flakes near the camera lens. */
function createBokehSprite(size = 48): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;
  const half = size / 2;
  const grad = g.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
  grad.addColorStop(0.35, 'rgba(240, 249, 255, 0.55)');
  grad.addColorStop(1, 'rgba(240, 249, 255, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

/**
 * Realistic scroll-driven alpine snow-spray engine.
 * Synchronizes smoothly damped skier descent with directional roostertail
 * powder plumes, faceted ice crystals, diagonal wind-streaks, soft edge wisps,
 * and 3-plane ambient mountain snowfall.
 */
export function SnowSprayCanvas({ trackRef }: SnowSprayCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const puffSprite = createPowderSprite(128);
    const bokehSprite = createBokehSprite(48);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let isVisible = true;

    const particles: Particle[] = [];
    const ambient: AmbientFlake[] = [];
    const MAX_PARTICLES = 260;

    let smoothDescent = 0;
    let prevDescent = 0;
    let smoothedSpeed = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const seedAmbient = () => {
      ambient.length = 0;
      const count = width < 640 ? 32 : 54;
      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        const depth: 0 | 1 | 2 = roll < 0.52 ? 0 : roll < 0.85 ? 1 : 2;
        ambient.push({
          depth,
          x: Math.random() * width,
          y: Math.random() * height,
          r: depth === 0 ? 0.9 + Math.random() * 1.1 : depth === 1 ? 1.6 + Math.random() * 1.6 : 4.5 + Math.random() * 4.5,
          vx: depth === 0 ? -10 - Math.random() * 8 : depth === 1 ? -22 - Math.random() * 16 : -42 - Math.random() * 30,
          vy: depth === 0 ? 16 + Math.random() * 14 : depth === 1 ? 34 + Math.random() * 26 : 62 + Math.random() * 42,
          wobblePhase: Math.random() * Math.PI * 2,
          wobbleSpeed: 1.2 + Math.random() * 1.8,
          alpha: depth === 0 ? 0.3 + Math.random() * 0.25 : depth === 1 ? 0.5 + Math.random() * 0.3 : 0.22 + Math.random() * 0.22,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedAmbient();
    };

    const getTargetDescent = () => {
      const track = trackRef.current;
      if (!track) return 0;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      return Math.min(Math.max(-rect.top / scrollable, 0), 1);
    };

    const pushParticle = (p: Particle) => {
      if (particles.length >= MAX_PARTICLES) particles.shift();
      particles.push(p);
    };

    const emitPowderRun = (d: number, intensity: number) => {
      const isMobile = width < 640;
      const ease = d * d * (3 - 2 * d);
      const sway = Math.sin(d * Math.PI * 1.55) * (isMobile ? 0.02 : 0.032);

      // Anchor emission directly to the carving ski tails as the skier glides down-left
      const tailX = width * ((isMobile ? 0.60 : 0.59) - ease * (isMobile ? 0.14 : 0.16) + sway);
      const tailY = height * ((isMobile ? 0.72 : 0.74) + ease * (isMobile ? 0.08 : 0.07));

      // 1. Directional feathery powder roostertail billowing UP-RIGHT behind the ski edge
      const plumeCount = Math.min(Math.floor(1 + intensity * 3.8), 4);
      for (let i = 0; i < plumeCount; i++) {
        const upRight = Math.random() < 0.78;
        const speed = (65 + Math.random() * 195) * (0.6 + intensity * 0.75);
        const angle = upRight
          ? -Math.PI * (0.1 + Math.random() * 0.3) // trailing plume up-right
          : -Math.PI * (0.62 + Math.random() * 0.25); // lighter front-edge kick left

        pushParticle({
          kind: 'plume',
          x: tailX + (Math.random() - 0.5) * (isMobile ? 52 : 96),
          y: tailY + (Math.random() - 0.5) * 26,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: (isMobile ? 52 : 84) + Math.random() * (isMobile ? 74 : 118),
          aspect: 0.75 + Math.random() * 0.55,
          alpha: 0.22 + Math.random() * 0.22,
          life: 0,
          maxLife: 0.9 + Math.random() * 0.95,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 1.1,
          drag: 2.35, // realistic dry-powder air deceleration
          gravity: 55,
        });
      }

      // 2. Crisp faceted snow crystals & ice granules erupting from ski edge
      const crystalCount = Math.min(Math.floor(3 + intensity * 14), 18);
      for (let i = 0; i < crystalCount; i++) {
        const upRight = Math.random() < 0.72;
        const speed = (150 + Math.random() * 390) * (0.6 + intensity * 0.85);
        const angle = upRight
          ? -Math.PI * (0.05 + Math.random() * 0.38)
          : -Math.PI * (0.58 + Math.random() * 0.35);

        pushParticle({
          kind: 'crystal',
          x: tailX + (Math.random() - 0.5) * (isMobile ? 48 : 88),
          y: tailY + (Math.random() - 0.5) * 22,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 40,
          size: 1.8 + Math.random() * 3.8,
          aspect: 0.5 + Math.random() * 0.75,
          alpha: 0.72 + Math.random() * 0.28,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.8,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 8,
          drag: 1.35,
          gravity: 390,
        });
      }

      // 3. Fast diagonal motion-blurred foreground spray streaks rushing past camera
      if (intensity > 0.22) {
        const streakCount = Math.min(Math.floor(intensity * 3.2), 4);
        for (let i = 0; i < streakCount; i++) {
          const fromRight = Math.random() < 0.65;
          const speed = 340 + Math.random() * 440;
          pushParticle({
            kind: 'streak',
            x: fromRight ? width * (0.45 + Math.random() * 0.5) : width * (0.05 + Math.random() * 0.4),
            y: height * (0.45 + Math.random() * 0.5),
            vx: fromRight ? speed * 0.55 : -speed * 0.6,
            vy: -speed * 0.52,
            size: 1.6 + Math.random() * 2.2,
            aspect: 6 + Math.random() * 9,
            alpha: 0.32 + Math.random() * 0.34,
            life: 0,
            maxLife: 0.28 + Math.random() * 0.25,
            rot: 0,
            vRot: 0,
            drag: 0.6,
            gravity: 60,
          });
        }
      }

      // 4. Soft edge-sweeping powder wisps around bottom corners (never blocks skier face)
      if (intensity > 0.28 && Math.random() < Math.min(intensity * 0.7, 0.72)) {
        const onRight = Math.random() < 0.58;
        pushParticle({
          kind: 'wisp',
          x: onRight ? width * (0.72 + Math.random() * 0.32) : width * (-0.04 + Math.random() * 0.3),
          y: height * (0.62 + Math.random() * 0.4),
          vx: onRight ? 28 + Math.random() * 55 : -28 - Math.random() * 55,
          vy: -38 - Math.random() * 68,
          size: (isMobile ? 95 : 150) + Math.random() * (isMobile ? 90 : 140),
          aspect: 0.8 + Math.random() * 0.4,
          alpha: 0.16 + Math.random() * 0.18,
          life: 0,
          maxLife: 0.8 + Math.random() * 0.65,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.6,
          drag: 1.8,
          gravity: 18,
        });
      }
    };

    const drawFrame = (now: number) => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Match the exact exponential damping of useParallax so skier & snow stay locked
      const targetDescent = getTargetDescent();
      smoothDescent += (targetDescent - smoothDescent) * (1 - Math.exp(-dt * 7.2));
      const delta = smoothDescent - prevDescent;
      prevDescent = smoothDescent;

      const instantSpeed = Math.abs(delta) / Math.max(dt, 0.016);
      smoothedSpeed = smoothedSpeed * 0.86 + instantSpeed * 0.14;

      if (smoothedSpeed > 0.025) {
        emitPowderRun(smoothDescent, Math.min(smoothedSpeed * 1.65, 2.3));
      } else if (smoothDescent > 0.08 && smoothDescent < 0.96 && Math.random() < 0.42) {
        // Soft continuous roostertail trail while holding mid-slope
        emitPowderRun(smoothDescent, 0.28 + smoothDescent * 0.26);
      }

      ctx.clearRect(0, 0, width, height);

      // Layer A: 3-plane ambient alpine snowfall (depth + subtle wind sway)
      for (const f of ambient) {
        const windGust = Math.sin(elapsed * f.wobbleSpeed + f.wobblePhase) * (f.depth === 0 ? 6 : 16);
        // Stronger horizontal drift when carving fast
        const carveBoost = 1 + smoothedSpeed * 0.85;
        f.x += (f.vx * carveBoost + windGust) * dt;
        f.y += f.vy * (1 + smoothedSpeed * 0.45) * dt;

        if (f.y > height + 16) {
          f.y = -16;
          f.x = Math.random() * (width + 90);
        }
        if (f.x < -24) f.x = width + 24;
        if (f.x > width + 32) f.x = -20;

        ctx.globalAlpha = f.alpha;
        if (f.depth === 2) {
          ctx.drawImage(bokehSprite, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
        } else {
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Layer B: Billowing powder plumes, faceted crystals, speed streaks & edge wisps
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const t = p.life / p.maxLife;
        // Soft natural attack & gradual feathery dissipate
        const fade = t < 0.14 ? t / 0.14 : Math.pow(1 - (t - 0.14) / 0.86, 1.45);

        const damping = Math.exp(-p.drag * dt);
        p.vx *= damping;
        p.vy = p.vy * damping + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;

        if (p.kind === 'plume' || p.kind === 'wisp') {
          const grow = p.kind === 'plume' ? 0.65 + Math.pow(t, 0.72) * 1.35 : 0.85 + t * 0.65;
          const drawW = p.size * grow;
          const drawH = drawW * p.aspect;

          ctx.globalAlpha = Math.max(0, p.alpha * fade);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.drawImage(puffSprite, -drawW / 2, -drawH / 2, drawW, drawH);
          ctx.restore();
        } else if (p.kind === 'crystal') {
          ctx.globalAlpha = Math.max(0, p.alpha * fade);
          ctx.fillStyle = t < 0.35 ? '#FFFFFF' : '#E3F2FD';
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          // Irregular diamond/crystal shard reads sharper than circles
          const rx = p.size;
          const ry = p.size * p.aspect;
          ctx.beginPath();
          ctx.moveTo(0, -ry);
          ctx.lineTo(rx, 0);
          ctx.lineTo(0, ry);
          ctx.lineTo(-rx * 0.9, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else {
          // Motion-blurred diagonal spray streak
          const angle = Math.atan2(p.vy, p.vx);
          ctx.globalAlpha = Math.max(0, p.alpha * fade);
          ctx.fillStyle = '#FFFFFF';
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(angle);
          const len = p.size * p.aspect;
          const grad = ctx.createLinearGradient(-len / 2, 0, len / 2, 0);
          grad.addColorStop(0, 'rgba(255,255,255,0)');
          grad.addColorStop(0.55, 'rgba(255,255,255,0.9)');
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = grad;
          ctx.fillRect(-len / 2, -p.size * 0.45, len, p.size * 0.9);
          ctx.restore();
        }
      }

      // Layer C: Gentle backlit alpine snow-mist swelling along bottom slope
      if (smoothDescent > 0.14) {
        const mistStrength = Math.min((smoothDescent - 0.14) / 0.72, 1) * 0.38;
        const mistH = height * (0.18 + smoothDescent * 0.14);
        const mistGrad = ctx.createLinearGradient(0, height - mistH, 0, height);
        mistGrad.addColorStop(0, 'rgba(227, 239, 248, 0)');
        mistGrad.addColorStop(1, `rgba(244, 248, 251, ${mistStrength.toFixed(3)})`);
        ctx.globalAlpha = 1;
        ctx.fillStyle = mistGrad;
        ctx.fillRect(0, height - mistH, width, mistH);
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        isVisible = visible;
        if (visible && rafId === null) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(drawFrame);
        }
      },
      { threshold: 0.01 }
    );

    resize();
    if (trackRef.current) {
      observer.observe(trackRef.current);
    }
    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [trackRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[15] h-full w-full"
    />
  );
}
