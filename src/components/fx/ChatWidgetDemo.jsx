import { useEffect, useState } from 'react';

import { FileText, Globe, Pause, Play, Sparkles } from 'lucide-react';

const CONVERSATIONS = [
  {
    question: 'Do you ship to Finland?',
    sources: [
      { icon: FileText, label: 'shipping.pdf' },
      { icon: Globe, label: '/delivery' },
    ],
    answer: 'Yes! Orders to Finland arrive in 2 to 4 business days, and shipping is free over €50.',
  },
  {
    question: 'Can I change my plan later?',
    sources: [
      { icon: Globe, label: '/pricing' },
      { icon: FileText, label: 'terms.pdf' },
    ],
    answer: 'Anytime. Upgrades apply instantly and downgrades take effect at the next billing date.',
  },
];

// phases: 0 asking, 1 searching, 2 sources, 3 streaming, 4 hold
const PHASE_MS = [700, 900, 800, 0, 2600];
const CHAR_MS = 24;

function ChatWidgetDemo() {
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [convo, setConvo] = useState(0);
  const [phase, setPhase] = useState(reduce ? 4 : 0);
  const [typed, setTyped] = useState(reduce ? 999 : 0);
  const [paused, setPaused] = useState(false);
  const c = CONVERSATIONS[convo];

  useEffect(() => {
    if (reduce || paused) return undefined;
    let t;
    if (phase === 3) {
      if (typed < c.answer.length) t = setTimeout(() => setTyped(n => n + 2), CHAR_MS);
      else t = setTimeout(() => setPhase(4), 50);
    } else if (phase === 4) {
      t = setTimeout(() => {
        setConvo(i => (i + 1) % CONVERSATIONS.length);
        setTyped(0);
        setPhase(0);
      }, PHASE_MS[4]);
    } else {
      t = setTimeout(() => setPhase(p => p + 1), PHASE_MS[phase]);
    }
    return () => clearTimeout(t);
  }, [reduce, paused, phase, typed, c.answer.length]);

  return (
    <div className="w-[290px] overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020]/95 shadow-[0_30px_80px_-20px_rgb(var(--accent)/0.45)] backdrop-blur-xl light:border-slate-200 light:bg-white/95">
      {/* Widget header */}
      <div className="flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-white">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
          <Sparkles size={15} />
        </span>
        <div className="leading-tight">
          <p className="text-[13px] font-semibold">Store assistant</p>
          <p className="flex items-center gap-1.5 text-[10px] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Online · trained on your docs
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused(p => !p)}
          aria-label={paused ? 'Play chatbot demo' : 'Pause chatbot demo'}
          className="ml-auto flex h-7 w-7 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/15 hover:text-white"
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
        </button>
      </div>

      <div className="flex min-h-[220px] flex-col gap-3 p-4 text-[12.5px]">
        {/* User bubble */}
        <div
          key={`q-${convo}`}
          className="ml-auto max-w-[85%] animate-[bubble-in_0.4s_var(--ease-out)] rounded-2xl rounded-br-md bg-blue-600 px-3 py-2 text-white"
        >
          {c.question}
        </div>

        {/* Retrieval */}
        {phase >= 1 && (
          <div className="flex animate-[bubble-in_0.4s_var(--ease-out)] items-center gap-2 font-mono text-[10.5px] text-slate-400 light:text-slate-500">
            {phase === 1 ? (
              <span className="h-3 w-3 animate-spin rounded-full border border-cyan-400 border-t-transparent" />
            ) : (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            )}
            {phase === 1 ? 'Searching knowledge base…' : 'Found in'}
            {phase >= 2 &&
              c.sources.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex animate-[bubble-in_0.4s_var(--ease-out)] items-center gap-1 rounded-md border border-cyan-400/25 bg-cyan-400/10 px-1.5 py-0.5 text-cyan-200 light:text-cyan-700"
                >
                  <Icon size={10} />
                  {label}
                </span>
              ))}
          </div>
        )}

        {/* Bot answer, streamed */}
        {phase >= 3 && (
          <div className="max-w-[90%] animate-[bubble-in_0.4s_var(--ease-out)] rounded-2xl rounded-bl-md bg-white/[0.06] px-3 py-2 leading-relaxed text-slate-100 light:bg-slate-100 light:text-slate-800">
            {c.answer.slice(0, typed)}
            {phase === 3 && <span className="caret ml-0.5 inline-block h-3 w-[2px] translate-y-0.5 bg-cyan-400" />}
          </div>
        )}

        {phase === 0 && (
          <div className="flex gap-1 pl-1" aria-hidden="true">
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-500"
                style={{ animationDelay: `${i * 0.12}s` }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mx-4 mb-4 flex items-center rounded-full border border-white/10 px-3 py-2 text-[11px] text-slate-500 light:border-slate-200">
        Ask anything…
      </div>
    </div>
  );
}

export default ChatWidgetDemo;
