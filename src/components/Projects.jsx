import { ArrowUpRight, Languages, Lock, Search, Upload, Zap } from 'lucide-react';

import ChatWidgetDemo from './fx/ChatWidgetDemo';
import SectionHeading from './SectionHeading';
import { PROJECTS } from '../data/portfolioData';

const HIGHLIGHT_ICONS = { Upload, Search, Zap, Languages };

function hostname(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

/** Screenshot inside a slim browser frame showing the real domain. */
function BrowserFrame({ project, className = '' }) {
  return (
    <div
      className={`project-media overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl light:border-slate-200 light:bg-slate-100 ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.03] px-3 py-2 light:border-slate-200 light:bg-white">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 truncate rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-500 light:bg-slate-100">
          <Lock size={9} className="shrink-0" />
          {project.link ? hostname(project.link) : 'client project'}
        </div>
      </div>
      <div className="relative aspect-[2.2/1] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} website screenshot`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}

function Tags({ tags }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map(tag => (
        <span
          key={tag}
          className={
            tag === 'AI'
              ? 'rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 light:text-cyan-700'
              : 'rounded-full border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-400 light:border-slate-200 light:bg-slate-50 light:text-slate-600'
          }
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function FeaturedProject({ project }) {
  return (
    <article className="project-card spotlight glass beam-border group relative overflow-hidden rounded-[2rem]">
      {/* Ambient glow behind the visual */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.18),transparent)] blur-2xl" />
      <div className="ai-grid pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative grid items-center gap-10 p-6 md:p-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:p-12">
        {/* Story */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-slate-950 uppercase">
              Featured
            </span>
            <span className="font-mono text-[11px] tracking-wide text-cyan-300/80 uppercase light:text-cyan-700">
              {project.subtitle}
            </span>
          </div>

          <h3 className="font-display mt-5 text-4xl font-bold tracking-tight text-white md:text-5xl light:text-slate-900">
            {project.title}
          </h3>
          {project.role && (
            <p className="mt-2 text-sm font-medium text-emerald-300 light:text-emerald-700">{project.role}</p>
          )}
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-400 light:text-slate-600">
            {project.description}
          </p>

          {project.highlights && (
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {project.highlights.map(h => {
                const Icon = HIGHLIGHT_ICONS[h.icon] || Zap;
                return (
                  <li
                    key={h.title}
                    className="featured-point flex gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 transition-colors hover:border-cyan-400/30 light:border-slate-200 light:bg-white"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300 light:text-cyan-700">
                      <Icon size={16} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white light:text-slate-900">{h.title}</span>
                      <span className="block text-xs leading-snug text-slate-400 light:text-slate-600">{h.desc}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="mt-7">
            <Tags tags={project.tags} />
          </div>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_40px_rgb(var(--accent)/0.3)] transition-[scale] active:scale-[0.97] light:bg-slate-900 light:text-white"
            >
              Visit {hostname(project.link)}
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>

        {/* Visual: real screenshot with the live widget floating over it */}
        <div className="relative min-w-0 sm:pb-52 lg:pb-16">
          <BrowserFrame project={project} className="featured-frame" />
          <div className="featured-widget relative z-10 -mt-10 flex justify-center sm:absolute sm:right-4 sm:bottom-0 sm:mt-0 lg:-right-4">
            <div className="animate-float-y">
              <ChatWidgetDemo />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project, index, className }) {
  const Wrapper = project.link ? 'a' : 'div';
  const wrapperProps = project.link ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <Wrapper
      {...wrapperProps}
      className={`project-card spotlight glass group flex flex-col rounded-3xl p-4 transition-transform duration-500 hover:-translate-y-1 ${className}`}
    >
      <BrowserFrame project={project} />
      <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-wide text-cyan-300/80 uppercase light:text-cyan-700">
              {String(index).padStart(2, '0')} · {project.subtitle}
            </p>
            <h3 className="font-display mt-2 text-xl font-bold text-white light:text-slate-900">{project.title}</h3>
          </div>
          {project.link && (
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-white group-hover:text-slate-950 light:border-slate-200">
              <ArrowUpRight size={16} />
            </span>
          )}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 light:text-slate-600">{project.description}</p>
        <div className="mt-auto pt-5">
          <Tags tags={project.tags} />
        </div>
      </div>
    </Wrapper>
  );
}

function Projects({ projectsRef }) {
  const featured = PROJECTS.find(p => p.featured);
  const rest = PROJECTS.filter(p => !p.featured);

  // lg: 6-col grid. Rows of three (span 2) and a closing row of two (span 3) so no row is half empty.
  const lgSpan = i => {
    const remainder = rest.length % 3;
    const inLastRow = remainder && i >= rest.length - remainder;
    if (!inLastRow) return 'lg:col-span-2';
    return remainder === 2 ? 'lg:col-span-3' : 'lg:col-span-6';
  };

  return (
    <section id="projects" ref={projectsRef} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Selected work"
          title="Products in production."
          intro="AI chatbots, analytics, learning tools and lead platforms, built for clients through Cogent Labs and LogicsDrive."
        />

        <div className="mt-14 space-y-6">
          {featured && <FeaturedProject project={featured} />}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {rest.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i + 2}
                className={`${lgSpan(i)} ${i === rest.length - 1 && rest.length % 2 === 1 ? 'md:col-span-2' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
