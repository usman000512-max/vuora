import { abs, meta } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { SERVICES } from '@/lib/services';
import { ContactForm } from '@/components/ContactForm';
import { Crumbs, Faqs, JsonLd } from '@/components/Bits';

export const metadata = meta({ title: 'Contact Us About Your Project', description: `Tell VUORA about your website, product, brand or campaign. Email ${SITE.email}, call ${SITE.phoneDisplay} or send the short form.`, path: '/contact/', image: 'contact' });

const NEXT = [
  { q: 'What happens after I send the form?', a: 'We read it, look at your current website if you have one, and reply by email. Usually that means a few questions and a suggestion for a short call.' },
  { q: 'What should I include?', a: 'What your business does, what you would like to change and any date you are working towards. Links are helpful. A formal brief is not necessary.' },
  { q: 'Is the first conversation free?', a: 'Yes. It is a chance for both sides to find out whether the project is a good match.' },
  { q: 'Can you sign a confidentiality agreement?', a: 'Yes. Send it before you share anything sensitive and we will look at it first.' },
];

export default function Contact() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact VUORA', url: abs('/contact/') }} />
      <section className="contact">
        <div className="contact-text">
          <Crumbs items={[{ name: 'Contact', path: '/contact/' }]} />
          <h1>Tell us what you are trying to do.</h1>
          <p className="lead">A few sentences are enough. Write or call, whichever you prefer.</p>
          <p className="contact-direct">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phoneLink}`}>{SITE.phoneDisplay}</a>
          </p>
        </div>
        <ContactForm services={SERVICES.map((s) => s.name)} />
      </section>
      <Faqs items={NEXT} title="What happens next" />
    </>
  );
}
