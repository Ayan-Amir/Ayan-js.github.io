import { useLayoutEffect, useRef, useState } from 'react';

import gsap from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

import About from '../../components/About';
import Certifications from '../../components/Certifications';
import ChatBot from '../../components/ChatBot';
import Contact from '../../components/Contact';
import CustomCursor from '../../components/CustomCursor';
import Experience from '../../components/Experience';
import Footer from '../../components/Footer';
import Hero from '../../components/Hero';
import Navigation from '../../components/Navigation';
import Projects from '../../components/Projects';
import Recommendations from '../../components/Recommendations';
import ScrollToTop from '../../components/ScrollToTop';
import Skills from '../../components/Skills';
import TechMarquee from '../../components/TechMarquee';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);

const MOTION_OK = '(prefers-reduced-motion: no-preference)';
const FINE_POINTER = '(hover: hover) and (pointer: fine)';

function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const component = useRef(null);
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const certificationsRef = useRef(null);
  const recommendationsRef = useRef(null);
  const contactRef = useRef(null);
  const cursorRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(component);

    /* ---------- Scroll and entrance motion ---------- */
    mm.add(MOTION_OK, () => {
      // Hero entrance: the name rises letter by letter out of a mask
      const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      gsap.from('.nav-bar', { y: -40, opacity: 0, duration: 1, delay: 0.2, ease: 'expo.out', clearProps: 'all' });

      SplitText.create('.hero-title', {
        type: 'chars',
        mask: 'chars',
        autoSplit: true,
        onSplit: self =>
          heroTl.from(self.chars, { yPercent: 110, duration: 1.2, stagger: 0.035 }, 0.1),
      });

      heroTl
        .from('.hero-badge', { y: 16, opacity: 0, duration: 0.9 }, 0)
        .from('.hero-role', { y: 24, opacity: 0, duration: 1 }, 0.55)
        .from('.hero-desc', { y: 24, opacity: 0, duration: 1 }, 0.65)
        .from('.hero-cta > *', { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 0.75)
        .from(
          '.hero-console',
          { y: 60, opacity: 0, scale: 0.94, filter: 'blur(12px)', duration: 1.6, clearProps: 'filter' },
          0.4,
        )
        .from('.hero-scroll', { opacity: 0, duration: 1 }, 1.2);

      // Scroll cue line
      gsap.fromTo('.scroll-line', { yPercent: -100 }, { yPercent: 200, duration: 1.6, repeat: -1, ease: 'power2.inOut' });

      // Slow breathing aurora
      gsap.to('.hero-aurora', {
        scale: 1.15,
        xPercent: i => (i % 2 ? -8 : 8),
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 1.5,
      });

      // Hero recedes as you leave it
      gsap.to('.hero-console', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
      });

      // Statement: words light up in reading order
      gsap.fromTo(
        '.statement-word',
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
        },
      );

      // Section headings: eyebrow, then lines rising from a mask
      gsap.utils.toArray('.section-title').forEach(title => {
        const wrap = title.parentElement;
        SplitText.create(title, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          onSplit: self =>
            gsap
              .timeline({ scrollTrigger: { trigger: wrap, start: 'top 85%', once: true } })
              .from(wrap.querySelector('.section-eyebrow'), { y: 12, opacity: 0, duration: 0.7, ease: 'expo.out' })
              .from(self.lines, { yPercent: 105, duration: 1.1, stagger: 0.1, ease: 'expo.out' }, 0.1)
              .from(wrap.querySelector('.section-intro'), { y: 16, opacity: 0, duration: 0.9, ease: 'expo.out' }, 0.35),
        });
      });

      // Experience timeline draws itself, dots pop as the line reaches them
      gsap.fromTo(
        '.timeline-progress',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } },
      );
      gsap.utils.toArray('.timeline-dot').forEach(dot => {
        gsap.from(dot, {
          scale: 0,
          duration: 0.7,
          ease: 'back.out(2.5)',
          scrollTrigger: { trigger: dot, start: 'top 70%', once: true },
        });
      });

      // Cards rise in small batches as they arrive
      ScrollTrigger.batch('.reveal-card, .project-card', {
        start: 'top 90%',
        once: true,
        onEnter: batch =>
          gsap.from(batch, {
            y: 48,
            opacity: 0,
            scale: 0.97,
            duration: 1.1,
            stagger: 0.09,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
          }),
      });

      // Project screenshots wipe open
      gsap.utils.toArray('.project-media').forEach(media => {
        gsap.from(media, {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.4,
          ease: 'expo.inOut',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: media, start: 'top 88%', once: true },
        });
      });

      // Featured project: highlights stagger in, then the live widget pops over the screenshot
      gsap
        .timeline({ scrollTrigger: { trigger: '.featured-frame', start: 'top 80%', once: true } })
        .from('.featured-point', { y: 20, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'expo.out' })
        .from(
          '.featured-widget',
          { y: 60, opacity: 0, scale: 0.9, duration: 1.2, ease: 'expo.out', clearProps: 'transform,opacity' },
          0.3,
        );

      // Numbers count up
      gsap.utils.toArray('.count-up').forEach(el => {
        const value = Number(el.dataset.value);
        const obj = { v: 0 };
        el.textContent = '0';
        gsap.to(obj, {
          v: value,
          duration: 1.8,
          ease: 'power3.out',
          onUpdate: () => {
            el.textContent = Math.round(obj.v);
          },
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });

      // AI orbit nodes pop onto the ring
      gsap.from('.orbit-node', {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: '#technologies', start: 'top 60%', once: true },
      });

      // Contact headline
      // (lines are masked in markup: splitting the gradient text would break its clip)
      gsap.from('.contact-line', {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.contact-panel', start: 'top 75%', once: true },
      });

      // Footer wordmark fades up once (never clipped by a scroll offset)
      gsap.from('.footer-word', {
        opacity: 0,
        y: 30,
        duration: 1.4,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: 'footer', start: 'top 95%', once: true },
      });
    });

    /* ---------- Pointer effects (mouse / trackpad only) ---------- */
    mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
      const root = document.documentElement;
      const cursor = cursorRef.current;
      const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
      const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });

      const onMove = e => {
        root.classList.add('has-cursor');
        xTo(e.clientX);
        yTo(e.clientY);
        cursor.classList.toggle('is-active', !!e.target.closest('a, button, .orbit-node'));

        const card = e.target.closest('.spotlight');
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
        }
      };
      const onLeave = () => root.classList.remove('has-cursor');

      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);

      // Magnetic buttons lean toward the pointer
      const cleanups = gsap.utils.toArray('.magnetic').map(el => {
        const mx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
        const my = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
        const move = e => {
          const r = el.getBoundingClientRect();
          mx((e.clientX - (r.left + r.width / 2)) * 0.3);
          my((e.clientY - (r.top + r.height / 2)) * 0.4);
        };
        const leave = () => {
          mx(0);
          my(0);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
        };
      });

      return () => {
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerleave', onLeave);
        root.classList.remove('has-cursor');
        cleanups.forEach(fn => fn());
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      className="relative min-h-screen overflow-x-clip bg-[#05070d] text-slate-50 light:bg-slate-50 light:text-slate-900"
      ref={component}
    >
      <div className="noise" aria-hidden="true" />

      <Navigation />
      <main>
        <Hero heroRef={heroRef} />
        <TechMarquee />
        <About aboutRef={aboutRef} />
        <Experience />
        <Projects projectsRef={projectsRef} />
        <Skills skillsRef={skillsRef} />
        <Certifications certificationsRef={certificationsRef} />
        <Recommendations recommendationsRef={recommendationsRef} />
        <Contact contactRef={contactRef} />
      </main>
      <Footer />
      <ScrollToTop hidden={isChatOpen} />
      <ChatBot isOpen={isChatOpen} onOpenChange={setIsChatOpen} />
      <CustomCursor cursorRef={cursorRef} />
    </div>
  );
}

export default Home;
