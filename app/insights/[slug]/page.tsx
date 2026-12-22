import { notFound } from 'next/navigation';
import { articleLd, meta } from '@/lib/seo';
import { ARTICLES, articleBySlug, readingMinutes } from '@/lib/insights';
import { serviceBySlug } from '@/lib/services';
import { Closing, Crumbs, JsonLd } from '@/components/Bits';
import { PageLink } from '@/components/PageLink';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P) {
  const a = articleBySlug((await params).slug);
  return a ? { ...meta({ title: a.title, description: a.metaDescription, path: `/insights/${a.slug}/`, image: a.slug, article: a.date }), title: { absolute: a.title } } : {};
}
const day = (d: string) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d));

export default async function ArticlePage({ params }: P) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();
  const more = ARTICLES.filter((x) => x !== a).slice(0, 3), s = serviceBySlug(a.service)!;
  return (
    <>
      <article>
        <JsonLd data={articleLd(a)} />
        <header className="top top-article">
          <Crumbs items={[{ name: 'Insights', path: '/insights/' }, { name: a.title, path: `/insights/${a.slug}/` }]} />
          <h1>{a.title}</h1>
          <p className="byline">VUORA, <time dateTime={a.date}>{day(a.date)}</time>, {readingMinutes(a)} min read</p>
        </header>
        <div className="prose">
          {a.body.map((b, i) =>
            'h' in b ? <h2 key={i}>{b.h}</h2>
            : 'p' in b ? <p key={i}>{b.p}</p>
            : 'list' in b ? <ul key={i}>{b.list.map((x) => <li key={x}>{x}</li>)}</ul>
            : <div key={i} className="scroll" role="region" aria-label="Table" tabIndex={0}><table><thead><tr>{b.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{b.table.rows.map((r) => <tr key={r[0]}>{r.map((c, j) => (j ? <td key={j}>{c}</td> : <th key={j} scope="row">{c}</th>))}</tr>)}</tbody></table></div>
          )}
          <p className="prose-end">Want a hand with this? See <PageLink href={`/services/${s.slug}/`}>{s.name}</PageLink>.</p>
        </div>
      </article>
      <section className="posts posts-more">
        <h2 className="posts-title">Read next</h2>
        {more.map((m) => <PageLink key={m.slug} href={`/insights/${m.slug}/`} className="post"><span className="post-topic">{m.topic}, {readingMinutes(m)} min read</span><h3>{m.title}</h3></PageLink>)}
      </section>
      <Closing />
    </>
  );
}
