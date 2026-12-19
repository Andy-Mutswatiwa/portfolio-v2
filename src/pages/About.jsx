import Build from '../components/Build.jsx';
import PageHero from '../components/PageHero.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { about, education, facts, openTo, person } from '../data.js';
import { href } from '../router.js';
import Journey from '../sections/Journey.jsx';
import Story from '../sections/Story.jsx';

export default function About() {
  return (
    <>
      <PageHero
        photo
        word="About"
        script="A little about me"
        title="About me"
        role="Cloud / Infrastructure / Security"
        intro="Final-year Computer Science student and Cloud Engineer Intern, based in Harare."
        actions={[
          { label: 'My CV', href: person.cv, primary: true, external: true },
          { label: 'Achievements', href: href('/achievements') },
        ]}
      />

      <section className="bg-panel py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-5">
            <SectionHead eyebrow="Autobiography" lead="Detail first." accent="Always learning." />
            {about.map((p) => (
              <Build key={p.slice(0, 20)}>
                <p className="max-w-2xl text-lg text-bone/85">{p}</p>
              </Build>
            ))}
          </div>
          <dl className="flex flex-col self-end">
            {facts.map((f) => (
              <Build key={f.label}>
                <div className="border-b border-line py-4">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="mt-1 font-display text-2xl uppercase tracking-wide">{f.value}</dd>
                </div>
              </Build>
            ))}
          </dl>
        </div>
      </section>

      <Journey />

      <section className="bg-panel py-20 md:py-28">
        <div className="wrap flex flex-col gap-10">
          <SectionHead eyebrow="Education" lead="Where I" accent="learn." />
          <div className="grid gap-5 md:grid-cols-[1.6fr_1fr]">
            {education.map((e) => (
              <Build key={e.school}>
                <div className="h-full rounded-sm border border-line bg-ink p-6">
                  {e.logo && (
                    <img
                      src={e.logo}
                      alt={`${e.school} logo`}
                      width="600"
                      height="574"
                      loading="lazy"
                      className="mb-4 h-24 w-auto rounded-sm bg-white p-1.5 md:h-28"
                    />
                  )}
                  <p className="text-sm font-semibold text-red">{e.years}</p>
                  <h3 className="mt-1 font-display text-3xl uppercase tracking-wide">{e.school}</h3>
                  <p className="font-semibold">{e.degree}</p>
                  {e.detail && <p className="mt-3 text-bone/80">{e.detail}</p>}
                  {e.activities && <p className="mt-3 text-sm text-ash">Activities: {e.activities}</p>}
                </div>
              </Build>
            ))}
          </div>
        </div>
      </section>

      <Story />

      <section className="py-16">
        <div className="wrap">
          <Build>
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-sm bg-red p-6 text-white md:p-8">
              <div>
                <p className="font-display text-3xl uppercase">Open to work</p>
                <p className="mt-2 text-white/90">{openTo.join(' / ')} roles</p>
              </div>
              <a href={href('/contact')} className="rounded-sm bg-ink px-5 py-2.5 font-semibold text-bone transition hover:bg-black">Get in touch</a>
            </div>
          </Build>
        </div>
      </section>
    </>
  );
}