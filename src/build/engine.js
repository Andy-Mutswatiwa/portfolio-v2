// Build engine: every <Build> block on the page is a "layer". A layer stays empty until it
// scrolls into view, turns into a blueprint wireframe, and is built once an agent cursor
// reaches it. Agents.jsx moves the cursors; BuildHud.jsx shows progress.

export const AGENT_COLORS = ['#4fc3ff', '#ff5a8a', '#ffd34d', '#7cf29a', '#f3efe9', '#b48cff', '#e5283a'];
export const AGENT_COUNT = 14;
const SCAN_MS = 1600;

const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const layers = new Set();
const byEl = new WeakMap();
const builtKeys = new Set();
const pending = [];
const queue = [];
const listeners = new Set();
let phase = reduce ? 'complete' : 'idle';
let skipped = reduce;
let speed = 1;
let observer = null;

function snapshot() {
  let built = 0;
  layers.forEach((l) => {
    if (l.state === 'built' || l.state === 'done') built += 1;
  });
  return { phase, speed, built, total: layers.size, queued: queue.length };
}

function emit() {
  const snap = snapshot();
  if (phase === 'building' && snap.total > 0 && snap.built === snap.total) phase = 'complete';
  else if (phase === 'complete' && !skipped && snap.built < snap.total) phase = 'building';
  snap.phase = phase;
  document.documentElement.dataset.buildPhase = phase;
  listeners.forEach((fn) => fn(snap));
}

export function subscribe(fn) {
  listeners.add(fn);
  fn(snapshot());
  return () => listeners.delete(fn);
}

function labelFor(el) {
  const r = el.getBoundingClientRect();
  const first = el.firstElementChild;
  const tag = first ? first.tagName.toLowerCase() : 'div';
  const text = (el.textContent || '').trim().replace(/\s+/g, ' ');
  const short = text.length > 16 ? `${text.slice(0, 16)}...` : text;
  return `${tag}${short ? ` "${short}"` : ''}  ${Math.round(r.width)}x${Math.round(r.height)}`;
}

function setState(layer, state) {
  layer.state = state;
  layer.el.dataset.build = state;
  if (state === 'wire') layer.el.dataset.label = labelFor(layer.el);
  if (state === 'built' || state === 'done') {
    if (layer.key) builtKeys.add(layer.key);
    layer.el.dispatchEvent(new Event('layerbuilt'));
  }
  if (state === 'built') {
    // Once the reveal transition ends, drop the clip so hover effects and outlines are not cut off.
    setTimeout(() => {
      if (layer.state === 'built') setState(layer, 'done');
    }, 900);
  }
}

function wire(layer) {
  if (layer.state !== 'hidden' || layer.removed) return;
  setState(layer, 'wire');
  queue.push(layer);
}

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const layer = byEl.get(entry.target);
        if (!layer) return;
        observer.unobserve(entry.target);
        if (phase === 'scanning' || phase === 'idle') pending.push(layer);
        else wire(layer);
      });
      emit();
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
  );
  return observer;
}

export function register(el, key) {
  const layer = { el, key, state: 'hidden', removed: false };
  layers.add(layer);
  byEl.set(el, layer);
  if (skipped || (key && builtKeys.has(key))) {
    setState(layer, 'done');
  } else {
    el.dataset.build = 'hidden';
    getObserver().observe(el);
  }
  emit();
  return () => {
    layer.removed = true;
    observer?.unobserve(el);
    layers.delete(layer);
    const qi = queue.indexOf(layer);
    if (qi >= 0) queue.splice(qi, 1);
    emit();
  };
}

// Starts the "Scanning page" intro, then wires everything already in view.
export function start() {
  if (phase !== 'idle') return;
  phase = 'scanning';
  emit();
  setTimeout(() => {
    if (skipped) return;
    phase = 'building';
    pending
      .filter((l) => !l.removed)
      .sort((a, b) => a.el.getBoundingClientRect().top - b.el.getBoundingClientRect().top)
      .forEach((l, i) => setTimeout(() => { wire(l); emit(); }, i * 35));
    pending.length = 0;
    emit();
  }, SCAN_MS);
}

// Hands the next wireframe to a free agent: top-most on screen first.
export function takeJob() {
  if (phase !== 'building' || queue.length === 0) return null;
  let best = 0;
  let bestScore = Infinity;
  queue.forEach((l, i) => {
    const top = l.el.getBoundingClientRect().top;
    const score = top < -40 ? top + 100000 : top;
    if (score < bestScore) {
      bestScore = score;
      best = i;
    }
  });
  return queue.splice(best, 1)[0];
}

export function arrive(layer) {
  if (!layer.removed && layer.state === 'wire') setState(layer, 'building');
}

export function finish(layer) {
  if (layer.removed || layer.state === 'built' || layer.state === 'done') return;
  setState(layer, 'built');
  emit();
}

export function getPhase() {
  return phase;
}

export function getSpeed() {
  return speed;
}

export function cycleSpeed() {
  speed = speed >= 4 ? 1 : speed * 2;
  emit();
}

// Builds every layer at once, including ones further down the page.
export function skip() {
  skipped = true;
  queue.length = 0;
  pending.length = 0;
  layers.forEach((l) => {
    observer?.unobserve(l.el);
    if (l.state !== 'built' && l.state !== 'done') setState(l, 'built');
  });
  phase = 'complete';
  emit();
}
