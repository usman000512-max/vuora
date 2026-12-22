'use client';
import { useEffect, useRef } from 'react';

const STEP = 8, FRAMES = 41, W = 800, H = 720;

/** One ribbon stays in view and changes shape as the six stages scroll past. The page scrolls normally. */
export function ProcessRibbon() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const section = el.closest<HTMLElement>('.proc')!;
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    let kill = () => {}, gone = false;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (gone) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = el.getContext('2d')!;
      const size = innerWidth < 700 ? 'small' : 'large';
      const imgs = Array.from({ length: FRAMES }, (_, i) => { const im = new Image(); im.src = `/ribbon/fold/${size}/${String(i).padStart(2, '0')}.webp`; return im; });
      const state = { f: 0 };
      let shown = -1;
      const draw = () => {
        let i = Math.round(state.f);
        // Until a frame has arrived, show the nearest finished one before it.
        while (i > 0 && !(imgs[i].complete && imgs[i].naturalWidth)) i--;
        if (i === shown || !imgs[i].naturalWidth) return;
        shown = i;
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(imgs[i], 0, 0, W, H);
      };
      const stages = [...section.querySelectorAll<HTMLElement>('.stage')];
      const target = () => {
        const mid = innerHeight / 2;
        const centres = stages.map((s) => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
        let p = 0;
        if (mid <= centres[0]) p = 0;
        else if (mid >= centres[5]) p = 5;
        else {
          const i = centres.findIndex((c, n) => mid >= c && mid < centres[n + 1]);
          const k = Math.min(1, Math.max(0, ((mid - centres[i]) / (centres[i + 1] - centres[i]) - 0.2) / 0.6));
          p = i + k * k * (3 - 2 * k);
          // On phones the words pass over the ribbon between stages, so it steps back for a moment.
          if (size === 'small') el.style.opacity = String(1 - 2.4 * k * (1 - k));
        }
        return p * STEP;
      };
      const update = () => gsap.to(state, { f: target(), duration: 0.45, ease: 'power2.out', overwrite: true, onUpdate: draw });
      const st = ScrollTrigger.create({ trigger: section, start: 'top bottom', end: 'bottom top', onUpdate: update, onRefresh: update });
      imgs.forEach((im) => (im.onload = () => { shown = -1; draw(); }));
      update();
      kill = () => { st.kill(); gsap.killTweensOf(state); };
    };

    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '1200px 0px' });
    io.observe(section);
    return () => { gone = true; io.disconnect(); kill(); };
  }, []);

  return (
    <div className="proc-live" aria-hidden="true">
      <div><canvas ref={canvas} width={W} height={H} /></div>
    </div>
  );
}
