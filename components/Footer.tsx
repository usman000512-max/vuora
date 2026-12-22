import { NAV, SITE } from '@/lib/site';
import { SERVICES } from '@/lib/services';
import { PageLink } from './PageLink';
import { Pic } from './Pic';
import { Wordmark } from './Logo';

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <div className="foot-brand">
          <Pic name="mark" alt="" sizes="128px" />
          <div>
            <p className="foot-name">{SITE.name}</p>
            <p>{SITE.tagline}</p>
            <p className="quiet">Digital design, development, branding, and growth solutions.</p>
          </div>
        </div>
        <nav aria-label="Footer">
          <h2>Pages</h2>
          {NAV.map((n) => <PageLink key={n.href} href={n.href}>{n.label}</PageLink>)}
        </nav>
        <nav aria-label="Services">
          <h2>Services</h2>
          {SERVICES.map((s) => <PageLink key={s.slug} href={`/services/${s.slug}/`}>{s.name}</PageLink>)}
        </nav>
        <div>
          <h2>Contact</h2>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={`tel:${SITE.phoneLink}`}>{SITE.phoneDisplay}</a>
          {SITE.social.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener">{s.label}<span className="sr"> (opens in a new tab)</span></a>)}
        </div>
      </div>
      <div className="foot-legal">
        <span>© VUORA Digital. All rights reserved.</span>
        <span>
          <PageLink href="/privacy-policy/">Privacy Policy</PageLink>
          <PageLink href="/terms-and-conditions/">Terms &amp; Conditions</PageLink>
        </span>
      </div>
      <Wordmark className="foot-word" />
    </footer>
  );
}
