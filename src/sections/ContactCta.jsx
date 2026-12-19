import { useState } from 'react';
import Build from '../components/Build.jsx';
import { person } from '../data.js';
import { href } from '../router.js';

export default function ContactCta() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="bg-panel py-20 md:py-28">
      <div className="wrap grid items-start gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <Build>
            <h2 className="headline" style={{ fontSize: 'clamp(52px, 9vw, 124px)' }}>Let us build<br />together<span className="text-red">.</span></h2>
          </Build>
          <Build className="mt-4">
            <p className="max-w-md text-bone/80">Let us collaborate and build a brighter future together. I would love to hear from you.</p>
          </Build>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Build>
              <a href={`mailto:${person.email}`} className="inline-block rounded-sm bg-red px-5 py-2.5 font-semibold text-white transition hover:brightness-110">{person.email}</a>
            </Build>
            <Build>
              <button type="button" onClick={copy} className="rounded-sm border border-bone/30 px-4 py-2.5 font-semibold transition hover:border-bone">
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </Build>
          </div>
        </div>

        <Build>
          <a href={href('/contact')} className="group relative block overflow-hidden rounded-sm border border-line bg-ink p-8 transition-colors hover:border-red">
            <p className="font-display text-5xl uppercase leading-none">Send a<br /><span className="text-red">request.</span></p>
            <p className="mt-4 text-sm text-ash">Phone, email, LinkedIn and a message form &rarr;</p>
          </a>
        </Build>
      </div>
    </section>
  );
}