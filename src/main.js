import '@fontsource-variable/newsreader/index.css';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/inter-tight/index.css';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import '@fontsource/mrs-saint-delafield/400.css';

import './styles/main.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { initHero } from './modules/heroRing.js';
import { initDoorAbout } from './modules/doorAbout.js';
import { initWorkStudio } from './modules/workStudio.js';
import { initCoreProjects } from './modules/coreProjects.js';
import { initSkillsPhysics } from './modules/skillsPhysics.js';
import { initJourneyDial } from './modules/journeyDial.js';
import { initRecognition } from './modules/recognition.js';
import { initContact } from './modules/contact.js';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;
if (!reducedMotion) {
  lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

const scrollToY = (y) => {
  if (lenis) {
    lenis.scrollTo(y, { duration: 1.2 });
  } else {
    window.scrollTo({ top: y, behavior: reducedMotion ? 'auto' : 'smooth' });
  }
};

const scrollToProgress = (st, progress) => {
  if (!st) return;
  const targetY = st.start + (st.end - st.start) * progress;
  scrollToY(targetY);
};

// Initialize sections
initHero({ reducedMotion });
const doorST = initDoorAbout({ reducedMotion });
const workST = initWorkStudio({ reducedMotion });
const projectsST = initCoreProjects({ reducedMotion, scrollToProgress });
const skillsST = initSkillsPhysics({ reducedMotion });
const journeyST = initJourneyDial({ reducedMotion });
const recognitionST = initRecognition({ reducedMotion });
initContact({ lenis, scrollToTop: () => scrollToY(0) });

// Curved Rise & Underlying Section Sink/Darken Transitions
if (!reducedMotion) {
  const transitions = [
    { rising: '#why-door', prevContent: '#hero .hero__content, #hero .hero__portrait-wrap, #hero .hero__canvas' },
    { rising: '#work', prevSection: '#door-stage' },
    { rising: '#projects', prevSection: '#work-stage' },
    { rising: '#skills', prevSection: '#projects-stage' },
    { rising: '#journey', prevSection: '#skills-stage' },
    { rising: '#recognition', prevSection: '#journey-stage' },
    { rising: '#contact', prevSection: '#recognition-stage' },
  ];

  transitions.forEach(({ rising, prevContent, prevSection }) => {
    const risingEl = document.querySelector(rising);
    const target = prevSection
      ? document.querySelector(prevSection)
      : document.querySelector('#hero');
    if (!risingEl || !target) return;

    let overlay = target.querySelector('.sink-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'sink-overlay';
      target.appendChild(overlay);
    }

    const scaleEl = prevContent ? document.querySelectorAll(prevContent) : target;

    gsap.timeline({
      scrollTrigger: {
        trigger: risingEl,
        start: 'top 100%',
        end: 'top top',
        scrub: true,
      },
    })
      .to(scaleEl, { scale: 0.92, transformOrigin: 'center center', ease: 'none' }, 0)
      .to(overlay, { opacity: 0.45, ease: 'none' }, 0);
  });
}

// Navigation jump points inside pinned sections
const navTargets = {
  hero: () => 0,
  about: () => (doorST ? doorST.start + (doorST.end - doorST.start) * 0.56 : document.getElementById('about')?.offsetTop || 0),
  work: () => (workST ? workST.start + 8 : document.getElementById('work')?.offsetTop || 0),
  projects: () => (projectsST ? projectsST.start + 8 : document.getElementById('projects')?.offsetTop || 0),
  skills: () => (skillsST ? skillsST.start + 8 : document.getElementById('skills')?.offsetTop || 0),
  journey: () => (journeyST ? journeyST.start + 8 : document.getElementById('journey')?.offsetTop || 0),
  contact: () => document.getElementById('contact')?.offsetTop || document.body.scrollHeight,
};

const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');

const closeDrawer = () => {
  mobileDrawer?.classList.remove('is-open');
  mobileDrawer?.setAttribute('aria-hidden', 'true');
  mobileBtn?.setAttribute('aria-expanded', 'false');
};

mobileBtn?.addEventListener('click', () => {
  const open = !mobileDrawer?.classList.contains('is-open');
  mobileDrawer?.classList.toggle('is-open', open);
  mobileDrawer?.setAttribute('aria-hidden', String(!open));
  mobileBtn.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('[data-nav]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const key = link.getAttribute('data-nav');
    if (key && navTargets[key]) {
      e.preventDefault();
      closeDrawer();
      scrollToY(navTargets[key]());
    }
  });
});

document.getElementById('hero-cta')?.addEventListener('click', () => {
  scrollToY(navTargets.work());
});

// Active nav highlight
const navLinks = [...document.querySelectorAll('.topbar__nav a')];
const sectionMap = [
  { id: 'why-door', nav: 'about' },
  { id: 'work', nav: 'work' },
  { id: 'projects', nav: 'projects' },
  { id: 'skills', nav: 'skills' },
  { id: 'journey', nav: 'journey' },
  { id: 'contact', nav: 'contact' },
];

sectionMap.forEach(({ id, nav }) => {
  const el = document.getElementById(id);
  if (!el) return;
  ScrollTrigger.create({
    trigger: el,
    start: 'top center',
    end: 'bottom center',
    onToggle: (self) => {
      if (self.isActive) {
        navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === nav));
      }
    },
  });
});

window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});
