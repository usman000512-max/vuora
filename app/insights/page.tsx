import { meta } from '@/lib/seo';
import { ARTICLES, readingMinutes } from '@/lib/insights';
import { Closing, Crumbs } from '@/components/Bits';
import { PageLink } from '@/components/PageLink';

export const metadata = meta({ title: 'Insights on Websites, Design and Search', description: 'Practical articles for people who own a website: planning a project, page speed, redesigns, search traffic and forms that get finished.', path: '/insights/', image: 'insights' });

export default function Insights() {
  return (
    <>
      <section className="top">
        <Crumbs items={[{ name: 'Insights', path: '/insights/' }]} />
        <h1>Useful before you hire anyone.</h1>
        <p className="lead">Short, practical articles about planning, building and running a website. No jargon where a normal word will do.</p>
      </section>
      <section className="posts">
        {ARTICLES.map((a) => (
          <PageLink key={a.slug} href={`/insights/${a.slug}/`} className="post">
            <span className="post-topic">{a.topic}, {readingMinutes(a)} min read</span>
            <h2>{a.title}</h2>
            <p>{a.summary}</p>
          </PageLink>
        ))}
      </section>
      <Closing />
    </>
  );
}
