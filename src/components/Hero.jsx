import { useEffect, useRef } from 'react';

import gsap from 'gsap';
import { ArrowRight, FileText, MapPin } from 'lucide-react';

import AgentConsole from './fx/AgentConsole';
import NeuralCanvas from './fx/NeuralCanvas';
import resumeFile from '../assets/resume/Ayyan_Resume .pdf';
import { ABOUT, HERO } from '../data/portfolioData';

const ROTATING = ['AI agents', 'RAG pipelines', 'LLM products', 'React platforms', 'real-time APIs'];

function Hero({ heroRef }) {
  const wordRef = useRef(null);

  // Cycle the focus word with a scramble effect
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % ROTATING.length;
      gsap.to(wordRef.current, {
        duration: 0.9,
        scrambleText: { text: ROTATING[i], chars: '01<>/{}#$%&', speed: 0.6, revealDelay: 0.2 },
        ease: 'none',
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const location = ABOUT.highlights.find(h => h.label === 'Location')?.value;

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      {/* Backdrop: grid, aurora and the live node network */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="ai-grid absolute inset-0" />
        <div className="hero-aurora absolute -top-40 left-1/2 h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.22),transparent)] blur-2xl" />
        <div className="hero-aurora absolute top-1/3 -right-40 h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent-2)/0.2),transparent)] blur-2xl" />
        <div className="hero-aurora absolute bottom-0 -left-40 h-[380px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent-3)/0.12),transparent)] blur-2xl" />
        <NeuralCanvas className="absolute inset-0 opacity-70 light:opacity-50" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#05070d] light:to-slate-50" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0">
          <div className="hero-badge eyebrow mb-7 max-w-full flex-wrap">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            </span>
            {HERO.role}
            {location && (
              <>
                <span className="text-slate-600">/</span>
                <MapPin size={11} />
                {location}
              </>
            )}
          </div>

          <h1 className="hero-title font-display text-5xl leading-[0.95] font-bold tracking-tight text-white light:text-slate-900 sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            {HERO.title}
          </h1>

          <p className="hero-role mt-6 text-xl font-medium text-slate-300 light:text-slate-700 md:text-2xl">
            I build{' '}
            <span
              ref={wordRef}
              className="text-gradient inline-block min-w-[9ch] font-mono font-semibold"
            >
              {ROTATING[0]}
            </span>
            <br className="sm:hidden" /> that ship to real users.
          </p>

          <p className="hero-desc mt-6 max-w-xl text-base leading-relaxed text-slate-400 light:text-slate-600 md:text-lg">
            {HERO.intro}
          </p>

          <div className="hero-cta mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="magnetic group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_40px_rgb(var(--accent)/0.35)] transition-[scale] active:scale-[0.97] light:bg-slate-900 light:text-white"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Start a project</span>
              <ArrowRight size={16} className="relative transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={resumeFile}
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-[scale,border-color,background-color] hover:border-cyan-400/50 hover:bg-cyan-400/5 active:scale-[0.97] light:border-slate-300 light:bg-white light:text-slate-900"
            >
              View resume
              <FileText size={16} />
            </a>
          </div>
        </div>

        <div className="hero-console relative min-w-0">
          <div className="absolute -inset-8 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgb(var(--accent)/0.18),transparent)] blur-2xl" />
          <AgentConsole />
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="hero-scroll absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-medium tracking-[0.3em] text-slate-500 uppercase md:flex"
      >
        Scroll
        <span className="relative h-10 w-[1px] overflow-hidden bg-white/10 light:bg-slate-300">
          <span className="scroll-line absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-cyan-400" />
        </span>
      </a>
    </section>
  );
}

export default Hero;
