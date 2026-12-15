import dayjs from 'dayjs';

import { HERO } from '../data/portfolioData';

function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] light:border-slate-200">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <p>
          © {dayjs().year()} {HERO.title}. Designed and built by hand.
        </p>
        <a href="#home" className="w-fit transition-colors hover:text-cyan-300">
          Back to top ↑
        </a>
      </div>
      <p
        aria-hidden="true"
        className="footer-word font-display pointer-events-none bg-gradient-to-b from-white/[0.14] to-white/[0.03] bg-clip-text px-6 pt-2 pb-40 text-center sm:pb-[0.2em] text-[20vw] leading-[1.15] font-bold tracking-tighter text-transparent select-none [-webkit-text-stroke:1px_rgb(var(--accent)/0.25)] light:from-slate-900/[0.12] light:to-slate-900/[0.03] xl:text-[17rem]"
      >
        {HERO.title.split(' ')[0]}
      </p>
    </footer>
  );
}

export default Footer;
