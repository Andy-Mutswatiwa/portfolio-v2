import { useEffect, useState } from 'react';
import { AGENT_COLORS, AGENT_COUNT, cycleSpeed, skip, subscribe } from '../build/engine.js';
import { person } from '../data.js';

const STATUS = {
  idle: 'Scanning page...',
  scanning: 'Scanning page...',
  building: 'Building',
  waiting: 'Scroll to build',
  complete: 'Complete',
};

// Progress pill at the bottom of the screen, plus the faint monogram shown while the page is scanned.
export default function BuildHud() {
  const [s, setS] = useState({ phase: 'idle', speed: 1, built: 0, total: 0, queued: 0 });
  useEffect(() => subscribe(setS), []);

  const scanning = s.phase === 'scanning' || s.phase === 'idle';
  const status = s.phase === 'building' && s.queued === 0 ? 'waiting' : s.phase;
  const pct = s.total ? Math.round((s.built / s.total) * 100) : 0;

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-40 grid place-items-center font-display text-7xl text-bone/15 transition-opacity duration-700 ${
          scanning ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {person.first.charAt(0)}
      </div>

      <div
        role="status"
        className="fixed bottom-4 left-1/2 z-[60] flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-[#0d1117]/90 px-3 py-1.5 font-mono text-[11px] text-bone/80 shadow-lg backdrop-blur"
      >
        <span className="hidden -space-x-1 sm:flex" aria-hidden="true">
          {AGENT_COLORS.slice(0, 5).map((c) => (
            <span key={c} className="h-3 w-3 rounded-full ring-1 ring-black" style={{ background: c }} />
          ))}
        </span>
        <span className="whitespace-nowrap">
          {AGENT_COUNT} agents <span className="text-ash">/</span> {s.built} / {s.total} layers
        </span>
        <span className="hidden h-1 w-16 overflow-hidden rounded-full bg-white/10 sm:block" aria-hidden="true">
          <span className="block h-full bg-[#4fc3ff] transition-[width] duration-300" style={{ width: `${pct}%` }} />
        </span>
        <span className={`whitespace-nowrap rounded-full px-2 py-0.5 ${s.phase === 'complete' ? 'bg-[#7cf29a]/15 text-[#7cf29a]' : 'bg-[#4fc3ff]/15 text-[#4fc3ff]'}`}>
          {STATUS[status]}
        </span>
        {s.phase !== 'complete' && (
          <>
            <button type="button" onClick={cycleSpeed} className="rounded-full px-1.5 py-0.5 hover:bg-white/10" aria-label={`Build speed ${s.speed}x, change speed`}>
              {s.speed}x
            </button>
            <button type="button" onClick={skip} className="rounded-full px-1.5 py-0.5 hover:bg-white/10">
              Skip
            </button>
          </>
        )}
      </div>
    </>
  );
}
