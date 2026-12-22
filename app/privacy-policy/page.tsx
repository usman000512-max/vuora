import { meta } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { Crumbs } from '@/components/Bits';

export const metadata = meta({ title: 'Privacy Policy', description: 'What information VUORA collects through this website, why we collect it, how long we keep it and how to ask us to delete it.', path: '/privacy-policy/' });

export default function Privacy() {
  return (
    <article>
      <header className="top top-article"><Crumbs items={[{ name: 'Privacy Policy', path: '/privacy-policy/' }]} /><h1>Privacy Policy</h1><p className="byline">Last updated <time dateTime="2026-12-22">22 December 2026</time></p></header>
      <div className="prose">
        <p>This policy explains what happens to your information when you use this website or contact VUORA Digital (&ldquo;VUORA&rdquo;, &ldquo;we&rdquo;).</p>
        <h2>What we collect</h2>
        <p>When you send the contact form, we receive the name, email address, phone number (if you give one), service and message you enter. When you email or call us, we receive what you choose to tell us.</p>
        <p>The company that hosts this website may keep technical logs, such as IP address, browser type and time of visit, to run the service and protect it from abuse.</p>
        <h2>What we do not do</h2>
        <ul><li>This website does not set advertising or analytics cookies.</li><li>We do not sell your information.</li><li>We do not add you to a mailing list because you sent an enquiry.</li></ul>
        <p>If we add analytics later, we will update this page first and ask for your consent where the law requires it.</p>
        <h2>Why we use your information</h2>
        <p>We use your details to answer your enquiry, prepare a proposal, carry out agreed work and keep the records the law requires.</p>
        <h2>Who else sees it</h2>
        <p>Your message passes through the companies that provide our website hosting, form handling and email. They may process it only to provide those services. We also share information where the law requires us to.</p>
        <h2>How long we keep it</h2>
        <p>If an enquiry does not lead to a project, we delete it when it is no longer needed. Project and billing records are kept for as long as the law requires.</p>
        <h2>Your choices</h2>
        <p>You can ask for a copy of the information we hold about you, ask us to correct or delete it, or withdraw your consent. You may have further rights under the law where you live. Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we will respond.</p>
        <h2>Changes</h2>
        <p>If this policy changes, the new version will appear here with a new date.</p>
      </div>
    </article>
  );
}
