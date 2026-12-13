import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK_REEL } from '../data/portfolioData.js';

export function initWorkStudio({ reducedMotion }) {
  const track = document.getElementById('work-reel-track');
  const counterEl = document.getElementById('work-counter');
  const kindEl = document.getElementById('work-kind');
  const titleEl = document.getElementById('work-title');
  const descEl = document.getElementById('work-desc');
  const visitBtn = document.getElementById('work-visit-btn');
  const fsBtn = document.getElementById('work-fullscreen-btn');
  const stage = document.getElementById('work-stage');

  const lightbox = document.getElementById('work-lightbox');
  const lbBackdrop = document.getElementById('lightbox-backdrop');
  const lbClose = document.getElementById('lightbox-close');
  const lbVideo = document.getElementById('lightbox-video');
  const lbKind = document.getElementById('lightbox-kind');
  const lbTitle = document.getElementById('lightbox-title');
  const lbLink = document.getElementById('lightbox-link');

  if (!track) return null;

  const isMobile = window.matchMedia('(max-width: 900px)').matches;
  const total = WORK_REEL.length;
  let activeIdx = 0;

  track.innerHTML = WORK_REEL.map((item, idx) => {
    const src = isMobile ? item.mobileVideo : item.desktopVideo;
    return `
      <article class="reel-card" data-idx="${idx}">
        <a
          class="reel-card__screen"
          href="${item.url}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit ${item.title} live link"
        >
          <span class="reel-card__badge" aria-hidden="true">Visit live ↗</span>
          <video
            class="reel-card__video"
            data-src="${src}"
            poster="${item.poster}"
            muted
            loop
            playsinline
            preload="none"
          ></video>
        </a>
        <div class="reel-card__reflection" aria-hidden="true">
          <video
            class="reel-card__ref-video"
            data-src="${src}"
            poster="${item.poster}"
            muted
            loop
            playsinline
            preload="none"
          ></video>
        </div>
      </article>
    `;
  }).join('');

  const cards = [...track.querySelectorAll('.reel-card')];
  const allVideos = [...track.querySelectorAll('video')];
  let videosLoaded = false;

  const ensureVideosLoaded = () => {
    if (videosLoaded) return;
    videosLoaded = true;
    allVideos.forEach((v) => {
      if (v.dataset.src && !v.src) {
        v.src = v.dataset.src;
      }
    });
  };

  const setActiveMeta = (idx) => {
    const item = WORK_REEL[idx];
    if (!item) return;
    activeIdx = idx;
    if (counterEl) counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    if (kindEl) kindEl.textContent = item.kind;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.description;
    if (visitBtn) visitBtn.href = item.url;
  };

  const openLightbox = (idx) => {
    const item = WORK_REEL[idx] || WORK_REEL[0];
    if (!lightbox || !lbVideo) return;
    lbKind.textContent = item.kind;
    lbTitle.textContent = item.title;
    lbLink.href = item.url;
    lbVideo.src = isMobile ? item.mobileVideo : item.desktopVideo;
    lbVideo.poster = item.poster;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    lbVideo.play().catch(() => {});
  };

  const closeLightbox = () => {
    if (!lightbox || !lbVideo) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lbVideo.pause();
    lbVideo.removeAttribute('src');
  };

  fsBtn?.addEventListener('click', () => openLightbox(activeIdx));
  lbBackdrop?.addEventListener('click', closeLightbox);
  lbClose?.addEventListener('click', closeLightbox);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox?.classList.contains('is-open')) closeLightbox();
  });

  setActiveMeta(0);

  // Lazy-load & pause/play when Work is near/in view
  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries[0].isIntersecting;
      if (visible) {
        ensureVideosLoaded();
        allVideos.forEach((v) => v.play().catch(() => {}));
      } else {
        allVideos.forEach((v) => v.pause());
      }
    },
    { rootMargin: '500px 0px' }
  );
  io.observe(document.getElementById('work'));

  if (reducedMotion) {
    ensureVideosLoaded();
    return null;
  }

  const updateReelPositions = (progress) => {
    // Progress 0..1 sweeps reel items through center
    const floatIndex = progress * (total - 1);
    const nearest = Math.round(floatIndex);
    if (nearest !== activeIdx) setActiveMeta(nearest);

    const spacing = isMobile ? window.innerWidth * 0.86 : Math.min(window.innerWidth * 0.56, 740);

    cards.forEach((card, i) => {
      const offset = i - floatIndex; // + = coming from right, 0 = center, - = curving left
      const clamped = Math.max(-2.4, Math.min(2.4, offset));
      const x = clamped * spacing;
      const z = -Math.abs(clamped) * 190;
      const rotY = -clamped * 34; // bends away on right & left, flat at center
      const scale = Math.max(0.72, 1 - Math.abs(clamped) * 0.14);
      const opacity = Math.max(0, 1 - Math.abs(clamped) * 0.42);
      const riseY = progress < 0.08 && i === 0 ? (1 - progress / 0.08) * 32 : 0;

      card.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${riseY}px), ${z}px) rotateY(${rotY}deg) scale(${scale})`;
      card.style.opacity = String(opacity);
      card.style.zIndex = String(Math.round(20 - Math.abs(clamped) * 5));
    });
  };

  updateReelPositions(0);

  const st = ScrollTrigger.create({
    trigger: '#work',
    start: 'top top',
    end: `+=${total * 115}%`,
    pin: stage,
    scrub: 0.7,
    anticipatePin: 1,
    onEnter: () => ensureVideosLoaded(),
    onUpdate: (self) => updateReelPositions(self.progress),
  });

  return st;
}
