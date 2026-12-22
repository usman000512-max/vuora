import { meta } from '@/lib/seo';
import { PROJECTS } from '@/lib/projects';
import { Closing, Crumbs } from '@/components/Bits';
import { ScrollTile } from '@/components/ScrollTile';

export const metadata = meta({ title: 'Our Work: Website and Store Design Projects', description: 'Websites and online stores designed by VUORA for travel, retail, health, education and finance clients. See the thinking behind each one.', path: '/work/', image: 'work' });

export default function Work() {
  return (
    <>
      <section className="top top-work">
        <Crumbs items={[{ name: 'Work', path: '/work/' }]} />
        <h1>Work</h1>
        <p className="lead">Nine projects for very different businesses. Open any of them to see what the page had to do and the decisions behind it.</p>
      </section>
      <section className="wall">
        {PROJECTS.map((p, i) => <ScrollTile key={p.slug} p={p} priority={i === 0} className={`w${i}`} sizes={`(max-width: 699px) 60vw, ${[38, 54, 62, 30, 46, 46, 78, 54, 38][i]}vw`} />)}
      </section>
      <Closing title="Yours could be next." text="Tell us what you are working on. A few sentences are enough to start." />
    </>
  );
}
