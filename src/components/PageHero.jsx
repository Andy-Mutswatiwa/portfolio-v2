import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { person } from '../data.js';
import Build from './Build.jsx';

// Big red word behind, optional photo in front, intro text bottom left: the reel's hero, reused per page.
export default function PageHero({ word, script, title, role, intro, actions = [], stats = [], photo = false, tall = false }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const wordY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const figureY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const size = `clamp(56px, ${Math.min(23, 200 / word.length).toFixed(1)}vw, 340px)`;

  return (
    <section ref={ref} className={`relative flex items-end overflow-hidden pt-14 ${tall ? 'min-h-[100svh]' : 'min-h-[82svh]'}`}>
      <div className="hero-glow absolute inset-0 bg-[radial-gradient(70%_60%_at_60%_30%,rgba(229,40,58,0.28),transparent_70%)]" />

      <motion.h2
        aria-hidden="true"
        style={{ y: wordY }}
        className="absolute inset-x-0 top-[11vh] select-none text-center font-display uppercase leading-none text-red"
      >
        <Build as="span" className="inline-block">
          <span className="block" style={{ fontSize: size }}>{word}</span>
        </Build>
      </motion.h2>

      {photo && (
        // Centering lives on this wrapper: motion transforms would override it on the inner element.
        <div className="absolute bottom-0 left-1/2 w-[min(86vw,520px)] -translate-x-1/2 md:left-[62%]">
          <motion.div style={{ y: figureY }}>
            <Build>
              {/* Transparent cutout: only the bottom edge fades into the page. */}
              <img
                src={person.photo}
                alt={`${person.first} ${person.last}`}
                width="1379"
                height="1400"
                className="block h-auto max-h-[78svh] w-full object-contain object-bottom"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
                  filter: 'drop-shadow(0 0 40px rgba(229,40,58,0.25))',
                }}
              />
            </Build>
          </motion.div>
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent" />

      <div className="wrap relative z-10 flex flex-wrap items-end justify-between gap-8 pb-10">
        <div className="flex max-w-md flex-col items-start">
          {script && (
            <Build>
              <p className="font-script text-4xl text-bone">{script}</p>
            </Build>
          )}
          <Build>
            <h1 className="font-display text-[clamp(44px,7vw,84px)] uppercase leading-none tracking-wide">
              {title}<span className="text-red">.</span>
            </h1>
          </Build>
          {role && (
            <Build className="mt-2">
              <p className="font-semibold uppercase tracking-[0.14em] text-red">{role}</p>
            </Build>
          )}
          {intro && (
            <Build className="mt-3">
              <p className="text-bone/80">{intro}</p>
            </Build>
          )}
          {actions.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {actions.map((a) => (
                <Build key={a.label}>
                  <a
                    href={a.href}
                    {...(a.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className={`inline-block rounded-sm px-5 py-2.5 font-semibold transition ${
                      a.primary ? 'bg-red text-white hover:brightness-110' : 'border border-bone/30 hover:border-bone'
                    }`}
                  >
                    {a.label}
                  </a>
                </Build>
              ))}
            </div>
          )}
        </div>

        {stats.length > 0 && (
          <dl className="flex gap-7">
            {stats.map((s) => (
              <Build key={s.label}>
                <div>
                  <dd className="font-display text-4xl">{s.value}</dd>
                  <dt className="text-xs uppercase tracking-wider text-ash">{s.label}</dt>
                </div>
              </Build>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}