import type { Metadata } from 'next';
import { meta, siteLd } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { SERVICES } from '@/lib/services';
import { PROJECTS } from '@/lib/projects';
import { Button, PageLink } from '@/components/PageLink';
import { Pic } from '@/components/Pic';
import { HeroRibbon } from '@/components/HeroRibbon';
import { ProcessRibbon } from '@/components/ProcessRibbon';
import { ContactForm } from '@/components/ContactForm';
import { JsonLd, Tile, WorkRow } from '@/components/Bits';

export const metadata: Metadata = { ...meta({ title: 'VUORA Digital | Design & Technology Agency', description: SITE.description, path: '/' }), title: { absolute: 'VUORA Digital | Design & Technology Agency' } };

const WHY = ['Design-led thinking', 'Development built for performance', 'Clear communication', 'Transparent project milestones', 'Solutions tailored to your business', 'Support beyond launch'];

const STAGES = [
  ['discover', 'Discover', 'Understand your goals, audience, and challenges.'],
  ['strategize', 'Strategize', 'Define the scope, roadmap, and direction.'],
  ['design', 'Design', 'Create the visual and user experience.'],
  ['develop', 'Develop', 'Build, integrate, and test your solution.'],
  ['launch', 'Launch', 'Deploy and prepare your digital product for users.'],
  ['grow', 'Grow', 'Improve performance and support future growth.'],
];

const FEATURED = ['bonnie-bio', 'al-jameel', 'pat-heard-fit', 'ironhack'];

export default function Home() {
  return (
    <>
      <JsonLd data={siteLd} />
      <section className="hero">
        <div className="hero-stage">
          <h1>
            <span className="h-build">Build <br className="phone" />Digital.</span>{' '}
            <span className="h-create">Create <br className="phone" />Impact.</span>
          </h1>
          <HeroRibbon><Pic name="ribbon-hero" alt="" sizes="(max-width: 699px) 170vw, 77vw" priority /></HeroRibbon>
        </div>
        <div className="hero-lead">
          <p className="eyebrow">DIGITAL DESIGN &amp; TECHNOLOGY AGENCY</p>
          <p className="lead">We design, develop, and grow digital experiences that help ambitious businesses move forward.</p>
        </div>
        <div className="hero-act">
          <div className="btns">
            <Button href="/contact/">Start Your Project</Button>
            <Button href="/work/" tone="line">Explore Our Work</Button>
          </div>
          <p>From high-performing websites and intuitive product experiences to powerful brand identities and digital marketing, VUORA turns your ideas into meaningful results.</p>
        </div>
      </section>

      <section className="serv" id="services">
        <h2>Everything your business needs to grow digitally.</h2>
        <ul>
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <PageLink href={`/services/${s.slug}/`} className="serv-row">
                <h3>{s.name}</h3>
                <Pic name={s.image} alt="" sizes="230px" className="serv-pic" />
                <p>{s.line}</p>
              </PageLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="work" id="work">
        <h2>Work</h2>
        <div className="work-grid">
          <div className="swipe">
            <Tile slug="al-jameel" phone="al-jameel-mobile" className="t-al" sizes="(max-width: 699px) 80vw, 61vw" />
            <Tile slug="bonnie-bio" tall className="t-bo" sizes="(max-width: 699px) 60vw, 29vw" />
          </div>
          <Tile slug="ironhack" className="t-ir" sizes="(max-width: 699px) 100vw, 61vw" />
          <Tile slug="pat-heard-fit" tall className="t-ph" sizes="(max-width: 699px) 100vw, 29vw" />
        </div>
        <div className="work-list">
          {PROJECTS.filter((p) => !FEATURED.includes(p.slug)).map((p) => <WorkRow key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="why" id="why">
        <h2>More than a digital service provider. <br />Your creative technology partner.</h2>
        <ul>{WHY.map((w) => <li key={w}><span>{w}</span></li>)}</ul>
      </section>

      <section className="proc" id="process">
        <h2>Our process</h2>
        <ol>
          {STAGES.map(([key, name, text], i) => (
            <li key={key} className={`stage s-${key}`}>
              <div>
                <h3><span aria-hidden="true">{i + 1}</span>{name}</h3>
                <p>{text}</p>
              </div>
              <Pic name={`ribbon-${key}`} alt="" sizes="(max-width: 699px) 100vw, 55vw" className="stage-still" />
            </li>
          ))}
        </ol>
        <ProcessRibbon />
      </section>

      <section className="cta" id="start">
        <div>
          <h2>Ready to build something impactful?</h2>
          <p className="cta-text">Let&rsquo;s turn your next big idea into a digital experience that moves your business forward.</p>
          <p className="cta-direct"><a href={`mailto:${SITE.email}`}>{SITE.email}</a><a href={`tel:${SITE.phoneLink}`}>{SITE.phoneDisplay}</a></p>
        </div>
        <ContactForm services={SERVICES.map((s) => s.name)} />
      </section>
    </>
  );
}
