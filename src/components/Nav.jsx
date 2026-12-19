import { useState } from 'react';
import { person } from '../data.js';
import { href, pages } from '../router.js';
import Build from './Build.jsx';

export default function Nav({ route }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-ink/80 backdrop-blur">
      <div className="wrap flex h-14 items-center justify-between gap-4">
        <Build>
          <a href={href('/')} className="font-display text-lg uppercase tracking-wider">
            {person.first}<span className="text-red">.</span>
          </a>
        </Build>
        <nav aria-label="Pages" className="hidden items-center gap-6 md:flex">
          {pages.map((p) => (
            <Build key={p.path}>
              <a
                href={href(p.path)}
                aria-current={route === p.path ? 'page' : undefined}
                className={`text-sm font-medium transition-colors hover:text-bone ${route === p.path ? 'text-bone' : 'text-ash'}`}
              >
                {p.label}
              </a>
            </Build>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Build>
            <a href={person.cv} target="_blank" rel="noreferrer" className="inline-block rounded-sm bg-red px-3.5 py-1.5 text-sm font-semibold text-white transition hover:brightness-110">
              My CV
            </a>
          </Build>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
            className="rounded-sm border border-line px-3 py-1.5 text-sm font-semibold md:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Pages" className="wrap flex flex-col border-t border-line py-2 md:hidden">
          {pages.map((p) => (
            <a
              key={p.path}
              href={href(p.path)}
              onClick={() => setOpen(false)}
              aria-current={route === p.path ? 'page' : undefined}
              className={`py-2 font-semibold ${route === p.path ? 'text-red' : 'text-bone'}`}
            >
              {p.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}