import { meta } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { Crumbs } from '@/components/Bits';

export const metadata = meta({ title: 'Terms & Conditions', description: 'The terms for using the VUORA Digital website, including ownership of content, project work, links and responsibility.', path: '/terms-and-conditions/' });

export default function Terms() {
  return (
    <article>
      <header className="top top-article"><Crumbs items={[{ name: 'Terms & Conditions', path: '/terms-and-conditions/' }]} /><h1>Terms &amp; Conditions</h1><p className="byline">Last updated <time dateTime="2026-12-22">22 December 2026</time></p></header>
      <div className="prose">
        <p>These terms apply when you use this website, which is run by VUORA Digital (&ldquo;VUORA&rdquo;, &ldquo;we&rdquo;). If you do not agree with them, please do not use the site.</p>
        <h2>Using the website</h2>
        <p>You may read, share and link to these pages for lawful purposes. Please do not try to damage the site, gain access to its systems or use it to send unwanted messages.</p>
        <h2>Project work</h2>
        <p>Nothing on this website is an offer or a contract. Every project is covered by its own written agreement, which sets out scope, price, timing, payment and ownership. If that agreement and these terms differ, the agreement applies.</p>
        <h2>Content and ownership</h2>
        <p>The VUORA name, logo, text, design and graphics belong to VUORA or are used with permission. Client names, logos and images shown in our work belong to their owners. Please ask before you reuse anything.</p>
        <h2>Articles and advice</h2>
        <p>Our articles are general information. They are not written for your particular situation, so please get suitable advice before relying on them.</p>
        <h2>Links to other websites</h2>
        <p>We are not responsible for the content or practices of websites we link to.</p>
        <h2>Our responsibility</h2>
        <p>We try to keep this website accurate and available, but we cannot promise that it will always be free of errors or interruptions. As far as the law allows, we are not responsible for loss that results from using it. Nothing in these terms limits responsibility that cannot be limited by law.</p>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India.</p>
        <h2>Questions</h2>
        <p>Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </div>
    </article>
  );
}
