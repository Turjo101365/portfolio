import React, { useState } from 'react';
import { Copy, Check, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { SectionHeading } from './fx/SectionHeading';
import { Reveal } from './fx/Reveal';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const email = 'turjo5892@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="relative border-t border-rule py-16 sm:py-24">
      <SectionHeading
        index="07"
        title="Get in touch"
        color="#2E5D26"
        className="mb-12"
        aside={
          <>
      <p className="label text-ink-3">
        Direct Inquiries & Collaboration
      </p>
          </>
        }
      />

      <Reveal direction="scale" className="relative rounded-[1.6rem] p-[2px] shadow-xl shadow-forest-900/10">
      <div aria-hidden="true" className="conic-border absolute inset-0 rounded-[1.6rem] opacity-70" />
      <div className="relative grid gap-10 lg:grid-cols-2 bg-white p-8 sm:p-12 rounded-[1.5rem] overflow-hidden">
        <div aria-hidden="true" className="blob pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="relative">
          <h3 className="font-display text-3xl font-bold text-ink">
            Let&apos;s build something reliable together.
          </h3>

          <p className="mt-4 text-base text-ink-2 leading-relaxed font-sans">
            I am currently open to software engineering internships, backend architecture roles, and AI/ML research collaborations. If you are solving hard problems around distributed systems, graph optimization, or multi-LLM evaluation, reach out directly.
          </p>

          <div className="mt-8 border border-rule bg-paper p-5 rounded-xl">
            <p className="label text-forest-700 text-[10px] mb-1">Direct Email</p>
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-base font-semibold text-ink break-all">
                {email}
              </span>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 border border-rule bg-white px-3 py-1.5 text-xs text-ink hover:border-forest-700 hover:text-forest-700 rounded-lg transition-colors shrink-0 shadow-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://github.com/Turjo101365"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-rule bg-white px-4 py-2 text-sm text-ink-2 hover:-translate-y-1 hover:border-forest-700 hover:text-forest-700 hover:shadow-md rounded-xl transition-all duration-300 shadow-sm"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-rule bg-white px-4 py-2 text-sm text-ink-2 hover:-translate-y-1 hover:border-forest-700 hover:text-forest-700 hover:shadow-md rounded-xl transition-all duration-300 shadow-sm"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative space-y-4">
          <div>
            <label className="label text-ink-2 text-xs mb-1.5 block">Your Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border border-rule bg-paper/50 p-3 text-sm text-ink rounded-xl focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/15 focus:-translate-y-0.5 transition-all duration-300"
              placeholder="e.g. Alex Hunter"
            />
          </div>

          <div>
            <label className="label text-ink-2 text-xs mb-1.5 block">Email Address</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full border border-rule bg-paper/50 p-3 text-sm text-ink rounded-xl focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/15 focus:-translate-y-0.5 transition-all duration-300"
              placeholder="alex@company.com"
            />
          </div>

          <div>
            <label className="label text-ink-2 text-xs mb-1.5 block">Message</label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full border border-rule bg-paper/50 p-3 text-sm text-ink rounded-xl focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/15 focus:-translate-y-0.5 transition-all duration-300"
              placeholder="Tell me about your project, team, or opportunity..."
            />
          </div>

          <button
            type="submit"
            className="group/send btn-shine relative overflow-hidden w-full bg-gradient-to-r from-[#1c3c18] via-[#244f21] to-[#2e5d26] py-3 text-center text-sm font-semibold text-white rounded-xl hover:shadow-lg hover:shadow-emerald-950/20 hover:scale-[1.01] active:scale-[0.99] transition-all shadow-sm inline-flex items-center justify-center gap-2"
          >
            {formSent ? (
              <>
                <Check className="w-4 h-4" />
                <span>Message Received — Thank you!</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 transition-transform duration-300 group-hover/send:translate-x-1 group-hover/send:-translate-y-1" />
                <span>Send message</span>
              </>
            )}
          </button>
        </form>
      </div>
      </Reveal>
    </section>
  );
};
