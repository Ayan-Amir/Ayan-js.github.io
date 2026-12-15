import { useLayoutEffect, useRef, useState } from 'react';

import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

import SectionHeading from './SectionHeading';
import { RECOMMENDATIONS } from '../data/portfolioData';

function getInitials(name) {
  return name
    .split(' ')
    .map(part => part[0])
    .join('');
}

function Recommendations({ recommendationsRef }) {
  const [index, setIndex] = useState(0);
  const direction = useRef(1);
  const bodyRef = useRef(null);
  const firstRender = useRef(true);
  const total = RECOMMENDATIONS.length;
  const current = RECOMMENDATIONS[index];

  const go = step => {
    direction.current = step;
    setIndex(i => (i + step + total) % total);
  };

  // Words of the new quote rise in from a soft blur
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return undefined;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.rec-word', {
        opacity: 0,
        y: 14,
        filter: 'blur(6px)',
        stagger: 0.012,
        duration: 0.6,
        ease: 'power3.out',
      });
      gsap.from('.rec-meta', { opacity: 0, x: 20 * direction.current, duration: 0.6, ease: 'power3.out' });
    }, bodyRef);
    return () => ctx.revert();
  }, [index]);

  return (
    <section id="recommendations" ref={recommendationsRef} className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Recommendations" title="What teammates say." />

        <div
          ref={bodyRef}
          className="reveal-card spotlight glass relative mt-14 overflow-hidden rounded-3xl p-8 md:p-14"
        >
          <Quote size={120} className="pointer-events-none absolute -top-4 right-6 text-cyan-400/[0.07]" />

          <blockquote className="font-display min-h-[340px] text-2xl leading-snug font-medium text-white sm:min-h-[240px] md:min-h-[200px] md:text-3xl light:text-slate-900">
            {current.quote.split(' ').map((w, i) => (
              <span key={`${index}-${i}`} className="rec-word inline-block">
                {w}&nbsp;
              </span>
            ))}
          </blockquote>

          <div className="mt-10 flex flex-col gap-8 border-t border-white/[0.06] pt-8 md:flex-row md:items-center md:justify-between light:border-slate-200">
            <a
              href={current.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rec-meta group flex w-fit items-center gap-4"
            >
              {current.photo ? (
                <img
                  src={current.photo}
                  alt={current.name}
                  className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-cyan-400/30 transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-sm font-bold text-slate-950">
                  {getInitials(current.name)}
                </div>
              )}
              <div>
                <p className="font-semibold text-white transition-colors group-hover:text-cyan-300 light:text-slate-900">
                  {current.name}
                </p>
                <p className="text-sm text-slate-400 light:text-slate-600">{current.role}</p>
                <p className="mt-1 font-mono text-[11px] text-slate-500">{current.date}</p>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <div className="flex gap-1.5" aria-hidden="true">
                {RECOMMENDATIONS.map((r, i) => (
                  <span
                    key={r.id}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === index ? 'w-8 bg-cyan-400' : 'w-2 bg-white/15 light:bg-slate-300'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-xs text-slate-500">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous recommendation"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-all hover:border-cyan-400/50 hover:text-cyan-300 active:scale-90 light:border-slate-300 light:text-slate-600"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next recommendation"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-950 transition-all hover:-translate-y-px active:scale-90 light:bg-slate-900 light:text-white"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Recommendations;
