import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Loader2, TriangleAlert } from 'lucide-react';
import { tr } from '../../i18n';

/* Messages go through Web3Forms, which emails them straight to the owner's inbox: no server or password to keep.
   The access key only says which inbox to deliver to, so it is safe to ship in the page. */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '73ca9396-6f3b-4d0f-9c01-d927d032236d';
const ENDPOINT = 'https://api.web3forms.com/submit';

/* Must match TOPICS in server/app.js */
const TOPICS = ['Internship / job', 'Research collaboration', 'Freelance / project', 'Hackathon team', 'Question about a project', 'Something else'];

type Fields = { name: string; email: string; topic: string; subject: string; message: string };
type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent'; name: string } | { kind: 'error'; text: string; detail?: string };

const EMPTY: Fields = { name: '', email: '', topic: '', subject: '', message: '' };

const check = (f: Fields) => {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = tr('Please enter your name.');
  if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(f.email.trim())) e.email = tr('Please enter a valid email address.');
  if (!f.topic) e.topic = tr('Please choose a topic.');
  if (f.subject.trim().length < 3) e.subject = tr('Please add a short subject.');
  if (f.message.trim().length < 20) e.message = tr('Please write at least 20 characters.');
  return e;
};

const inputCls =
  'mt-1.5 w-full border border-line-strong bg-night/70 px-3.5 py-3 text-[15px] text-fog placeholder:text-fog-3 outline-none transition-colors focus:border-ember focus:bg-night';

export const ContactForm: React.FC<{ email: string }> = ({ email }) => {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [honey, setHoney] = useState('');
  const box = useRef<HTMLDivElement>(null);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const mailto = `mailto:${email}?subject=${encodeURIComponent(f.subject || tr('Hello from your portfolio'))}&body=${encodeURIComponent(
    `${f.message}\n\n— ${f.name}${f.email ? ` (${f.email})` : ''}`,
  )}`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = check(f);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus({ kind: 'sending' });
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 30_000);
      const r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio: ${f.subject.trim()} [${f.topic}]`,
          from_name: `${f.name.trim()} via portfolio`,
          name: f.name.trim(),
          email: f.email.trim(),
          topic: f.topic,
          message: f.message.trim(),
          botcheck: honey,
        }),
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      const j = await r.json().catch(() => ({}));
      if (r.ok && String(j.success) === 'true') {
        setStatus({ kind: 'sent', name: f.name.trim().split(/\s+/)[0] });
        setF(EMPTY);
        return;
      }
      /* Show what the mail service said (for example that the form still needs its one-time activation). */
      const said = typeof j.message === 'string' ? j.message.replace(/<[^>]*>/g, '').trim().slice(0, 300) : '';
      setStatus({ kind: 'error', text: tr('The message could not be sent right now.'), detail: said || tr('The mail service answered with status {status}.', { status: r.status }) });
    } catch {
      setStatus({ kind: 'error', text: tr('The message service is not reachable right now.') });
    }
  };

  const field = (k: keyof Fields, label: string, el: React.ReactNode) => (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fog-2">
        {label} <span className="text-ember">*</span>
      </span>
      {el}
      {errors[k] && (
        <span id={`${k}-err`} role="alert" className="mt-1 block text-xs text-ember-soft">
          {errors[k]}
        </span>
      )}
    </label>
  );
  const aria = (k: keyof Fields) => ({ 'aria-invalid': Boolean(errors[k]), 'aria-describedby': errors[k] ? `${k}-err` : undefined });

  return (
    <motion.div
      ref={box}
      id="contact-form"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative mt-14 scroll-mt-24 border border-line bg-night-2/70 p-5 backdrop-blur-[2px] sm:p-8"
    >
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-ember via-ember-soft to-transparent" aria-hidden="true" />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ember-soft">{tr('Contact form')}</p>
          <h3 className="mt-2 font-tight text-3xl font-medium tracking-[-0.03em] text-fog">{tr('Write to me directly')}</h3>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-fog-2">
          {tr('Your message arrives in my inbox as an email. I reply to the address you enter.')}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {status.kind === 'sent' ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="mt-8 flex flex-col items-start gap-4 border border-ember/40 bg-ember/10 p-6"
            role="status"
          >
            <CheckCircle2 className="h-8 w-8 text-ember" />
            <div>
              <p className="font-tight text-2xl font-medium text-fog">{tr('Thanks')}{status.name ? `, ${status.name}` : ''} {tr('— message received.')}</p>
              <p className="mt-1 text-fog-2">{tr('It\'s on its way to my inbox. I\'ll reply by email.')}</p>
            </div>
            <button onClick={() => setStatus({ kind: 'idle' })} className="font-mono text-[11px] uppercase tracking-[0.14em] text-ember-soft hover:text-fog">
              {tr('[ Send another ]')}
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-8 grid gap-5 sm:grid-cols-2">
            {field('name', tr('Your name'), <input className={inputCls} value={f.name} onChange={set('name')} autoComplete="name" maxLength={80} placeholder={tr('Jane Doe')} {...aria('name')} />)}
            {field('email', tr('Your email'), <input className={inputCls} type="email" value={f.email} onChange={set('email')} autoComplete="email" maxLength={160} placeholder="jane@company.com" {...aria('email')} />)}
            {field(
              'topic',
              tr('Topic'),
              <select className={`${inputCls} appearance-none`} value={f.topic} onChange={set('topic')} {...aria('topic')}>
                <option value="" disabled>{tr('Choose one…')}</option>
                {TOPICS.map((topic) => <option key={topic} value={topic}>{tr(topic)}</option>)}
              </select>,
            )}
            {field('subject', tr('Subject'), <input className={inputCls} value={f.subject} onChange={set('subject')} maxLength={140} placeholder={tr('Backend internship, summer 2027')} {...aria('subject')} />)}
            <div className="sm:col-span-2">
              {field(
                'message',
                tr('Message'),
                <textarea
                  className={`${inputCls} min-h-[160px] resize-y`}
                  value={f.message}
                  onChange={set('message')}
                  maxLength={5000}
                  placeholder={tr('Who you are, what you need, any links, and your timeline.')}
                  {...aria('message')}
                />,
              )}
              <span className="mt-1 block text-right font-mono text-[10px] text-fog-3">{f.message.length} / 5000</span>
            </div>
            {/* Honeypot: hidden from people, tempting to bots. */}
            <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              Website
              <input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
            </label>

            {status.kind === 'error' && (
              <div role="alert" className="flex items-start gap-3 border border-ember/50 bg-ember/10 p-4 text-sm text-fog sm:col-span-2">
                <TriangleAlert className="mt-0.5 h-4 w-4 flex-none text-ember" />
                <span className="flex-1">
                  {status.text} {tr('Your message is not lost: send it by email instead, with your text already filled in.')}
                  {status.detail && <span className="mt-2 block font-mono text-[11px] text-fog-2">{status.detail}</span>}
                  <span className="mt-3 flex flex-wrap gap-2">
                    <a href={mailto} className="inline-flex items-center gap-2 bg-ember px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-ember-deep">
                      {tr('Send it by email')} <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <a href={`mailto:${email}`} className="inline-flex items-center border border-line-strong px-4 py-2 font-mono text-[11px] text-fog-2 transition-colors hover:border-ember hover:text-fog">
                      {email}
                    </a>
                  </span>
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
              <p className="text-xs text-fog-3">{tr('Fields marked * are required. Your details are used only to reply to you.')}</p>
              <button
                type="submit"
                disabled={status.kind === 'sending'}
                className="group inline-flex items-center gap-2 bg-ember px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-ember-deep disabled:cursor-wait disabled:opacity-70"
              >
                {status.kind === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> {tr('Sending…')}
                  </>
                ) : (
                  <>
                    {tr('Send message')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
