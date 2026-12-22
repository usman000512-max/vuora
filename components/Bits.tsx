import { PageLink, Button } from './PageLink';
import { crumbsLd } from '@/lib/seo';
import { PROJECTS, type Project } from '@/lib/projects';
import { Pic } from './Pic';

export const JsonLd = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;

export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <JsonLd data={crumbsLd(all)} />
      <ol>
        {all.map((c, i) => (
          <li key={c.path}>{i < all.length - 1 ? <PageLink href={c.path} same>{c.name}</PageLink> : <span aria-current="page">{c.name}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function Faqs({ items, title = 'Questions people ask' }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="faqs">
      <h2>{title}</h2>
      <div>
        {items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Closing({ title = 'Ready to build something impactful?', text = 'Let\u2019s turn your next big idea into a digital experience that moves your business forward.' }: { title?: string; text?: string }) {
  return (
    <section className="closing">
      <h2>{title}</h2>
      <div>
        <p>{text}</p>
        <Button href="/contact/" tone="cyan">Let&rsquo;s Talk About Your Project</Button>
      </div>
      <Pic name="ribbon-launch" alt="" sizes="(max-width: 699px) 100vw, 50vw" className="closing-ribbon" />
    </section>
  );
}

export function WorkRow({ p }: { p: Project }) {
  return (
    <PageLink href={`/work/${p.slug}/`} className="work-row">
      <Pic name={p.cover} alt="" sizes="200px" />
      <span className="work-row-name">{p.name}</span>
      <span className="work-row-kind">{p.kind}</span>
    </PageLink>
  );
}

export function Tile({ slug, tall, phone, sizes, priority, className = '' }: { slug: string; priority?: boolean; tall?: boolean; phone?: string; sizes: string; className?: string }) {
  const p = PROJECTS.find((x) => x.slug === slug)!;
  return (
    <PageLink href={`/work/${p.slug}/`} className={`tile p-${slug} ${className}`}>
      <span className="tile-pic"><Pic name={tall && p.tall ? p.tall : p.cover} alt={p.coverAlt} sizes={sizes} priority={priority} className={phone ? 'for-wide' : undefined} />{phone && <Pic name={phone} alt={p.coverAlt} sizes="72vw" className="for-phone" />}</span>
      <span className="tile-cap"><strong>{p.name}</strong><span>{p.kind}</span></span>
    </PageLink>
  );
}
