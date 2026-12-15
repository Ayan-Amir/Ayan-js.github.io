import { SKILLS } from '../data/portfolioData';

const ITEMS = SKILLS.flatMap(group => group.items);

function TechMarquee() {
  const row = (hidden = false) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {ITEMS.map(item => (
        <li
          key={item}
          className="flex items-center gap-10 font-display text-lg font-medium whitespace-nowrap text-slate-500 transition-colors hover:text-white light:text-slate-400 light:hover:text-slate-900"
        >
          {item}
          <span className="h-1 w-1 rounded-full bg-cyan-400/60" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee-track marquee-mask relative overflow-hidden border-y border-white/[0.06] py-6 light:border-slate-200">
      <div className="animate-marquee flex w-max">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}

export default TechMarquee;
