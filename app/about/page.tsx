import { meta } from '@/lib/seo';
import { Closing, Crumbs } from '@/components/Bits';
import { Pic } from '@/components/Pic';

export const metadata = meta({ title: 'About VUORA: Design and Technology Together', description: 'VUORA is a digital design and technology agency. How we work, what we believe about good websites and what you can expect from a project with us.', path: '/about/', image: 'about' });

const BELIEFS = [
  ['Design is deciding', 'Anyone can add things to a page. The work is choosing what matters most and having the nerve to leave the rest out.'],
  ['Fast is part of the look', 'Nobody admires a page that is still loading. Speed is a design decision, so we make it at the start.'],
  ['Plain words win', 'If a sentence would sound strange across a table, it does not belong on your website.'],
  ['Real content, early', 'We design with your actual words, products and photographs. Layouts built on placeholder text fall apart when the truth arrives.'],
];
const EXPECT = [
  ['Before we start', 'A written proposal with scope, milestones and price. If we are not the right people for the job, we tell you.'],
  ['While we work', 'One point of contact, a link to the work in progress and a short update at every milestone. Problems are reported when we find them.'],
  ['After launch', 'The files, code and accounts are yours. We stay around for fixes, questions and whatever you want to improve next.'],
];

export default function About() {
  return (
    <>
      <section className="top top-about">
        <Crumbs items={[{ name: 'About', path: '/about/' }]} />
        <h1>We design it. <br />We build it. <br />We stay with it.</h1>
        <p className="lead">VUORA is a digital design and technology agency. We work on websites, products, brand identities and campaigns, and keep design and development in the same conversation from the first day.</p>
      </section>
      <section className="fold">
        <Pic name="ribbon-develop" alt="The VUORA ribbon folded into the letters V and U" sizes="(max-width: 699px) 100vw, 55vw" priority />
        <div>
          <h2>Why a ribbon?</h2>
          <p>Our mark is a single strip, folded into a V and a U. At the end it breaks into pixels.</p>
          <p>It is a fair picture of the job. An idea arrives loose. It gets measured, folded and given a shape. Then it becomes something digital that can keep growing after we have let go of it.</p>
        </div>
      </section>
      <section className="beliefs">
        <h2>What we believe</h2>
        <ul>{BELIEFS.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ul>
      </section>
      <section className="steps">
        <h2>What you can expect</h2>
        <ol>{EXPECT.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol>
      </section>
      <Closing />
    </>
  );
}
