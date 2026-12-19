import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Build from '../components/Build.jsx';
import Scene from '../components/Scene.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { categories, projects } from '../data.js';

export default function Work() {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="py-20 md:py-28">
      <div className="wrap flex flex-col gap-8">
        <SectionHead eyebrow="Selected projects" lead="Work that" accent="speaks." />

        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Build key={c}>
              <button
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={`rounded-sm border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  filter === c ? 'border-red bg-red text-white' : 'border-line text-ash hover:text-bone'
                }`}
              >
                {c}
              </button>
            </Build>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.article
                layout
                key={p.title}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                className="group"
              >
                <Build id={`card-${p.title}`}>
                  <div className="relative overflow-hidden rounded-sm border border-line">
                    <Scene name={p.scene} image={p.image} logo={p.logo} overlay className="aspect-video transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-x-0 bottom-[7%] p-4">
                      <p className="font-display text-3xl uppercase leading-none tracking-wide text-white drop-shadow">{p.title}</p>
                      <p className="mt-1 text-sm text-white/85">{p.tagline}</p>
                    </div>
                    <span className="absolute right-3 top-[9%] rounded-sm bg-black/60 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider">{p.category}</span>
                  </div>
                </Build>
                <Build id={`card-text-${p.title}`} className="mt-3">
                  <div className="flex items-start gap-3">
                    <span className="font-display text-2xl text-red">{String(i + 1).padStart(2, '0')}</span>
                    <div className="min-w-0">
                      <p className="text-sm text-ash">{p.team}{p.role ? ` / ${p.role}` : ''} / {p.outcome}</p>
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noreferrer" className="text-sm font-semibold text-bone underline decoration-red underline-offset-4 hover:text-red">
                          {p.linkLabel}
                        </a>
                      )}
                    </div>
                    {p.year && <span className="ml-auto text-sm text-ash">{p.year}</span>}
                  </div>
                </Build>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}