import { Sparkles } from 'lucide-react';

import SectionHeading from './SectionHeading';
import { SKILLS } from '../data/portfolioData';

/** Hub-and-spoke diagram: the AI skills orbit an LLM core, pulses run along the spokes. */
function AIOrbit({ items }) {
  const nodes = items.slice(0, 8);
  const R = 38; // % of the box

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="50" cy="50" r={R} fill="none" stroke="rgb(var(--accent) / 0.12)" strokeWidth="0.25" strokeDasharray="1 1.5" />
        <circle cx="50" cy="50" r="26" fill="none" stroke="rgb(var(--accent) / 0.1)" strokeWidth="0.25" />
        {nodes.map((_, i) => {
          const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(a) * R;
          const y = 50 + Math.sin(a) * R;
          return (
            <g key={i}>
              <line x1="50" y1="50" x2={x} y2={y} stroke="rgb(var(--accent) / 0.15)" strokeWidth="0.25" />
              <line
                x1="50"
                y1="50"
                x2={x}
                y2={y}
                stroke="rgb(var(--accent-3))"
                strokeWidth="0.6"
                strokeLinecap="round"
                pathLength="200"
                className="flow-line"
                style={{ animationDelay: `${i * 0.37}s` }}
              />
            </g>
          );
        })}
      </svg>

      {/* Core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="animate-hub-ping absolute inset-0 rounded-2xl bg-cyan-400/30" />
        <div className="relative flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-emerald-400 text-slate-950 shadow-[0_0_60px_rgb(var(--accent)/0.5)]">
          <Sparkles size={22} />
          <span className="mt-1 font-mono text-[10px] font-bold">LLM</span>
        </div>
      </div>

      {/* Orbiting labels */}
      {nodes.map((item, i) => {
        const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
        const x = 50 + Math.cos(a) * R;
        const y = 50 + Math.sin(a) * R;
        return (
          <span
            key={item}
            className="orbit-node absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/25 bg-slate-950/90 px-2 py-1 font-mono text-[10px] whitespace-nowrap sm:px-3 sm:py-1.5 sm:text-[11px] text-cyan-200 shadow-lg backdrop-blur-md transition-colors hover:border-cyan-300 hover:text-white light:bg-white light:text-cyan-800"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            {item}
          </span>
        );
      })}
    </div>
  );
}

function Skills({ skillsRef }) {
  const [ai, ...rest] = SKILLS;

  return (
    <section id="technologies" ref={skillsRef} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Stack"
          title="The toolkit behind the work."
          intro="From the model layer to the pixels: the languages, frameworks and services I reach for in production."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
          <div className="reveal-card spotlight glass beam-border relative overflow-hidden rounded-3xl p-8 sm:col-span-2 lg:col-span-6 lg:row-span-2">
            <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
            <h3 className="flex items-center gap-3 text-lg font-semibold text-white light:text-slate-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950">
                <Sparkles size={14} />
              </span>
              {ai.category}
            </h3>
            <p className="mt-2 text-sm text-slate-400 light:text-slate-600">
              Agents, retrieval and tool use wired around the model, then shipped behind real UIs.
            </p>
            <div className="mt-8">
              <AIOrbit items={ai.items} />
            </div>
            {ai.items.length > 8 && (
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {ai.items.slice(8).map(item => (
                  <span
                    key={item}
                    className="skill-chip rounded-lg border border-cyan-400/20 bg-cyan-400/[0.06] px-2.5 py-1.5 font-mono text-[11px] text-cyan-200 light:text-cyan-800"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>

          {rest.map((group, i) => (
            <div
              key={group.category}
              className={`reveal-card spotlight glass rounded-3xl p-6 ${i < 4 ? 'lg:col-span-3' : 'lg:col-span-4'} ${
                i === rest.length - 1 && rest.length % 2 === 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <h3 className="flex items-center gap-2.5 text-sm font-semibold text-white light:text-slate-900">
                <span className="h-4 w-1 rounded-full bg-gradient-to-b from-cyan-400 to-blue-500" />
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map(item => (
                  <span
                    key={item}
                    className="skill-chip rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-1.5 text-[13px] font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white light:border-slate-200 light:bg-slate-50 light:text-slate-700 light:hover:text-slate-900"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
