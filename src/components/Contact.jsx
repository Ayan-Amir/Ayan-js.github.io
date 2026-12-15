import { ArrowUpRight, Calendar, Code, Github, Linkedin, Mail, Phone } from 'lucide-react';

import { CONTACT } from '../data/portfolioData';

const CONTACT_ICONS = { GitHub: Github, LinkedIn: Linkedin, 'Stack Overflow': Code };

function Contact({ contactRef }) {
  return (
    <section id="contact" ref={contactRef} className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="contact-panel spotlight glass relative overflow-hidden rounded-[2.5rem] px-8 py-16 md:px-16 md:py-24">
          {/* Glow + grid backdrop */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="ai-grid absolute inset-0 opacity-70" />
            <div className="absolute -bottom-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.25),transparent)] blur-2xl" />
          </div>

          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Contact
          </span>

          <h2 className="contact-title font-display mt-6 text-5xl leading-[1] font-bold tracking-tight text-white md:text-7xl lg:text-8xl light:text-slate-900">
            <span className="split-line block">
              <span className="contact-line block">Let&apos;s build</span>
            </span>
            <span className="split-line block">
              <span className="contact-line text-gradient block">something great.</span>
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-base text-slate-400 md:text-lg light:text-slate-600">
            Open to new projects, AI product work and roles where the model meets the interface. A 15-minute call is
            the fastest way in.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={CONTACT.calendar}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic group inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-950 shadow-[0_0_40px_rgb(var(--accent)/0.35)] transition-[scale] active:scale-[0.97] light:bg-slate-900 light:text-white"
            >
              <Calendar size={16} />
              Book a 15-min call
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="magnetic inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-4 break-all text-sm font-semibold text-white backdrop-blur-md transition-[scale,border-color] hover:border-cyan-400/50 active:scale-[0.97] light:border-slate-300 light:bg-white light:text-slate-900"
            >
              <Mail size={16} />
              {CONTACT.email}
            </a>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-6 border-t border-white/[0.06] pt-8 light:border-slate-200">
            <a
              href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
              className="contact-item group inline-flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-white light:text-slate-600 light:hover:text-slate-900"
            >
              <Phone size={16} className="text-cyan-400" />
              {CONTACT.phone}
            </a>
            <div className="ml-auto flex gap-2">
              {CONTACT.links.map(link => {
                const Icon = CONTACT_ICONS[link.name] || Github;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className="contact-item flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300 light:border-slate-200 light:text-slate-600"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
