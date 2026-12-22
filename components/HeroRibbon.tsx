'use client';
import { useEffect, useRef } from 'react';

const FRAMES = 9, W = 1200, H = 750;

/** On a computer with a mouse, the ribbon turns a few degrees as the pointer moves. */
export function HeroRibbon({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1000px) and (prefers-reduced-motion: no-preference)');
    const net = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!fine.matches || net?.saveData) return;
    let raf = 0, stopped = false, pos = 0, goal = 0;
    const imgs: HTMLImageElement[] = [];
    const ctx = canvas.current!.getContext('2d')!;
    const draw = () => {
      raf = 0;
      pos += (goal - pos) * 0.12;
      const a = Math.floor(pos), k = pos - a;
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(imgs[a], 0, 0, W, H);
      if (k > 0.02 && imgs[a + 1]) { ctx.globalAlpha = k; ctx.drawImage(imgs[a + 1], 0, 0, W, H); ctx.globalAlpha = 1; }
      if (Math.abs(goal - pos) > 0.01) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      if (scrollY > innerHeight) return;
      goal = (1 - e.clientX / innerWidth) * (FRAMES - 1);
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const load = async () => {
      for (let i = 0; i < FRAMES; i++) { const im = new Image(); im.src = `/ribbon/turn/${String(i).padStart(2, '0')}.webp`; imgs.push(im); }
      try { await Promise.all(imgs.map((i) => i.decode())); } catch { return; }
      if (stopped) return;
      draw();
      box.current?.classList.add('is-live');
      addEventListener('pointermove', move, { passive: true });
    };
    const start = () => ('requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 1500));
    const t = setTimeout(start, 1800);
    return () => { stopped = true; clearTimeout(t); cancelAnimationFrame(raf); removeEventListener('pointermove', move); };
  }, []);

  return (
    <div className="hero-ribbon" ref={box} aria-hidden="true">
      {children}
      <canvas ref={canvas} width={W} height={H} />
    </div>
  );
}
