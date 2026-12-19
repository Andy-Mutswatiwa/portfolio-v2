import Build from '../components/Build.jsx';
import PageHero from '../components/PageHero.jsx';
import Scene from '../components/Scene.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { person, projects } from '../data.js';

const teamProjects = projects.filter((p) => p.team !== 'Solo');
import { href } from '../router.js';

export default function Collaborations() {
  return (
    <>
      <PageHero
        word="Collabs"
        script="It is not easy to do things alone"
        title="Collaborations"
        intro="Collaboration is needed along the way. These are the teams I have built with, from nine people down to two."
        actions={[
          { label: 'My CV', href: person.cv, primary: true, external: true },
          { label: 'Contact me', href: href('/contact') },
        ]}
      />

      <section className="py-20 md:py-28">
        <div className="wrap flex flex-col gap-14">
          <SectionHead eyebrow="Built with others" lead="Better" accent="together." />
          {teamProjects.map((p, i) => (
            <article key={p.title} className="grid items-center gap-8 md:grid-cols-2">
              <Build className={i % 2 ? 'md:order-2' : ''}>
                <div className="overflow-hidden rounded-sm border border-line">
                  <Scene name={p.scene} image={p.image} logo={p.logo} className="aspect-video" />
                </div>
              </Build>
              <div className="flex flex-col items-start gap-3">
                <Build>
                  <p className="font-display text-5xl text-red">{String(i + 1).padStart(2, '0')}</p>
                </Build>
                <Build>
                  <h3 className="font-display text-[clamp(36px,5vw,64px)] uppercase leading-none tracking-wide">{p.title}</h3>
                </Build>
                <Build>
                  <p className="font-semibold uppercase tracking-[0.14em] text-red">{p.tagline}</p>
                </Build>
                <Build>
                  <p className="max-w-lg text-bone/85">{p.text}</p>
                </Build>
                {p.stack && (
                  <Build>
                    <p className="max-w-lg text-sm text-ash">Built with: {p.stack}</p>
                  </Build>
                )}
                <div className="flex flex-wrap gap-2">
                  <Build>
                    <span className="inline-block rounded-sm border border-line px-3 py-1 text-sm">{p.team}</span>
                  </Build>
                  {p.role && (
                    <Build>
                      <span className="inline-block rounded-sm border border-line px-3 py-1 text-sm">My role: {p.role}</span>
                    </Build>
                  )}
                  <Build>
                    <span className="inline-block rounded-sm border border-red/60 px-3 py-1 text-sm text-red">{p.outcome}</span>
                  </Build>
                </div>
                {p.link && (
                  <Build>
                    <a href={p.link} target="_blank" rel="noreferrer" className="inline-block rounded-sm bg-red px-5 py-2.5 font-semibold text-white transition hover:brightness-110">
                      {p.linkLabel}
                    </a>
                  </Build>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-panel py-20 md:py-28">
        <div className="wrap grid gap-5 md:grid-cols-2">
          <Build>
            <a href={person.cv} target="_blank" rel="noreferrer" className="block h-full rounded-sm border border-line bg-ink p-8 transition-colors hover:border-red">
              <p className="font-display text-5xl uppercase leading-none">My <span className="text-red">CV.</span></p>
              <p className="mt-4 text-bone/80">Work experience and more can be found here &rarr;</p>
            </a>
          </Build>
          <Build>
            <a href={href('/contact')} className="block h-full rounded-sm bg-red p-8 text-white transition hover:brightness-110">
              <p className="font-display text-5xl uppercase leading-none">Contact me.</p>
              <p className="mt-4 text-white/90">Let us collaborate and build a brighter future together &rarr;</p>
            </a>
          </Build>
        </div>
      </section>
    </>
  );
}