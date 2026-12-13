import * as THREE from 'three';
import gsap from 'gsap';
import { PROFILE, WORK_REEL } from '../data/portfolioData.js';

/**
 * Builds a slightly curved plane geometry wrapping around the Y axis.
 */
function createCurvedPlane(width, height, radius, segW = 14) {
  const geo = new THREE.PlaneGeometry(width, height, segW, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const angle = x / radius;
    const zOffset = radius * (1 - Math.cos(angle));
    pos.setZ(i, -zOffset);
  }
  geo.computeVertexNormals();
  return geo;
}

export function initHero({ reducedMotion }) {
  const quoteEl = document.getElementById('hero-quote');
  if (quoteEl) {
    const q = PROFILE.heroQuote;
    quoteEl.innerHTML = `${q.before}<strong>${q.highlight1}</strong>${q.middle}<strong>${q.highlight2}</strong>${q.after}`;
  }

  // On-load Hero entrance animation
  if (!reducedMotion) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('#hero', { opacity: 0, duration: 0.6 })
      .from('.hero__kicker', { y: 14, opacity: 0, duration: 0.55 }, '-=0.35')
      .from('.hero__title .mask-inner', { yPercent: 115, duration: 0.85, stagger: 0.12 }, '-=0.35')
      .from(['.hero__cta', '.hero__quote-block'], { y: 18, opacity: 0, duration: 0.65, stagger: 0.1 }, '-=0.45');
  }

  const canvas = document.getElementById('hero-ring-canvas');
  const heroSection = document.getElementById('hero');
  if (!canvas || !heroSection || reducedMotion) return;

  const isMobile = window.matchMedia('(max-width: 900px)').matches;
  const screenCount = isMobile ? 4 : 8;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
  renderer.setSize(heroSection.clientWidth, heroSection.clientHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    isMobile ? 66 : 58,
    heroSection.clientWidth / heroSection.clientHeight,
    0.1,
    100
  );
  // Camera inside the cylinder so far screens sit prominently behind the portrait and near ones curve out to the edges
  camera.position.set(0, 0.14, 1.6);

  const ringGroup = new THREE.Group();
  ringGroup.position.set(0, 0.28, 1.2);
  ringGroup.rotation.x = 0.035;
  scene.add(ringGroup);

  const radius = isMobile ? 4.7 : 5.6;
  const panelW = isMobile ? 3.55 : 3.95;
  const panelH = panelW * 0.483; // matches 1280x618 cropped aspect
  const sharedGeo = createCurvedPlane(panelW, panelH, radius);

  const videos = [];
  const textures = [];
  const materials = [];

  for (let i = 0; i < screenCount; i++) {
    const item = WORK_REEL[i % WORK_REEL.length];
    const video = document.createElement('video');
    video.src = isMobile ? item.mobileVideo : item.desktopVideo;
    video.poster = item.poster;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.crossOrigin = 'anonymous';
    video.playbackRate = 1.35;

    // Offset second loop pass so identical clips never sync identically
    video.addEventListener(
      'loadedmetadata',
      () => {
        if (i >= WORK_REEL.length && video.duration > 4) {
          video.currentTime = (video.duration * 0.45) % video.duration;
        }
        video.playbackRate = 1.35;
      },
      { once: true }
    );

    const tex = new THREE.VideoTexture(video);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;

    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.88,
      color: new THREE.Color('#eef4ff'),
      side: THREE.DoubleSide,
    });

    const mesh = new THREE.Mesh(sharedGeo, mat);
    const theta = (i / screenCount) * Math.PI * 2;
    mesh.position.set(Math.sin(theta) * radius, 0, -Math.cos(theta) * radius);
    mesh.rotation.y = -theta;
    ringGroup.add(mesh);

    videos.push(video);
    textures.push(tex);
    materials.push(mat);
  }

  let isHeroVisible = true;
  let rafId = 0;

  const setActivePlayback = (active) => {
    isHeroVisible = active;
    videos.forEach((v) => {
      if (active) {
        v.playbackRate = 1.35;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
    if (active && !rafId) {
      rafId = requestAnimationFrame(tick);
    } else if (!active && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      setActivePlayback(entry.isIntersecting);
    },
    { threshold: 0.05 }
  );
  io.observe(heroSection);

  const onResize = () => {
    const w = heroSection.clientWidth;
    const h = heroSection.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  window.addEventListener('resize', onResize, { passive: true });

  let lastTime = performance.now();
  function tick(now) {
    if (!isHeroVisible) {
      rafId = 0;
      return;
    }
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    ringGroup.rotation.y += dt * 0.14;
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(tick);
  }

  setActivePlayback(true);

  return () => {
    io.disconnect();
    window.removeEventListener('resize', onResize);
    if (rafId) cancelAnimationFrame(rafId);
    videos.forEach((v) => {
      v.pause();
      v.src = '';
    });
    textures.forEach((t) => t.dispose());
    materials.forEach((m) => m.dispose());
    sharedGeo.dispose();
    renderer.dispose();
  };
}
