import { Briefcase, GraduationCap } from 'lucide-react';

import SectionHeading from './SectionHeading';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Five years, two teams, one habit: ship it."
          intro="From pixel-perfect client work to leading the frontend team and owning AI products end to end."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Timeline */}
          <ol className="timeline relative space-y-6 lg:col-span-8">
            {/* Track + the line that draws itself as you scroll */}
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-[19px] w-px bg-white/[0.08] light:bg-slate-200" />
            <span
              aria-hidden="true"
              className="timeline-progress absolute top-2 bottom-2 left-[19px] w-px origin-top bg-gradient-to-b from-cyan-400 via-blue-500 to-emerald-400"
            />

            {EXPERIENCE.map(job => (
              <li key={job.company} className="relative pl-14">
                <span className="timeline-dot absolute top-6 left-0 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-[#05070d] text-cyan-300 light:bg-slate-50 light:text-cyan-700">
                  {job.current && <span className="animate-hub-ping absolute inset-0 rounded-full bg-cyan-400/25" />}
                  <Briefcase size={16} className="relative" />
                </span>

                <div className="reveal-card spotlight glass rounded-3xl p-6 md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white light:text-slate-900">{job.company}</h3>
                      <p className="mt-1 text-sm text-cyan-300 light:text-cyan-700">{job.role}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-400 light:border-slate-200 light:bg-white light:text-slate-600">
                      {job.current && <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                      {job.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {job.points.map(point => (
                      <li
                        key={point}
                        className="relative pl-5 text-sm leading-relaxed text-slate-300 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyan-400/70 md:text-[15px] light:text-slate-700"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {job.stack.map(tech => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-400 light:border-slate-200 light:bg-slate-50 light:text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          {/* Education */}
          <aside className="lg:col-span-4">
            <div className="reveal-card spotlight glass rounded-3xl p-6 md:p-8 lg:sticky lg:top-28">
              <h3 className="flex items-center gap-3 text-lg font-semibold text-white light:text-slate-900">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950">
                  <GraduationCap size={18} />
                </span>
                Education
              </h3>
              <ul className="mt-6 space-y-6">
                {EDUCATION.map(item => (
                  <li key={item.degree} className="border-l border-white/10 pl-4 light:border-slate-200">
                    <p className="font-mono text-[11px] text-slate-500">{item.period}</p>
                    <p className="mt-1 font-semibold text-white light:text-slate-900">{item.degree}</p>
                    <p className="text-sm text-slate-400 light:text-slate-600">{item.school}</p>
                    {item.note && <p className="mt-1 text-xs text-cyan-300 light:text-cyan-700">{item.note}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Experience;
