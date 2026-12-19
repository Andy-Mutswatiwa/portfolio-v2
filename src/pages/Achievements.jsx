import Build from '../components/Build.jsx';
import PageHero from '../components/PageHero.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { useState } from 'react';
import { achievementGroups, achievementLinks, certificates, designGroups, designs, tools } from '../data.js';
import { href } from '../router.js';
import Recognition from '../sections/Recognition.jsx';

function DesignCard({ d }) {
  return (
    <figure className="group mb-4 break-inside-avoid overflow-hidden rounded-sm border border-line bg-panel">
      <a href={d.src} target="_blank" rel="noreferrer" className="block overflow-hidden" aria-label={`Open ${d.title} full size`}>
        <img
          src={d.src}
          alt={`${d.title}, designed for ${d.client}`}
          width={d.w}
          height={d.h}
          loading="lazy"
          decoding="async"
          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </a>
      <figcaption className="flex items-baseline justify-between gap-3 p-3">
        <span className="font-semibold">{d.title}</span>
        <span className="text-right text-sm text-ash">{d.client}</span>
      </figcaption>
    </figure>
  );
}

export default function Achievements() {
  const [group, setGroup] = useState('All');
  const shown = group === 'All' ? designs : designs.filter((d) => d.group === group);

  return (
    <>
      <PageHero
        word="Achievements"
        script="A few things I have managed to achieve"
        title="Achievements"
        intro="Academic honours, hackathon podiums, a tennis captaincy, leadership roles and the eight certificates I have earned so far."
        actions={[
          ...achievementLinks.map((l, i) => ({ label: l.label, href: l.href, external: true, primary: i === 0 })),
          { label: 'Collaborations', href: href('/collaborations') },
        ]}
      />

      <Recognition />

      <section className="py-20 md:py-28">
        <div className="wrap flex flex-col gap-10">
          <SectionHead eyebrow="The full list" lead="Step by step." accent="Win by win." />
          <div className="grid gap-5 md:grid-cols-2">
            {achievementGroups.map((g) => (
              <Build key={g.title}>
                <div className="h-full rounded-sm border border-line bg-panel p-6">
                  <h3 className="font-display text-2xl uppercase tracking-wide text-red">{g.title}</h3>
                  <ul className="mt-3 flex flex-col gap-2">
                    {g.items.map((it) => (
                      <li key={it} className="border-b border-line pb-2 text-bone/85">{it}</li>
                    ))}
                  </ul>
                </div>
              </Build>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-panel py-20 md:py-28">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <SectionHead eyebrow="Certificates" lead="Proof of" accent="the work." />
          <ol className="flex flex-col">
            {certificates.map((c, i) => (
              <Build as="li" key={c.name}>
                <div className="grid grid-cols-[40px_1fr_auto] items-baseline gap-3 border-b border-line py-4">
                  <span className="font-display text-2xl text-red">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-sm text-ash">{c.issuer}</p>
                  </div>
                  <span className="whitespace-nowrap text-sm text-ash">{c.date}</span>
                </div>
              </Build>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap flex flex-col gap-10">
          <SectionHead eyebrow="Graphic design" lead="Designed" accent="in Canva." />
          <Build>
            <p className="max-w-3xl text-lg text-bone/85">
              As social media manager for the Africa University Dance Club and the SRC Coffee Shop, I sharpened my graphic design in Canva and Adobe Photoshop. Here are posters, menus and campaign pieces I designed for clubs, campus, small businesses and student elections.
            </p>
          </Build>
          <div className="grid gap-5 md:grid-cols-3">
            {tools.map((t) => (
              <Build key={t.name}>
                <div className="flex h-full flex-col gap-4 rounded-sm border border-line bg-panel p-5">
                  <div className="grid h-20 place-items-center rounded-sm bg-white px-6">
                    <img src={t.logo} alt={`${t.name} logo`} loading="lazy" className="h-10 w-auto max-w-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl uppercase tracking-wide">{t.name}</h3>
                    <p className="mt-1 text-sm text-bone/80">{t.text}</p>
                  </div>
                </div>
              </Build>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {designGroups.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
                className={`rounded-sm border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  group === g ? 'border-red bg-red text-white' : 'border-line text-ash hover:text-bone'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Masonry columns keep every design whole, at its own aspect ratio. */}
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {shown.map((d) => (
              <DesignCard key={d.src} d={d} />
            ))}
          </div>

          <Build>
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-sm bg-red p-6 text-white md:p-8">
              <div className="max-w-2xl">
                <p className="font-display text-3xl uppercase">Thank you</p>
                <p className="mt-2 text-white/90">Thanks for taking the time to look through. I am still growing and evolving, so stay tuned for more of the work I plan to release.</p>
              </div>
              <a href={href('/contact')} className="rounded-sm bg-ink px-5 py-2.5 font-semibold text-bone transition hover:bg-black">Get in touch</a>
            </div>
          </Build>
        </div>
      </section>
    </>
  );
}