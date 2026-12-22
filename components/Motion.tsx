'use client';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

/** Rows and cards that rise as they come into view. Article text is left still, so it is easy to read. */
const RISE =
  '.serv li, .work-row, .tile-cap, .help li, .incl dl > div, .steps li, .fit li, .fit p, .beliefs li, .post, .faqs details, .case-why li, .case-text > *, .fold p, figcaption, .cta-text, .cta-direct, .cta .form, .closing > div, .foot-top > *';
/** Headlines that rise line by line. */
const HEADS = 'main h2:not(.work > h2):not(.form h2):not(.serv-row h2):not(.post h2):not(.prose h2), .next strong';
/** What follows the headline at the top of a page. */
const INTRO = '.crumbs, .top-kind, .top > .lead, .top-row > *, .byline, .hero-lead > *, .hero-act .btns, .hero-act > p, .contact .lead, .contact-direct, .contact .form, .lost picture, .lost .lead, .lost .btns';

const LEAVE = 420; // milliseconds the curtain takes to close, matched in globals.css
let headerSeen = false;

export function Motion() {
  const path = usePathname();
  const router = useRouter();
  const cursor = useRef<HTMLDivElement>(null);

  // The next page is here: open the curtain.
  useLayoutEffect(() => document.documentElement.classList.remove('is-leaving'), [path]);

  // Close the curtain before leaving for another page in the same tab.
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let passed = false;
    const click = (e: MouseEvent) => {
      if (passed) return;
      const a = (e.target as Element).closest?.('a');
      if (!a || calm.matches || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target || a.hasAttribute('download') || a.origin !== location.origin || !/^https?:$/.test(a.protocol)) return;
      if (a.pathname === location.pathname) return;
      e.preventDefault();
      document.documentElement.classList.add('is-leaving');
      const go = a.pathname + a.search + a.hash;
      setTimeout(() => {
        if (!process.env.NEXT_PUBLIC_PREVIEW) return router.push(go);
        passed = true;
        a.click();
        passed = false;
      }, LEAVE);
    };
    const back = (e: PageTransitionEvent) => e.persisted && document.documentElement.classList.remove('is-leaving');
    document.addEventListener('click', click, true);
    addEventListener('pageshow', back);
    return () => {
      document.removeEventListener('click', click, true);
      removeEventListener('pageshow', back);
    };
  }, [router]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let gone = false,
      stop = () => {};
    // GSAP arrives after the page itself, so it never delays the first view.
    const load = Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('gsap/SplitText')]);
    load.then(([{ gsap }, { ScrollTrigger }, { SplitText }]) => {
      if (gone) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      gsap.config({ nullTargetWarn: false }); // pages differ, so some targets are absent on purpose
      // Only play an entrance while the curtain still covers the page. Nothing already on screen is ever hidden again.
      const bar = document.querySelector('.curtain i')?.getAnimations()[0];
      const early = !!bar && Number(bar.currentTime ?? 0) < 300;
      const mm = gsap.matchMedia();
      mm.add({ calm: '(prefers-reduced-motion: reduce)', wide: '(min-width: 1000px)', fine: '(hover: hover) and (pointer: fine)', touch: '(hover: none)' }, (ctx) => {
        const { calm, wide, fine, touch } = ctx.conditions as Record<string, boolean>;
        if (calm) return;
        const all = <T extends HTMLElement>(s: string) => gsap.utils.toArray<T>(s);
        const below = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.92;
        const off: (() => void)[] = [];
        // Everything below the first view is prepared in small steps, so scrolling and tapping stay responsive.
        const steps: (() => void)[] = [];
        let timer = 0;
        const next = () => {
          const s = steps.shift();
          if (s) {
            ctx.add(s);
            timer = window.setTimeout(next, 16);
          }
        };

        // Headlines
        const lines = (el: HTMLElement, delay = 0, scroll = true) =>
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'ln',
            autoSplit: true,
            aria: 'none',
            onSplit: (s) =>
              gsap.from(s.lines, { yPercent: 112, duration: 1, ease: 'power4.out', stagger: 0.09, delay, scrollTrigger: scroll ? { trigger: el, start: 'top 88%', once: true } : undefined, onComplete: () => s.revert() }),
          });
        const letters = (el: HTMLElement, delay = 0, scroll = true) => {
          const s = SplitText.create(el, { type: 'chars' });
          gsap.from(s.chars, {
            yPercent: 55,
            skewX: -14,
            opacity: 0,
            duration: 0.9,
            ease: 'power4.out',
            stagger: 0.045,
            delay,
            scrollTrigger: scroll ? { trigger: el, start: 'top 86%', once: true } : undefined,
            onComplete: () => s.revert(),
          });
        };

        if (early) {
          all('.hero h1 > span').forEach((el, i) => letters(el, 0.3 + i * 0.22, false));
          all('.top-work h1').forEach((el) => letters(el, 0.3, false));
          all('.top:not(.top-work) h1, .contact h1, .lost h1').forEach((el) => lines(el, 0.35, false));
          gsap.from(all(INTRO), { y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07, delay: 0.55, clearProps: 'transform,opacity' });
          gsap.from('.case-cover', { y: 140, duration: 1.2, ease: 'power4.out', delay: 0.4, clearProps: 'transform' });
          if (!headerSeen) gsap.from('.logo, .head-nav a, .burger', { y: -28, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05, delay: 0.35, clearProps: 'transform,opacity' });
        }
        headerSeen = true;
        steps.push(() => {
          // Rows, cards and captions
          const rise = all(RISE).filter(below);
          gsap.set(rise, { y: 56, opacity: 0 });
          ScrollTrigger.batch(rise, { start: 'top 92%', once: true, onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, clearProps: 'transform,opacity' }) });
        });
        steps.push(() => {
          all('.stage p')
            .filter(below)
            .forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.25, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));

          // Project pictures open on the logo's 14 degree lean
          all('.tile-pic, .case-shots picture')
            .filter(below)
            .forEach((el) => {
              const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
              tl.fromTo(el, { clipPath: 'polygon(0% 100%, 100% 125%, 100% 125%, 0% 100%)' }, { clipPath: 'polygon(0% -25%, 100% 0%, 100% 125%, 0% 100%)', duration: 1.25, ease: 'power4.inOut', clearProps: 'clipPath' });
              const inner = el.matches('.tile-pic') ? el.querySelectorAll('picture') : el.querySelectorAll('img');
              tl.fromTo(inner, { scale: 1.22 }, { scale: 1, duration: 1.5, ease: 'power3.out', clearProps: 'transform' }, 0.1);
            });
        });
        steps.push(() => {
          // The staircase
          all('.why ul')
            .filter(below)
            .forEach((ul) => gsap.from(ul.children, { yPercent: 105, duration: 0.95, ease: 'back.out(1.25)', stagger: 0.09, scrollTrigger: { trigger: ul, start: 'top 82%', once: true }, clearProps: 'transform' }));

          // Slow movement tied to scrolling
          const drift = (el: gsap.TweenTarget, trigger: Element, from: gsap.TweenVars, to: gsap.TweenVars, start = 'top bottom', end = 'bottom top') =>
            gsap.fromTo(el, from, { ...to, ease: 'none', scrollTrigger: { trigger, start, end, scrub: 0.6 } });
          all('.hero').forEach((h) => {
            const at = { trigger: h, start: 'top top', end: 'bottom top', scrub: 0.6 };
            gsap.to(h.querySelector('.h-build'), { x: () => innerWidth * -0.05, ease: 'none', scrollTrigger: at });
            gsap.to(h.querySelector('.h-create'), { x: () => innerWidth * 0.02, ease: 'none', scrollTrigger: at });
            gsap.to(h.querySelector('.hero-ribbon'), { yPercent: 14, scale: 1.05, ease: 'none', scrollTrigger: at });
          });
          all('.closing').forEach((c) => drift(c.querySelector('.closing-ribbon'), c, { xPercent: 14, yPercent: 20, rotation: 7 }, { xPercent: 0, yPercent: 0, rotation: 0 }, 'top bottom', 'bottom bottom'));
          all('.fold').forEach((c) => drift(c.querySelector('picture'), c, { yPercent: 9, rotation: 4 }, { yPercent: -9, rotation: -4 }));
          all('.foot').forEach((f) => drift(f.querySelector('.foot-word'), f, { yPercent: 70 }, { yPercent: 0 }, 'top bottom', 'bottom bottom'));
          if (wide) {
            all('.t-bo, .t-ph, .related .tile:nth-child(2), .wall .w3, .wall .w8').forEach((t) => drift(t, t, { y: 70 }, { y: -30 }));
            all('.case-shots figure:nth-child(even)').forEach((t) => drift(t, t, { y: 70 }, { y: -30 }));
          }

          // Work page on phones: the full page moves with the visitor's own scrolling
          if (touch)
            all('.scroller .tile-pic').forEach((f) => {
              const img = f.querySelector('img')!;
              gsap.fromTo(img, { y: 0 }, { y: () => f.offsetHeight - img.offsetHeight, ease: 'none', scrollTrigger: { trigger: f, start: 'top 62%', end: 'bottom 12%', scrub: 0.8, invalidateOnRefresh: true } });
            });
        });
        // One headline at a time
        steps.push(() => {
          all('.work > h2, .stage h3').filter(below).forEach((el) => steps.push(() => letters(el)));
          all(HEADS).filter(below).forEach((el) => steps.push(() => lines(el)));
        });
        timer = window.setTimeout(next, 16);

        // Mouse only: buttons lean towards the pointer, and projects show a label that follows it
        if (fine) {
          all('.btn').forEach((b) => {
            const move = (e: PointerEvent) => {
              const r = b.getBoundingClientRect();
              gsap.to(b, { '--mx': `${(e.clientX - r.left - r.width / 2) * 0.18}px`, '--my': `${(e.clientY - r.top - r.height / 2) * 0.3}px`, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
            };
            const leave = () => gsap.to(b, { '--mx': '0px', '--my': '0px', duration: 0.8, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' });
            b.addEventListener('pointermove', move);
            b.addEventListener('pointerleave', leave);
            off.push(() => {
              b.removeEventListener('pointermove', move);
              b.removeEventListener('pointerleave', leave);
            });
          });
          const c = cursor.current!;
          const x = gsap.quickTo(c, 'x', { duration: 0.35, ease: 'power3' }),
            y = gsap.quickTo(c, 'y', { duration: 0.35, ease: 'power3' });
          let on = false;
          const follow = (e: PointerEvent) => {
            const over = !!(e.target as Element).closest?.('.tile-pic');
            if (over && !on) gsap.set(c, { x: e.clientX, y: e.clientY });
            if (over !== on) {
              on = over;
              c.classList.toggle('is-on', on);
            }
            if (over) {
              x(e.clientX);
              y(e.clientY);
            }
          };
          addEventListener('pointermove', follow, { passive: true });
          off.push(() => {
            removeEventListener('pointermove', follow);
            c.classList.remove('is-on');
          });
        }
        return () => {
          clearTimeout(timer);
          off.forEach((f) => f());
        };
      });
      stop = () => mm.revert();
    });
    return () => {
      gone = true;
      stop();
    };
  }, [path]);

  return (
    <div ref={cursor} className="cursor" aria-hidden="true">
      <span>View project</span>
    </div>
  );
}
