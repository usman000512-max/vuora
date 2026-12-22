import { notFound } from 'next/navigation';
import { meta, workLd } from '@/lib/seo';
import { PROJECTS, projectBySlug } from '@/lib/projects';
import { Closing, Crumbs, JsonLd } from '@/components/Bits';
import { PageLink } from '@/components/PageLink';
import { Pic } from '@/components/Pic';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P) {
  const p = projectBySlug((await params).slug);
  return p ? meta({ title: p.title, description: p.metaDescription, path: `/work/${p.slug}/`, image: p.slug }) : {};
}

export default async function ProjectPage({ params }: P) {
  const p = projectBySlug((await params).slug);
  if (!p) notFound();
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  return (
    <article className="case" style={{ '--c': p.colour, '--ci': p.ink } as React.CSSProperties}>
      <JsonLd data={workLd(p)} />
      <header className={`top top-case${p.ink === '#FFFFFF' ? ' is-dark' : ''}`}>
        <Crumbs items={[{ name: 'Work', path: '/work/' }, { name: p.name, path: `/work/${p.slug}/` }]} />
        <p className="top-kind">{p.name}: {p.kind}</p>
        <h1>{p.headline}</h1>
      </header>
      <div className="case-cover"><Pic name={p.cover} alt={p.coverAlt} sizes="(max-width: 1000px) 92vw, 1344px" priority /></div>
      <section className="case-text">
        <p className="lead">{p.intro}</p>
        <div><h2>What the page has to do</h2><p>{p.job}</p></div>
      </section>
      <section className="case-shots">
        {p.shots.map((s) => <figure key={s.image} className={s.image.includes('mobile') ? 'is-phone' : ''}><Pic name={s.image} alt={s.alt} sizes="(max-width: 699px) 92vw, 60vw" /><figcaption>{s.caption}</figcaption></figure>)}
      </section>
      <section className="case-why">
        <h2>Three decisions that shaped it</h2>
        <ol>{p.decisions.map((d) => <li key={d.name}><h3>{d.name}</h3><p>{d.text}</p></li>)}</ol>
      </section>
      <PageLink href={`/work/${next.slug}/`} className="next"><span>Next project</span><strong>{next.name}</strong></PageLink>
      <Closing />
    </article>
  );
}
