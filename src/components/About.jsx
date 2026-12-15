import { Bot, Code2, Server, Sparkles } from 'lucide-react';

import SectionHeading from './SectionHeading';
import { ABOUT, HERO, METRICS } from '../data/portfolioData';

const SERVICE_ICONS = [Bot, Code2, Server, Sparkles];

const STATEMENT =
  'I turn LLMs, retrieval and agents into products people actually use: fast interfaces on top, solid APIs underneath, tests all the way through.';

function About({ aboutRef }) {
  return (
    <section id="about" ref={aboutRef} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Scroll-scrubbed statement: words light up as you read */}
        <p className="statement font-display mx-auto max-w-5xl text-center text-3xl leading-[1.15] font-semibold tracking-tight text-white md:text-5xl light:text-slate-900">
          {STATEMENT.split(' ').map((word, i) => (
            <span key={i} className="statement-word inline-block">
              {word}&nbsp;
            </span>
          ))}
        </p>

        <div className="mt-28">
          <SectionHeading eyebrow="About" title="Engineer first, AI-native by default." />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Profile card */}
          <div className="reveal-card spotlight glass flex flex-col rounded-3xl p-8 lg:col-span-7">
            <div className="flex items-center gap-5">
              <div className="relative shrink-0">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-emerald-400 opacity-70 blur-md" />
                <img
                  src={ABOUT.photo}
                  alt="Ayyan Amir"
                  className="relative h-20 w-20 rounded-full object-cover ring-2 ring-white/20"
                />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-white light:text-slate-900">{HERO.title}</p>
                <p className="text-sm text-slate-400 light:text-slate-600">{HERO.role}</p>
              </div>
            </div>

            <p className="mt-8 text-base leading-relaxed text-slate-300 light:text-slate-700 md:text-[17px]">
              {ABOUT.description}
            </p>

            <div className="mt-auto flex flex-wrap gap-2 pt-8">
              {ABOUT.highlights.map(item => (
                <span
                  key={item.label}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-slate-400 light:border-slate-200 light:bg-slate-50 light:text-slate-600"
                >
                  <span className="text-slate-500">{item.label}: </span>
                  <span className="font-semibold text-white light:text-slate-900">{item.value}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-5">
            {METRICS.map(stat => (
              <div
                key={stat.label}
                className="reveal-card spotlight glass flex flex-col justify-between rounded-3xl p-6"
              >
                <p className="font-display text-5xl font-bold tracking-tight text-white light:text-slate-900">
                  <span className="count-up" data-value={stat.value}>
                    {stat.value}
                  </span>
                  <span className="text-gradient">{stat.suffix}</span>
                </p>
                <p className="mt-6 text-sm leading-snug text-slate-400 light:text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Services */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
            {ABOUT.services.map((service, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <div key={service.title} className="reveal-card spotlight glass group rounded-3xl p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 light:text-cyan-700">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-white light:text-slate-900">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400 light:text-slate-600">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
