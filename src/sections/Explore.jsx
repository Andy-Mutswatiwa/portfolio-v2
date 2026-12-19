import Build from '../components/Build.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { explore } from '../data.js';
import { href } from '../router.js';

export default function Explore() {
  return (
    <section className="py-20 md:py-28">
      <div className="wrap flex flex-col gap-10">
        <SectionHead eyebrow="Explore" lead="Get to know" accent="the whole story." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {explore.map((e, i) => (
            <Build key={e.path}>
              <a
                href={href(e.path)}
                className="group relative flex h-full min-h-[22rem] flex-col justify-between gap-8 overflow-hidden rounded-sm border border-line bg-panel p-6 transition-colors hover:border-red"
              >
                {e.image && (
                  <>
                    <img
                      src={e.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-500 group-hover:scale-105 group-hover:opacity-75"
                    />
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/10" />
                  </>
                )}
                <span className="relative font-display text-3xl text-red">{String(i + 1).padStart(2, '0')}</span>
                <span className="relative">
                  <span className="block font-display text-2xl uppercase tracking-wide">{e.title}</span>
                  <span className="mt-2 block text-sm text-bone/75">{e.text}</span>
                  <span className="mt-4 block text-sm font-semibold text-red transition-transform group-hover:translate-x-1">Open &rarr;</span>
                </span>
              </a>
            </Build>
          ))}
        </div>
      </div>
    </section>
  );
}