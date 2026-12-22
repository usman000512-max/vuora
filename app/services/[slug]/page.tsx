import { notFound } from 'next/navigation';
import { faqLd, meta, serviceLd } from '@/lib/seo';
import { SERVICES, serviceBySlug } from '@/lib/services';
import { Closing, Crumbs, Faqs, JsonLd, Tile } from '@/components/Bits';
import { Button, PageLink } from '@/components/PageLink';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P) {
  const s = serviceBySlug((await params).slug);
  return s ? meta({ title: s.title, description: s.metaDescription, path: `/services/${s.slug}/`, image: s.slug }) : {};
}

export default async function ServicePage({ params }: P) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const i = SERVICES.indexOf(s), next = SERVICES[(i + 1) % SERVICES.length];
  return (
    <>
      <JsonLd data={serviceLd(s.name, s.metaDescription, `/services/${s.slug}/`)} />
      <JsonLd data={faqLd(s.faqs)} />
      <section className="top top-violet top-service">
        <Crumbs items={[{ name: 'Services', path: '/services/' }, { name: s.name, path: `/services/${s.slug}/` }]} />
        <p className="top-kind">{s.name}</p>
        <h1>{s.headline}</h1>
        <div className="top-row"><p className="lead">{s.intro}</p><Button href="/contact/" tone="cyan">Start Your Project</Button></div>
      </section>
      <section className="incl">
        <h2>What you get</h2>
        <dl>{s.includes.map((x) => <div key={x.name}><dt>{x.name}</dt><dd>{x.text}</dd></div>)}</dl>
      </section>
      <section className="steps">
        <h2>How we go about it</h2>
        <ol>{s.approach.map((x) => <li key={x.name}><h3>{x.name}</h3><p>{x.text}</p></li>)}</ol>
      </section>
      <section className="fit">
        <div><h2>A good fit if</h2><ul>{s.fit.map((f) => <li key={f}>{f}</li>)}</ul></div>
        <div><h2>Probably not, if</h2><p>{s.notFit}</p></div>
      </section>
      <section className="related">
        <h2>Work to look at</h2>
        <div>{s.work.map((w) => <Tile key={w} slug={w} sizes="(max-width: 699px) 90vw, 31vw" />)}</div>
      </section>
      <Faqs items={s.faqs} />
      <PageLink href={`/services/${next.slug}/`} className="next"><span>Next service</span><strong>{next.name}</strong></PageLink>
      <Closing />
    </>
  );
}
