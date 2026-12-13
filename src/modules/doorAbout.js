import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DOOR_COUNTERS, PROFILE } from '../data/portfolioData.js';

export function initDoorAbout({ reducedMotion }) {
  const bioEl = document.getElementById('about-bio');
  const factsEl = document.getElementById('about-facts');
  const countersEl = document.getElementById('arch-counters');

  if (bioEl) bioEl.textContent = PROFILE.aboutBio;

  if (factsEl) {
    factsEl.innerHTML = PROFILE.facts
      .map((f) => `<div><dt>${f.label}</dt><dd>${f.value}</dd></div>`)
      .join('');
  }

  if (countersEl) {
    countersEl.innerHTML = DOOR_COUNTERS.map(
      (c, i) => `
      <div class="arch-counter arch-counter--${c.position}" data-counter-idx="${i}">
        <span class="arch-counter__num" data-target="${c.target}" data-suffix="${c.suffix}">
          ${reducedMotion ? `${c.target}${c.suffix}` : `0${c.suffix}`}
        </span>
        <span class="arch-counter__cap">${c.caption}</span>
        <span class="arch-counter__line"></span>
      </div>
    `
    ).join('');
  }

  if (reducedMotion) return null;

  const doorStage = document.getElementById('door-stage');
  const doorAssembly = document.getElementById('door-assembly');
  const archFrame = document.getElementById('arch-frame');
  const leafLeft = document.querySelector('.arch-leaf--left');
  const leafRight = document.querySelector('.arch-leaf--right');
  const innerCopy = document.getElementById('arch-inner-copy');
  const hint = document.getElementById('door-hint');
  const aboutPanel = document.getElementById('about');
  const counterNums = countersEl ? [...countersEl.querySelectorAll('.arch-counter__num')] : [];
  const counterLines = countersEl ? [...countersEl.querySelectorAll('.arch-counter__line')] : [];
  const counterBlocks = countersEl ? [...countersEl.querySelectorAll('.arch-counter')] : [];

  const counterState = DOOR_COUNTERS.map(() => ({ val: 0 }));

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#why-door',
      start: 'top top',
      end: '+=500%',
      pin: doorStage,
      scrub: 0.75,
      anticipatePin: 1,
    },
  });

  // Phase 1 (0 -> 0.22): Full panel -> shrinks into tall rounded arch, lines draw, counters count from 0
  tl.fromTo(
    archFrame,
    { scale: 1.55, borderRadius: '0px' },
    { scale: 1, borderRadius: '999px 999px 12px 12px', duration: 0.2, ease: 'power2.out' },
    0
  )
    .fromTo(
      counterBlocks,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.14, stagger: 0.02 },
      0.06
    )
    .fromTo(
      counterLines,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.14, stagger: 0.02 },
      0.08
    );

  DOOR_COUNTERS.forEach((c, idx) => {
    tl.to(
      counterState[idx],
      {
        val: c.target,
        duration: 0.18,
        ease: 'power1.out',
        onUpdate: () => {
          if (counterNums[idx]) {
            counterNums[idx].textContent = `${Math.round(counterState[idx].val)}${c.suffix}`;
          }
        },
      },
      0.07
    );
  });

  // Phase 2 (0.24 -> 0.45): Hint fades, inner copy fades, 3D leaves swing open and darken, camera walks in
  tl.to(hint, { opacity: 0, duration: 0.05 }, 0.24)
    .to(innerCopy, { opacity: 0, scale: 0.94, duration: 0.08 }, 0.25)
    .to(counterBlocks, { opacity: 0, duration: 0.08 }, 0.27)
    .to(
      leafLeft,
      { rotateY: -102, filter: 'brightness(0.45)', duration: 0.18, ease: 'power2.inOut' },
      0.27
    )
    .to(
      leafRight,
      { rotateY: 102, filter: 'brightness(0.45)', duration: 0.18, ease: 'power2.inOut' },
      0.27
    )
    .to(
      doorAssembly,
      { scale: 3.4, opacity: 0, duration: 0.18, ease: 'power2.in' },
      0.32
    )
    .fromTo(
      aboutPanel,
      { opacity: 0, scale: 0.94, pointerEvents: 'none' },
      { opacity: 1, scale: 1, pointerEvents: 'auto', duration: 0.16, ease: 'power2.out' },
      0.34
    );

  // Phase 3 (0.50 -> 0.72): Hold About readable while scrolled
  tl.to({}, { duration: 0.22 }, 0.5);

  // Phase 4 (0.72 -> 1.0): Exit: About shrinks back, leaves swing closed, fades into dark as Work rises
  tl.to(
    aboutPanel,
    { opacity: 0, scale: 0.93, pointerEvents: 'none', duration: 0.13, ease: 'power2.in' },
    0.72
  )
    .to(
      doorAssembly,
      { scale: 1, opacity: 1, duration: 0.14, ease: 'power2.out' },
      0.74
    )
    .to(
      leafLeft,
      { rotateY: 0, filter: 'brightness(1)', duration: 0.14, ease: 'power2.inOut' },
      0.78
    )
    .to(
      leafRight,
      { rotateY: 0, filter: 'brightness(1)', duration: 0.14, ease: 'power2.inOut' },
      0.78
    )
    .to(
      doorStage,
      { backgroundColor: '#07080c', duration: 0.12 },
      0.88
    )
    .to(
      [doorAssembly, '.door-watermark', '.door-bg-grid'],
      { opacity: 0, duration: 0.1 },
      0.89
    );

  return tl.scrollTrigger;
}
