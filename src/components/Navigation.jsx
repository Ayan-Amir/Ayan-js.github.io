import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import gsap from 'gsap';
import { Menu, X } from 'lucide-react';

import ThemeToggle from './ThemeToggle';
import resumeFile from '../assets/resume/Ayyan_Resume .pdf';
import { NAV_LINKS } from '../data/portfolioData';

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const listRef = useRef(null);
  const pillRef = useRef(null);
  const progressRef = useRef(null);
  const menuRef = useRef(null);

  const closeMenu = () => setIsMenuOpen(false);

  // Scroll progress + compact header state
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Which section is in view
  useEffect(() => {
    const sections = NAV_LINKS.map(l => document.querySelector(l.href)).filter(Boolean);
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Slide the highlight pill under the active link
  useLayoutEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    if (!list || !pill) return;
    const link = list.querySelector(`a[href="${active}"]`);
    if (!link) {
      gsap.to(pill, { opacity: 0, duration: 0.25 });
      return;
    }
    const lr = list.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    gsap.to(pill, {
      x: r.left - lr.left,
      width: r.width,
      opacity: 1,
      duration: 0.5,
      ease: 'expo.out',
    });
  }, [active]);

  // Full-screen mobile menu entrance
  useLayoutEffect(() => {
    if (!isMenuOpen || !menuRef.current) return;
    gsap.fromTo(
      menuRef.current.querySelectorAll('.menu-item'),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.05, duration: 0.6, ease: 'expo.out' },
    );
  }, [isMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
  }, [isMenuOpen]);

  return (
    <header className="nav-bar fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={`glass-header relative mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full pr-2 pl-6 transition-shadow duration-500 ${
          scrolled ? 'shadow-[0_8px_40px_-12px_rgb(var(--accent)/0.35)]' : ''
        }`}
      >
        <a
          className="font-display text-lg font-bold tracking-tight transition-colors hover:text-cyan-400"
          href="#home"
          onClick={closeMenu}
        >
          Ayyan<span className="text-cyan-400">.</span>
          <span className="text-slate-500">ai</span>
        </a>

        <nav className="hidden lg:block" aria-label="Main">
          <ul ref={listRef} className="relative flex items-center gap-1">
            <span
              ref={pillRef}
              aria-hidden="true"
              className="absolute top-0 left-0 h-full rounded-full bg-white/[0.07] opacity-0 light:bg-slate-900/[0.06]"
            />
            {NAV_LINKS.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? 'true' : undefined}
                  className={`relative block rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    active === link.href
                      ? 'text-white light:text-slate-900'
                      : 'text-slate-400 hover:text-white light:text-slate-600 light:hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={resumeFile}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-slate-950 transition-transform hover:-translate-y-px active:scale-95 sm:inline-flex light:bg-slate-900 light:text-white"
          >
            Resume
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-colors hover:text-cyan-400 lg:hidden light:text-slate-700"
            onClick={() => setIsMenuOpen(open => !open)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Scroll progress */}
        <span className="pointer-events-none absolute inset-x-6 -bottom-px h-px overflow-hidden">
          <span
            ref={progressRef}
            className="block h-full origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400"
            style={{ transform: 'scaleX(0)' }}
          />
        </span>
      </div>

      {isMenuOpen && (
        <nav
          ref={menuRef}
          aria-label="Mobile"
          className="fixed inset-0 top-0 -z-10 flex flex-col justify-center bg-[#05070d]/95 px-8 backdrop-blur-2xl lg:hidden light:bg-slate-50/95"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link, i) => (
              <li key={link.label} className="menu-item">
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="group flex items-baseline gap-4 py-2 font-display text-4xl font-semibold text-slate-200 transition-colors hover:text-cyan-400 light:text-slate-800"
                >
                  <span className="font-mono text-xs text-slate-500">0{i + 1}</span>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="menu-item pt-6">
              <a
                href={resumeFile}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 light:bg-slate-900 light:text-white"
              >
                View resume
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Navigation;
