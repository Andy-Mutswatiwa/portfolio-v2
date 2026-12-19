import Build from '../components/Build.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { interests, person, skills } from '../data.js';

export default function Story() {
  return (
    <section id="story" className="py-20 md:py-28">
      <div className="wrap flex flex-col gap-10">
        <SectionHead eyebrow="What I do" lead="More than code." accent="Built to be used." />

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr_0.8fr]">
          <div>
            <Build>
              <h3 className="font-display text-xl uppercase tracking-wide">Skills</h3>
            </Build>
            <dl className="mt-3 flex flex-col gap-3">
              {skills.map((s) => (
                <Build key={s.group}>
                  <div>
                    <dt className="text-sm font-semibold text-red">{s.group}</dt>
                    <dd className="text-sm text-bone/80">{s.items}</dd>
                  </div>
                </Build>
              ))}
            </dl>
          </div>

          <div>
            <Build>
              <h3 className="font-display text-xl uppercase tracking-wide">Beyond the screen</h3>
            </Build>
            <ol className="mt-3 flex flex-col gap-3">
              {interests.map((s, i) => (
                <Build as="li" key={s}>
                  <div className="grid grid-cols-[32px_1fr] items-baseline gap-2 border-b border-line pb-2">
                    <span className="font-display text-lg text-red">{i + 1}</span>
                    <p className="font-semibold">{s}</p>
                  </div>
                </Build>
              ))}
            </ol>
          </div>

          <Build>
            <figure className="flex h-full flex-col justify-between gap-6 rounded-sm bg-red p-6 text-white">
              <blockquote className="font-display text-3xl uppercase leading-tight">It is not easy to do things alone.</blockquote>
              <figcaption className="font-script text-3xl">{person.first} {person.last}</figcaption>
            </figure>
          </Build>
        </div>
      </div>
    </section>
  );
}