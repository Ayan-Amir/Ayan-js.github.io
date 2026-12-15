import { ArrowUpRight, Award, Sparkles } from 'lucide-react';

import SectionHeading from './SectionHeading';
import { CERTIFICATIONS } from '../data/portfolioData';

function Certifications({ certificationsRef }) {
  return (
    <section id="certifications" ref={certificationsRef} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Credentials" title="Certified, and still learning." />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert, i) => {
            const isAI = cert.issuer === 'Anthropic';
            const Wrapper = cert.link ? 'a' : 'div';
            const wrapperProps = cert.link ? { href: cert.link, target: '_blank', rel: 'noopener noreferrer' } : {};
            return (
              <Wrapper
                key={cert.id}
                {...wrapperProps}
                className={`reveal-card spotlight glass group flex flex-col rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1 ${
                  i === 0 && CERTIFICATIONS.length % 2 === 1 ? 'md:col-span-2 beam-border' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110 ${
                      isAI
                        ? 'bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950'
                        : 'border border-white/10 bg-white/[0.04] text-cyan-300 light:border-slate-200 light:text-cyan-700'
                    }`}
                  >
                    {isAI ? <Sparkles size={18} /> : <Award size={18} />}
                  </div>
                  {cert.link && (
                    <ArrowUpRight
                      size={18}
                      className="text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                    />
                  )}
                </div>
                <h3 className="mt-6 text-base font-semibold text-white light:text-slate-900">{cert.title}</h3>
                <p className="mt-1 font-mono text-xs text-slate-500">
                  {cert.issuer} · {cert.date}
                </p>
                {cert.skills.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {cert.skills.map(skill => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-400 light:border-slate-200 light:bg-slate-50 light:text-slate-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
