import { meta } from '@/lib/seo';
import { SERVICES } from '@/lib/services';
import { PageLink } from '@/components/PageLink';
import { Closing, Crumbs, Faqs } from '@/components/Bits';

export const metadata = meta({ title: 'Services: Web, Design, Brand, SEO and Marketing', description: 'Website development, UI/UX design, brand identity, SEO and digital marketing from one team. See what each service includes and when you need it.', path: '/services/', image: 'services' });

const HELP = [
  ['We need to look credible', 'Start with brand identity, then the website.', 'brand-identity'],
  ['People visit but do not get in touch', 'Start with UI/UX design on your main pages.', 'ui-ux-design'],
  ['Our site is slow or hard to update', 'Start with website development.', 'website-development'],
  ['Nobody finds us on Google', 'Start with an SEO audit.', 'seo-services'],
  ['The offer is good, the reach is small', 'Start with a test campaign.', 'digital-marketing'],
];

const FAQS = [
  { q: 'Can we hire you for one service only?', a: 'Yes. Many projects need one thing done well. If we think another piece has to come first, we will explain why and leave the decision to you.' },
  { q: 'How do you price a project?', a: 'After a conversation, you get a written proposal with the scope, the milestones and the price for each part. Work starts when you have agreed to it.' },
  { q: 'How long does a project take?', a: 'It depends on the size and on how quickly content and feedback arrive. The proposal includes a timeline with dates for both sides.' },
  { q: 'What happens after launch?', a: 'We stay available for fixes and questions, and can agree ongoing support for updates, search work or campaigns.' },
];

export default function Services() {
  return (
    <>
      <section className="top top-violet">
        <Crumbs items={[{ name: 'Services', path: '/services/' }]} />
        <h1>Everything your business needs to grow digitally.</h1>
        <p className="lead">Five services from one team. Take one, or let them work together.</p>
      </section>
      <section className="serv serv-page">
        <ul>
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <PageLink href={`/services/${s.slug}/`} className="serv-row"><h2>{s.name}</h2><p>{s.line}</p></PageLink>
            </li>
          ))}
        </ul>
      </section>
      <section className="help">
        <h2>Not sure where to start?</h2>
        <ul>
          {HELP.map(([a, b, slug]) => (
            <li key={slug}><p>{a}</p><PageLink href={`/services/${slug}/`}>{b}</PageLink></li>
          ))}
        </ul>
      </section>
      <Faqs items={FAQS} />
      <Closing />
    </>
  );
}
