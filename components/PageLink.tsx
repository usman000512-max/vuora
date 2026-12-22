import Link from 'next/link';
import type { ReactNode, CSSProperties } from 'react';
import { SITE } from '@/lib/site';

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Force the same tab, for links such as the logo and breadcrumbs. */
  same?: boolean;
  current?: boolean;
};

/** Every link between pages goes through here, so tab behaviour is set in one place. */
export function PageLink({ href, children, className, style, same, current }: Props) {
  if (process.env.NEXT_PUBLIC_PREVIEW) return <a href={href} className={className} style={style} aria-current={current ? 'page' : undefined}>{children}</a>;
  const props = { className, style, 'aria-current': current ? ('page' as const) : undefined };
  if (SITE.openPagesInNewTab && !same && !href.startsWith('#')) {
    return (
      <a href={href} target="_blank" rel="noopener" {...props}>
        {children}
        <span className="sr"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}

export function Button({ href, children, tone = 'violet', same }: { href: string; children: ReactNode; tone?: 'violet' | 'line' | 'cyan' | 'ink'; same?: boolean }) {
  return (
    <PageLink href={href} className={`btn btn-${tone}`} same={same}>
      <span>{children}</span>
    </PageLink>
  );
}
