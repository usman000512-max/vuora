import type { CSSProperties } from 'react';
import images from '@/lib/images.json';
import type { Project } from '@/lib/projects';
import { PageLink } from './PageLink';
import { Pic } from './Pic';

/** Seconds of travel for each screen-width of page length. Raise it to scroll more slowly. */
const PACE = 2.8;

export function ScrollTile({ p, sizes, priority, className = '' }: { p: Project; sizes: string; priority?: boolean; className?: string }) {
  const name = `${p.slug}-full`;
  const { w, h } = (images as Record<string, { w: number; h: number }>)[name];
  const style = { '--travel': `${((h / w - 0.6) * PACE).toFixed(1)}s` } as CSSProperties;
  return (
    <PageLink href={`/work/${p.slug}/`} className={`tile scroller p-${p.slug} ${className}`} style={style}>
      <span className="tile-pic"><Pic name={name} alt={p.coverAlt} sizes={sizes} priority={priority} /></span>
      <span className="tile-cap"><strong>{p.name}</strong><span>{p.kind}</span></span>
    </PageLink>
  );
}
