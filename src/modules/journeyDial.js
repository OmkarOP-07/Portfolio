import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_MILESTONES } from '../data/portfolioData.js';

export function initJourneyDial({ reducedMotion }) {
  const ticksG = document.getElementById('dial-ticks');
  const progressCircle = document.getElementById('dial-progress');
  const hand = document.getElementById('dial-hand');
  const centerYearEl = document.getElementById('journey-center-year');
  const periodEl = document.getElementById('journey-period');
  const titleEl = document.getElementById('journey-milestone-title');
  const placeEl = document.getElementById('journey-place');
  const descEl = document.getElementById('journey-desc');
  const dotsEl = document.getElementById('journey-dots');
  const detailEl = document.getElementById('journey-detail');
  const stage = document.getElementById('journey-stage');

  if (!ticksG || !progressCircle || !hand) return null;

  const startYear = 2021;
  const endYear = 2027;
  const years = endYear - startYear; // 6 spans -> 7 labels
  const totalTicks = years * 4;
  const cx = 210;
  const cy = 210;
  const rOuter = 168;
  const circumference = 2 * Math.PI * rOuter;

  progressCircle.style.strokeDasharray = `${circumference}`;
  progressCircle.style.strokeDashoffset = `${circumference}`;

  // Draw year + quarter ticks around 330° sweep (leaving clean gap or full 360° circle)
  let svgParts = '';
  for (let i = 0; i <= totalTicks; i++) {
    const isYear = i % 4 === 0;
    const frac = i / totalTicks;
    // Full 360 starting at top (-90 deg); skip final duplicate 2027 label overlap if 100%
    const deg = -90 + frac * 340;
    const rad = (deg * Math.PI) / 180;
    const r1 = rOuter - (isYear ? 12 : 6);
    const r2 = rOuter + (isYear ? 4 : 0);
    const x1 = cx + Math.cos(rad) * r1;
    const y1 = cy + Math.sin(rad) * r1;
    const x2 = cx + Math.cos(rad) * r2;
    const y2 = cy + Math.sin(rad) * r2;
    svgParts += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="dial-tick ${isYear ? 'dial-tick--year' : ''}" />`;

    if (isYear) {
      const yearNum = startYear + i / 4;
      const lr = rOuter + 24;
      const lx = cx + Math.cos(rad) * lr;
      const ly = cy + Math.sin(rad) * lr;
      svgParts += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" class="dial-year-label">${yearNum}</text>`;
    }
  }
  ticksG.innerHTML = svgParts;

  if (dotsEl) {
    dotsEl.innerHTML = JOURNEY_MILESTONES.map(
      (_, i) => `<span class="${i === 0 ? 'is-active' : ''}"></span>`
    ).join('');
  }
  const dotEls = dotsEl ? [...dotsEl.querySelectorAll('span')] : [];

  let activeIdx = -1;
  let activeDisplayYear = -1;
  const scrollStops = [0, 0.25, 0.43, 0.61, 0.77, 0.92];

  const setCenterYear = (yearNum) => {
    if (yearNum === activeDisplayYear) return;
    activeDisplayYear = yearNum;
    if (centerYearEl) centerYearEl.textContent = String(yearNum);
  };

  const renderMilestone = (idx, animate = false, syncYear = true) => {
    const m = JOURNEY_MILESTONES[idx];
    if (!m) return;
    if (idx === activeIdx) return;
    activeIdx = idx;

    const updateText = () => {
      if (syncYear) setCenterYear(m.year);
      if (periodEl) periodEl.textContent = m.period;
      if (titleEl) titleEl.textContent = m.title;
      if (placeEl) placeEl.textContent = m.place;
      if (descEl) descEl.textContent = m.description;
      dotEls.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    };

    if (animate && !reducedMotion && detailEl) {
      gsap.fromTo(
        detailEl,
        { opacity: 0.2, y: 14 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }
    updateText();

    if (reducedMotion) {
      const sweep = m.progress * (340 / 360);
      progressCircle.style.strokeDashoffset = `${circumference * (1 - sweep)}`;
      hand.setAttribute('transform', `rotate(${m.progress * 340} 210 210)`);
    }
  };

  renderMilestone(0, false, true);

  if (reducedMotion) {
    dotEls.forEach((d, i) => {
      d.style.cursor = 'pointer';
      d.addEventListener('click', () => renderMilestone(i, false, true));
    });
    return null;
  }

  const getDialState = (p) => {
    const lastIdx = JOURNEY_MILESTONES.length - 1;
    if (p >= scrollStops[lastIdx]) {
      return { idx: lastIdx, dialYear: JOURNEY_MILESTONES[lastIdx].dialYear };
    }
    for (let i = 0; i < lastIdx; i++) {
      const startP = scrollStops[i];
      const endP = scrollStops[i + 1];
      if (p < endP) {
        const localT = Math.min(1, Math.max(0, (p - startP) / (endP - startP)));
        const y0 = JOURNEY_MILESTONES[i].dialYear;
        const y1 = JOURNEY_MILESTONES[i + 1].dialYear;
        return { idx: i, dialYear: y0 + (y1 - y0) * localT };
      }
    }
    return { idx: 0, dialYear: JOURNEY_MILESTONES[0].dialYear };
  };

  const st = ScrollTrigger.create({
    trigger: '#journey',
    start: 'top top',
    end: `+=${JOURNEY_MILESTONES.length * 75}%`,
    pin: stage,
    scrub: 0.55,
    anticipatePin: 1,
    onUpdate: (self) => {
      const p = Math.min(1, Math.max(0, self.progress));
      const { idx, dialYear } = getDialState(p);
      const dialFrac = Math.min(1, Math.max(0, (dialYear - startYear) / years));
      const angle = dialFrac * 340;
      const sweep = (angle / 360) * circumference;
      progressCircle.style.strokeDashoffset = `${circumference - sweep}`;
      hand.setAttribute('transform', `rotate(${angle.toFixed(2)} 210 210)`);

      const displayYear = Math.min(endYear, Math.floor(dialYear + 1e-4));
      setCenterYear(displayYear);
      renderMilestone(idx, true, false);
    },
  });

  return st;
}
