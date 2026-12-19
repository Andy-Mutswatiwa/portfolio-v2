import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';
import Build from '../components/Build.jsx';
import { awards } from '../data.js';

function Laurel({ flip = false }) {
  // Leaves sit on an arc and point along it.
  const leaves = [0, 1, 2, 3, 4, 5].map((i) => {
    const deg = 118 + i * 25;
    const rad = (deg * Math.PI) / 180;
    return { x: 64 + 52 * Math.cos(rad), y: 58 + 52 * Math.sin(rad) * -1, tilt: 180 - deg + 28 };
  });
  return (
    <svg viewBox="0 0 50 116" className="h-24 w-auto md:h-32" style={{ transform: flip ? 'scaleX(-1)' : undefined }} aria-hidden="true">
      {leaves.map((l) => (
        <ellipse key={l.y} cx={l.x} cy={l.y} rx="5" ry="11" fill="#e5283a" transform={`rotate(${l.tilt} ${l.x} ${l.y})`} />
      ))}
    </svg>
  );
}

// Counts up once the layer holding it has been built.
function CountUp({ to }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const layer = ref.current.closest('.bl');
    let controls;
    const run = () => {
      controls = animate(0, to, { duration: 1.2, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) });
    };
    if (!layer || layer.dataset.build === 'built' || layer.dataset.build === 'done') {
      run();
      return () => controls?.stop();
    }
    layer.addEventListener('layerbuilt', run, { once: true });
    return () => {
      layer.removeEventListener('layerbuilt', run);
      controls?.stop();
    };
  }, [to]);

  return <span ref={ref}>{value}</span>;
}

export default function Recognition() {
  return (
    <section id="awards" className="bg-panel py-20 md:py-28">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <Build>
            <h2 className="headline">The work.<br /><span className="text-red">The recognition.</span></h2>
          </Build>
          <Build className="mt-8 inline-block">
            <div className="flex items-center gap-3">
              <Laurel />
              <div className="text-center">
                <p className="font-display text-7xl leading-none md:text-8xl"><CountUp to={awards.length} /></p>
                <p className="eyebrow mt-1">Wins and honours</p>
              </div>
              <Laurel flip />
            </div>
          </Build>
          <Build className="mt-6">
            <p className="max-w-sm text-bone/80">Hackathon podiums, academic honours, a scholarship and a tennis debut against 16 universities.</p>
          </Build>
        </div>

        <ul className="flex flex-col">
          {awards.map((a) => (
            <Build as="li" key={a.title}>
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-5">
                <div className="min-w-0">
                  <h3 className="font-semibold">{a.title}</h3>
                  <p className="text-sm text-ash">{a.event}</p>
                </div>
                <span className="whitespace-nowrap font-display text-xl text-red">{a.year}</span>
              </div>
            </Build>
          ))}
        </ul>
      </div>
    </section>
  );
}