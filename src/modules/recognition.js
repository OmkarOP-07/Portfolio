import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData.js';

export function initRecognition({ reducedMotion }) {
  const numEl = document.getElementById('ach-number');
  const capEl = document.getElementById('ach-caption');
  const subEl = document.getElementById('ach-sub');
  const barEl = document.getElementById('ach-bar-fill');
  const counterEl = document.getElementById('ach-counter');
  const certListEl = document.getElementById('cert-list');
  const certCounterEl = document.getElementById('cert-counter');
  const stage = document.getElementById('recognition-stage');

  if (!numEl || !certListEl) return null;

  certListEl.innerHTML = CERTIFICATIONS.map(
    (c, i) => `
    <li class="cert-row ${reducedMotion ? 'is-visible' : ''} ${reducedMotion && i === CERTIFICATIONS.length - 1 ? 'is-newest' : ''}">
      <span class="cert-row__num">0${i + 1}</span>
      <span class="cert-row__name">${c.name}</span>
      <span class="cert-row__issuer">${c.issuer}</span>
    </li>
  `
  ).join('');

  const certRows = [...certListEl.querySelectorAll('.cert-row')];
  let currentAch = -1;
  let currentCertCount = -1;
  let countTween = null;

  const setAchievement = (idx, animate = true) => {
    const a = ACHIEVEMENTS[idx];
    if (!a || idx === currentAch) return;
    currentAch = idx;

    if (capEl) capEl.textContent = a.caption;
    if (subEl) subEl.textContent = a.sub;
    if (barEl) barEl.style.width = `${((idx + 1) / ACHIEVEMENTS.length) * 100}%`;
    if (counterEl) {
      counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(ACHIEVEMENTS.length).padStart(2, '0')} · Achievements`;
    }

    if (!animate || reducedMotion) {
      numEl.textContent = a.display;
      return;
    }

    if (countTween) countTween.kill();
    const state = { v: 0 };
    gsap.fromTo(
      numEl,
      { yPercent: 60, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
    );
    countTween = gsap.to(state, {
      v: a.numeric,
      duration: 0.55,
      ease: 'power2.out',
      onUpdate: () => {
        const formatted = a.decimals > 0 ? state.v.toFixed(a.decimals) : String(Math.round(state.v));
        numEl.textContent = `${formatted}${a.suffix}`;
      },
      onComplete: () => {
        numEl.textContent = a.display;
      },
    });
  };

  const setCertsRevealed = (count) => {
    if (count === currentCertCount) return;
    currentCertCount = count;
    certRows.forEach((row, i) => {
      const visible = i < count;
      row.classList.toggle('is-visible', visible);
      row.classList.toggle('is-newest', visible && i === count - 1);
    });
    if (certCounterEl) {
      certCounterEl.textContent = `${count} / ${CERTIFICATIONS.length}`;
    }
  };

  setAchievement(0, false);
  setCertsRevealed(reducedMotion ? CERTIFICATIONS.length : 1);

  if (reducedMotion) return null;

  const st = ScrollTrigger.create({
    trigger: '#recognition',
    start: 'top top',
    end: `+=${ACHIEVEMENTS.length * 65}%`,
    pin: stage,
    scrub: 0.5,
    anticipatePin: 1,
    onUpdate: (self) => {
      const p = Math.min(0.9999, Math.max(0, self.progress));
      const achIdx = Math.floor(p * ACHIEVEMENTS.length);
      setAchievement(achIdx, true);

      const certCount = Math.min(
        CERTIFICATIONS.length,
        Math.max(1, Math.ceil((p + 0.05) * CERTIFICATIONS.length))
      );
      setCertsRevealed(certCount);
    },
  });

  return st;
}
