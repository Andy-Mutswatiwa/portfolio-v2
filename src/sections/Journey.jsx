import Build from '../components/Build.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { interests, roles } from '../data.js';

export default function Journey() {
  return (
    <section id="journey" className="py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <SectionHead eyebrow="The journey" lead="Keep moving." accent="Keep learning." />
          <ol className="mt-8 border-l border-red/60">
            {roles.map((j) => (
              <Build as="li" key={j.title} className="pb-7 pl-6">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-red" />
                <div>
                  <p className="text-sm font-semibold text-red">{j.tag}</p>
                  <h3 className="font-display text-xl uppercase tracking-wide">{j.title}</h3>
                  <p className="text-sm text-ash">{j.place}</p>
                  <p className="mt-1 text-bone/80">{j.text}</p>
                </div>
              </Build>
            ))}
          </ol>
        </div>

        <div className="self-center">
          <Build>
            <h3 className="font-display text-4xl uppercase leading-tight">When I am<br /><span className="text-red">not coding.</span></h3>
          </Build>
          <ul className="mt-5 flex flex-col gap-2">
            {interests.map((w) => (
              <Build as="li" key={w}>
                <span className="block border-b border-line pb-2 text-bone/80">{w}</span>
              </Build>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}