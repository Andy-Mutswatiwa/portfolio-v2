import { useState } from 'react';
import Build from '../components/Build.jsx';
import PageHero from '../components/PageHero.jsx';
import { openTo, person } from '../data.js';

const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'subject', label: 'Subject', type: 'text' },
];

export default function Contact() {
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  // The site is static, so Web3Forms relays the form to the inbox by email.
  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return; // bots fill the hidden field
    setStatus({ state: 'sending', text: 'Sending...' });
    try {
      if (!person.web3formsKey) throw new Error('Web3Forms access key is not set');
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: person.web3formsKey,
          subject: data.subject ? `Portfolio: ${data.subject}` : `Portfolio message from ${data.name}`,
          from_name: 'Portfolio contact form',
          replyto: data.email,
          name: data.name,
          email: data.email,
          phone: data.phone || '-',
          message: data.message,
        }),
        signal: AbortSignal.timeout(20000),
      });
      const json = await res.json();
      if (!res.ok || json.success !== true) throw new Error(json.message || `HTTP ${res.status}`);
      form.reset();
      setStatus({ state: 'sent', text: 'Thanks, your message has been sent. I will get back to you soon.' });
    } catch (err) {
      console.error('Contact form:', err);
      const body = `${data.message}\n\n${data.name}\n${data.email}${data.phone ? `\n${data.phone}` : ''}`;
      const mailto = `mailto:${person.supportEmail}?subject=${encodeURIComponent(data.subject || `Hello from ${data.name}`)}&body=${encodeURIComponent(body)}`;
      setStatus({ state: 'error', text: 'The message could not be sent right now.', mailto });
    }
  };

  const details = [
    { label: 'Email', value: person.email, href: `mailto:${person.email}` },
    { label: 'Support email', value: person.supportEmail, href: `mailto:${person.supportEmail}` },
    ...person.phones.map((p, i) => ({ label: i ? 'Phone (alt)' : 'Phone', value: p, href: `tel:${p.replace(/\s/g, '')}` })),
    { label: 'LinkedIn', value: 'andy-mutswatiwa', href: person.linkedin, external: true },
    { label: 'CV', value: 'Download my CV', href: person.cv, external: true },
    { label: 'Based in', value: person.location },
    { label: 'Open to', value: openTo.join(', ') },
  ];

  return (
    <>
      <PageHero
        word="Contact"
        script="Let us connect"
        title="Connect with me"
        intro="I would love to hear from you, answer your questions and help you succeed. Feel free to reach out."
      />

      <section className="bg-panel py-20 md:py-28">
        <div className="wrap grid items-start gap-12 md:grid-cols-[1.3fr_1fr]">
          <form onSubmit={send} className="flex flex-col gap-4">
            <Build>
              <h2 className="headline" style={{ fontSize: 'clamp(40px, 6vw, 80px)' }}>Send your<br /><span className="text-red">request.</span></h2>
            </Build>
            <div className="grid gap-4 sm:grid-cols-2">
              {FIELDS.map((f) => (
                <Build key={f.name}>
                  <label className="flex flex-col gap-1.5">
                    <span className="eyebrow">{f.label}{f.required && <span className="text-red"> *</span>}</span>
                    <input
                      name={f.name}
                      type={f.type}
                      autoComplete={f.autoComplete}
                      required={f.required}
                      className="rounded-sm border border-line bg-ink px-3 py-2.5 text-bone outline-none transition-colors focus:border-red"
                    />
                  </label>
                </Build>
              ))}
            </div>
            <Build>
              <label className="flex flex-col gap-1.5">
                <span className="eyebrow">Description<span className="text-red"> *</span></span>
                <textarea name="message" rows={5} required className="rounded-sm border border-line bg-ink px-3 py-2.5 text-bone outline-none transition-colors focus:border-red" />
              </label>
            </Build>
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="flex flex-wrap items-center gap-4">
              <Build>
                <button
                  type="submit"
                  disabled={status.state === 'sending'}
                  className="rounded-sm bg-red px-6 py-2.5 font-semibold text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
                >
                  {status.state === 'sending' ? 'Sending...' : 'Send'}
                </button>
              </Build>
              <p role="status" className={`text-sm ${status.state === 'sent' ? 'text-green-400' : status.state === 'error' ? 'text-red' : 'text-ash'}`}>
                {status.text}
                {status.mailto && (
                  <>
                    {' '}
                    <a href={status.mailto} className="underline underline-offset-4 hover:text-bone">Email me directly</a> or write to {person.supportEmail}.
                  </>
                )}
              </p>
            </div>
          </form>

          <div>
            <Build>
              <h2 className="font-display text-4xl uppercase">Reach <span className="text-red">me.</span></h2>
            </Build>
            <dl className="mt-4 flex flex-col">
              {details.map((d) => (
                <Build key={d.label}>
                  <div className="border-b border-line py-4">
                    <dt className="eyebrow">{d.label}</dt>
                    <dd className="mt-1 font-semibold">
                      {d.href ? (
                        <a href={d.href} {...(d.external ? { target: '_blank', rel: 'noreferrer' } : {})} className="hover:text-red">
                          {d.value}
                        </a>
                      ) : (
                        d.value
                      )}
                    </dd>
                  </div>
                </Build>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}