'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { NAV } from '@/lib/site';
import { PageLink, Button } from './PageLink';

export function Header({ logo }: { logo: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const isCurrent = (href: string) => (href === '/' ? path === '/' : path?.startsWith(href.replace(/\/$/, '')) ?? false);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add('locked');
    menu.current?.querySelector<HTMLElement>('a')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
      if (e.key === 'Tab' && menu.current && button.current) {
        const stops = [button.current, ...menu.current.querySelectorAll<HTMLElement>('a')];
        const first = stops[0], last = stops[stops.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    const wide = window.matchMedia('(min-width: 1000px)');
    const close = () => wide.matches && setOpen(false);
    document.addEventListener('keydown', key);
    wide.addEventListener('change', close);
    return () => {
      document.documentElement.classList.remove('locked');
      document.removeEventListener('keydown', key);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header className={`head${open ? ' is-open' : ''}`}>
      <PageLink href="/" same className="logo">
        {logo}
        <span className="sr">VUORA home</span>
      </PageLink>
      <nav className="head-nav" aria-label="Main">
        {NAV.map((n) => (
          <PageLink key={n.href} href={n.href} current={isCurrent(n.href)}>
            {n.label}
          </PageLink>
        ))}
      </nav>
      <button ref={button} type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        <span className="sr">{open ? 'Close menu' : 'Open menu'}</span>
        <i aria-hidden="true" />
        <i aria-hidden="true" />
      </button>
      <div id="menu" ref={menu} className="menu" hidden={!open}>
        <nav aria-label="Mobile">
          {NAV.map((n) => (
            <PageLink key={n.href} href={n.href} current={isCurrent(n.href)}>
              {n.label}
            </PageLink>
          ))}
        </nav>
        <Button href="/contact/" tone="cyan">Start Your Project</Button>
      </div>
    </header>
  );
}
