import { useEffect } from 'react';

/**
 * Continuous frame-rate-independent damped scroll & parallax engine.
 * Eliminates mouse-wheel stepping by interpolating scroll values exponentially
 * every animation frame and driving GPU-composited transforms directly on refs.
 */
export function useParallax() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));

    const root = document.documentElement;
    const heroTrack = document.querySelector<HTMLElement>('[data-hero-track]');
    const skierEl = document.querySelector<HTMLElement>('[data-skier-carve]');
    const heroTypeEl = document.querySelector<HTMLElement>('[data-hero-type]');
    const heroFrontEl = document.querySelector<HTMLElement>('[data-hero-front]');
    const sectionEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-parallax-section]')
    );

    const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

    const readTargets = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const vh = window.innerHeight || 800;
      const docHeight = Math.max(document.documentElement.scrollHeight - vh, 1);

      const progressTarget = clamp01(scrollY / docHeight);

      let descentTarget = 0;
      if (heroTrack) {
        const rect = heroTrack.getBoundingClientRect();
        const scrollable = Math.max(heroTrack.offsetHeight - vh, 1);
        descentTarget = clamp01(-rect.top / scrollable);
      }

      const sectionTargets = sectionEls.map((el) => {
        const rect = el.getBoundingClientRect();
        const total = vh + rect.height;
        return clamp01((vh - rect.top) / total) * 2 - 1;
      });

      return { progressTarget, descentTarget, sectionTargets };
    };

    const initial = readTargets();
    let smoothProgress = initial.progressTarget;
    let smoothDescent = initial.descentTarget;
    const smoothSections = [...initial.sectionTargets];

    let rafId: number | null = null;
    let lastTime = performance.now();
    let active = true;

    const applyTransforms = (d: number) => {
      const isMobile = window.innerWidth < 640;

      root.style.setProperty('--scroll-progress', smoothProgress.toFixed(4));
      root.style.setProperty('--descent', d.toFixed(4));
      root.style.setProperty('--scroll-cue-opacity', clamp01(1 - d * 5.2).toFixed(3));

      if (skierEl) {
        // Gentle S-turn downhill glide along the mountain's actual ~22° fall line
        const ease = d * d * (3 - 2 * d); // smoothstep for natural start & carve settle
        const sway = Math.sin(d * Math.PI * 1.55) * (isMobile ? 2.1 : 3.2);
        const startX = isMobile ? 4.5 : 6.0;
        const endX = isMobile ? -8.5 : -10.0;
        const startY = isMobile ? -3.0 : -4.0;
        const endY = isMobile ? 7.5 : 9.0;

        const tx = startX + (endX - startX) * ease + sway * (1 - d * 0.25);
        const ty = startY + (endY - startY) * ease + Math.sin(d * Math.PI) * 1.4;
        const scale = isMobile ? 1.24 + ease * 0.16 : 1.28 + ease * 0.16;
        // Edge-roll banks softly into the carve as the skier turns
        const rot = -0.6 + Math.sin(d * Math.PI * 1.55) * (isMobile ? 1.4 : 1.9) - ease * 1.5;

        skierEl.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
      }

      if (heroTypeEl) {
        // Opposing up-right motion amplifies perceived downhill speed
        const tx = d * (isMobile ? 16 : 36);
        const ty = -d * (isMobile ? 96 : 138);
        const scale = 1 + d * (isMobile ? 0.04 : 0.07);
        const opacity = clamp01(1 - d * 0.92);
        heroTypeEl.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        heroTypeEl.style.opacity = opacity.toFixed(3);
      }

      if (heroFrontEl) {
        const ty = -d * 58;
        const opacity = clamp01(1 - d * 1.45);
        heroFrontEl.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        heroFrontEl.style.opacity = opacity.toFixed(3);
      }

      sectionEls.forEach((el, idx) => {
        el.style.setProperty('--p', smoothSections[idx].toFixed(4));
      });
    };

    const tick = (now: number) => {
      if (!active) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const { progressTarget, descentTarget, sectionTargets } = readTargets();

      // Frame-rate-independent exponential damping for silky glide feel
      const k = 1 - Math.exp(-dt * 7.2);
      const kFast = 1 - Math.exp(-dt * 9.0);

      smoothProgress += (progressTarget - smoothProgress) * kFast;
      smoothDescent += (descentTarget - smoothDescent) * k;

      for (let i = 0; i < sectionEls.length; i++) {
        smoothSections[i] += (sectionTargets[i] - smoothSections[i]) * k;
      }

      // Snap tiny residuals cleanly when idle
      if (Math.abs(progressTarget - smoothProgress) < 0.0001) smoothProgress = progressTarget;
      if (Math.abs(descentTarget - smoothDescent) < 0.0001) smoothDescent = descentTarget;

      applyTransforms(smoothDescent);

      // Keep running continuously only while values are settling or user is scrolling
      const stillMoving =
        Math.abs(progressTarget - smoothProgress) > 0.0002 ||
        Math.abs(descentTarget - smoothDescent) > 0.0002 ||
        sectionTargets.some((t, i) => Math.abs(t - smoothSections[i]) > 0.0005);

      if (stillMoving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const wake = () => {
      if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Initial frame immediately so layout is exact at scrollY = 0
    applyTransforms(smoothDescent);

    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake, { passive: true });

    return () => {
      active = false;
      observer.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);
}
