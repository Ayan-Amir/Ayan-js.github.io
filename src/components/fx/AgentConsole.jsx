import { useEffect, useRef, useState } from 'react';

import { Check, Pause, Play, Sparkles } from 'lucide-react';

const RUNS = [
  {
    prompt: 'Which plan includes live chat streaming?',
    steps: [
      { tool: 'retrieve', detail: 'vector_search(k=5) · pricing docs', meta: '5 chunks' },
      { tool: 'rerank', detail: 'cross-encoder · top 3', meta: '0.91' },
      { tool: 'mcp', detail: 'billing.get_plans()', meta: '200 OK' },
    ],
    answer: 'Streaming over SSE ships on the Pro plan and up. Want me to start a trial?',
  },
  {
    prompt: 'Summarise last week’s campaign performance.',
    steps: [
      { tool: 'sql', detail: 'SELECT … FROM ad_metrics WHERE week = 49', meta: '1.2k rows' },
      { tool: 'chart', detail: 'render(type="area", series=3)', meta: 'done' },
      { tool: 'agent', detail: 'summarise(tone="exec")', meta: '3 bullets' },
    ],
    answer: 'CTR is up on search while social spend flattened. Shift budget toward the top two ad groups.',
  },
];

const STEP_MS = 650;
const CHAR_MS = 22;
const HOLD_MS = 2800;

function AgentConsole() {
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [runIndex, setRunIndex] = useState(0);
  const [stepCount, setStepCount] = useState(reduce ? 3 : 0);
  const [typed, setTyped] = useState(reduce ? RUNS[0].answer.length : 0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(0);

  const run = RUNS[runIndex];
  const stepsDone = stepCount >= run.steps.length;
  const answerDone = typed >= run.answer.length;

  useEffect(() => {
    if (reduce || paused) return undefined;

    if (!stepsDone) {
      timer.current = setTimeout(() => setStepCount(c => c + 1), STEP_MS);
    } else if (!answerDone) {
      timer.current = setTimeout(() => setTyped(t => t + 2), CHAR_MS);
    } else {
      timer.current = setTimeout(() => {
        setRunIndex(i => (i + 1) % RUNS.length);
        setStepCount(0);
        setTyped(0);
      }, HOLD_MS);
    }
    return () => clearTimeout(timer.current);
  }, [reduce, paused, stepsDone, answerDone, stepCount, typed]);

  return (
    <div className="agent-console glass beam-border relative w-full overflow-hidden rounded-2xl bg-slate-950/70 font-mono text-[12.5px] shadow-2xl shadow-cyan-500/10 light:bg-white/90 light:shadow-slate-300/60">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3 light:border-slate-200">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-[11px] text-slate-500">agent.run · production</span>
        </div>
        <button
          type="button"
          onClick={() => setPaused(p => !p)}
          aria-label={paused ? 'Play agent demo' : 'Pause agent demo'}
          className="flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-white/5 hover:text-cyan-300 light:hover:bg-slate-100 light:hover:text-cyan-700"
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>

      <div className="min-h-[300px] space-y-3 p-5" aria-live="off">
        <div className="flex gap-2">
          <span className="text-emerald-400 light:text-emerald-600">user ›</span>
          <span className="text-slate-200 light:text-slate-800">{run.prompt}</span>
        </div>

        <div className="space-y-2 border-l border-white/10 pl-4 light:border-slate-200">
          {run.steps.map((step, i) => {
            const state = i < stepCount ? 'done' : i === stepCount && !reduce ? 'running' : 'idle';
            return (
              <div
                key={`${runIndex}-${step.tool}`}
                className={`flex items-center gap-3 transition-all duration-500 ${
                  state === 'idle' ? 'translate-y-1 opacity-0' : 'translate-y-0 opacity-100'
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                    state === 'done'
                      ? 'bg-emerald-400/15 text-emerald-400 light:text-emerald-600'
                      : 'border border-cyan-400/60 border-t-transparent animate-spin'
                  }`}
                >
                  {state === 'done' && <Check size={10} strokeWidth={3} />}
                </span>
                <span className="rounded bg-cyan-400/10 px-1.5 py-0.5 text-[11px] text-cyan-300 light:text-cyan-700">
                  {step.tool}
                </span>
                <span className="truncate text-slate-400 light:text-slate-600">{step.detail}</span>
                <span className="ml-auto shrink-0 text-[11px] text-slate-500">{state === 'done' ? step.meta : '…'}</span>
              </div>
            );
          })}
        </div>

        <div
          className={`rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-opacity duration-500 light:border-slate-200 light:bg-slate-50 ${
            stepsDone ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="mb-2 flex items-center gap-2 text-[11px] text-slate-500">
            <Sparkles size={12} className="text-cyan-400" />
            assistant
          </div>
          <p className="font-sans text-[14px] leading-relaxed text-slate-100 light:text-slate-800">
            {run.answer.slice(0, typed)}
            {stepsDone && !answerDone && <span className="caret ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-cyan-400" />}
          </p>
        </div>
      </div>
    </div>
  );
}

export default AgentConsole;
