import images from '@/lib/images.json';

type Manifest = Record<string, { w: number; h: number; widths: number[] }>;

/** Responsive picture: AVIF first, WebP as backup, size reserved so nothing jumps. */
export function Pic({ name, alt, sizes = '100vw', priority, className }: { name: string; alt: string; sizes?: string; priority?: boolean; className?: string }) {
  const m = (images as Manifest)[name];
  if (!m) throw new Error(`No picture called "${name}" in images-src`);
  const set = (ext: string) => m.widths.map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(', ');
  const mid = m.widths[Math.min(2, m.widths.length - 1)];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img src={`/img/${name}-${mid}.webp`} srcSet={set('webp')} sizes={sizes} width={m.w} height={m.h} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />
    </picture>
  );
}
