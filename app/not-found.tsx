import type { Metadata } from 'next';
import { Button } from '@/components/PageLink';
import { Pic } from '@/components/Pic';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="lost">
      <Pic name="ribbon-discover" alt="" sizes="100vw" priority />
      <h1>This page has come loose.</h1>
      <p className="lead">The address may be mistyped, or the page may have moved.</p>
      <div className="btns"><Button href="/" same>Go to the home page</Button><Button href="/work/" tone="line" same>Explore Our Work</Button></div>
    </section>
  );
}
