import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS_GROUPS } from '../data/portfolioData.js';

const PALETTE = {
  black: { fill: '#0a0b0f', text: '#ffffff', stroke: 'rgba(255,255,255,0.12)', highlight: 'rgba(255,255,255,0.18)' },
  blue: { fill: '#84afe5', text: '#0a0b0f', stroke: 'rgba(47,102,184,0.35)', highlight: 'rgba(255,255,255,0.45)' },
  white: { fill: '#ffffff', text: '#0a0b0f', stroke: 'rgba(10,11,15,0.22)', highlight: 'rgba(132,175,229,0.22)' },
};

export function initSkillsPhysics({ reducedMotion }) {
  const arena = document.getElementById('skills-arena');
  const canvas = document.getElementById('skills-canvas');
  const a11yList = document.getElementById('skills-a11y-list');
  const stage = document.getElementById('skills-stage');
  if (!arena || !canvas) return null;

  const allSkills = SKILLS_GROUPS.flatMap((g) =>
    g.items.map((label) => ({ label, family: g.family }))
  );

  if (a11yList) {
    a11yList.innerHTML = SKILLS_GROUPS.map(
      (g) => `<p>${g.label}: ${g.items.join(', ')}</p>`
    ).join('');
  }

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = 1;
  let balls = [];
  let hasDropped = false;
  let isOnScreen = false;
  let rafId = 0;

  const pointer = { x: -9999, y: -9999, px: -9999, py: -9999, vx: 0, vy: 0, active: false };
  let dragged = null;

  const buildBalls = (dropFromTop = false) => {
    width = arena.clientWidth || 800;
    height = arena.clientHeight || 420;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    // Target total circle area ≈ 48% of arena area
    const targetArea = width * height * 0.46;
    const perBallArea = targetArea / allSkills.length;
    const baseR = Math.max(24, Math.min(54, Math.sqrt(perBallArea / Math.PI)));

    balls = allSkills.map((skill, i) => {
      const lengthFactor = Math.max(0.86, Math.min(1.22, 0.78 + skill.label.length * 0.03));
      const r = Math.round(baseR * lengthFactor);
      const cols = Math.max(4, Math.floor(width / (baseR * 2.3)));
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x =
        r +
        14 +
        ((col + 0.5) / cols) * Math.max(40, width - (r + 14) * 2) +
        ((i % 3) - 1) * 8;
      const y = dropFromTop
        ? -r * 2 - row * (baseR * 2.1) - (i % 5) * 18
        : height - r - 12 - row * (baseR * 1.9);

      return {
        label: skill.label,
        family: skill.family,
        r,
        x: Math.max(r + 4, Math.min(width - r - 4, x)),
        y,
        vx: (Math.random() - 0.5) * 80,
        vy: dropFromTop ? 80 + Math.random() * 140 : 0,
      };
    });
  };

  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    for (const b of balls) {
      const pal = PALETTE[b.family];

      // Soft contact shadow
      ctx.beginPath();
      ctx.arc(b.x, b.y + 4, b.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(10, 11, 15, 0.08)';
      ctx.fill();

      // Main sphere fill
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = pal.fill;
      ctx.fill();

      // Glossy radial sheen
      const grad = ctx.createRadialGradient(
        b.x - b.r * 0.34,
        b.y - b.r * 0.36,
        b.r * 0.08,
        b.x,
        b.y,
        b.r
      );
      grad.addColorStop(0, pal.highlight);
      grad.addColorStop(0.55, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fill();

      // Hairline border
      ctx.lineWidth = b.family === 'white' ? 1.25 : 1;
      ctx.strokeStyle = pal.stroke;
      ctx.stroke();

      // Centered skill label (Inter Tight 500)
      const fontSize = Math.max(10, Math.min(14, b.r * 0.33 - Math.max(0, b.label.length - 8) * 0.28));
      ctx.font = `500 ${fontSize}px "Inter Tight Variable", sans-serif`;
      ctx.fillStyle = pal.text;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.label, b.x, b.y + 0.5, b.r * 1.78);
    }
  };

  // Fixed 60 Hz simulation step
  const STEP = 1 / 60;
  const GRAVITY = 1350;
  const RESTITUTION = 0.52;
  const FRICTION = 0.992;
  let accum = 0;
  let lastTime = performance.now();

  const stepPhysics = (dt) => {
    for (const b of balls) {
      if (b === dragged) continue;
      b.vy += GRAVITY * dt;
      b.vx *= FRICTION;
      b.vy *= FRICTION;
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      // Cursor push aside
      if (pointer.active && !dragged) {
        const dx = b.x - pointer.x;
        const dy = b.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const pushR = b.r + 36;
        if (dist > 0.01 && dist < pushR) {
          const force = (1 - dist / pushR) * 900;
          b.vx += (dx / dist) * force * dt + pointer.vx * 0.04;
          b.vy += (dy / dist) * force * dt + pointer.vy * 0.04;
        }
      }

      // Walls & floor bounce
      if (b.x - b.r < 2) {
        b.x = b.r + 2;
        b.vx = Math.abs(b.vx) * RESTITUTION;
      } else if (b.x + b.r > width - 2) {
        b.x = width - b.r - 2;
        b.vx = -Math.abs(b.vx) * RESTITUTION;
      }

      if (b.y + b.r > height - 2) {
        b.y = height - b.r - 2;
        b.vy = -Math.abs(b.vy) * RESTITUTION;
        if (Math.abs(b.vy) < 18) b.vy = 0;
        b.vx *= 0.94;
      } else if (hasDropped && b.y - b.r < -height * 1.8) {
        b.y = -height * 1.8 + b.r;
      }
    }

    // Circle-to-circle collisions (6 iterations)
    for (let iter = 0; iter < 6; iter++) {
      for (let i = 0; i < balls.length; i++) {
        const a = balls[i];
        for (let j = i + 1; j < balls.length; j++) {
          const b = balls[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const minDist = a.r + b.r + 2;
          const distSq = dx * dx + dy * dy;
          if (distSq < minDist * minDist && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const overlap = (minDist - dist) * 0.5;
            const nx = dx / dist;
            const ny = dy / dist;

            if (a !== dragged) {
              a.x -= nx * overlap;
              a.y -= ny * overlap;
            }
            if (b !== dragged) {
              b.x += nx * overlap;
              b.y += ny * overlap;
            }

            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const vn = rvx * nx + rvy * ny;
            if (vn < 0) {
              const jImpulse = -(1 + 0.35) * vn * 0.5;
              if (a !== dragged) {
                a.vx -= jImpulse * nx;
                a.vy -= jImpulse * ny;
              }
              if (b !== dragged) {
                b.vx += jImpulse * nx;
                b.vy += jImpulse * ny;
              }
            }
          }
        }
      }
    }
  };

  const loop = (now) => {
    if (!isOnScreen) {
      rafId = 0;
      return;
    }
    const frameDt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    accum += frameDt;
    while (accum >= STEP) {
      stepPhysics(STEP);
      accum -= STEP;
    }
    draw();
    rafId = requestAnimationFrame(loop);
  };

  const getLocalPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  canvas.addEventListener('pointerdown', (e) => {
    const pos = getLocalPos(e);
    pointer.x = pos.x;
    pointer.y = pos.y;
    pointer.active = true;

    for (let i = balls.length - 1; i >= 0; i--) {
      const b = balls[i];
      if (Math.hypot(pos.x - b.x, pos.y - b.y) <= b.r + 4) {
        dragged = b;
        b.vx = 0;
        b.vy = 0;
        canvas.setPointerCapture(e.pointerId);
        break;
      }
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    const pos = getLocalPos(e);
    pointer.vx = (pos.x - pointer.x) * 28;
    pointer.vy = (pos.y - pointer.y) * 28;
    pointer.px = pointer.x;
    pointer.py = pointer.y;
    pointer.x = pos.x;
    pointer.y = pos.y;
    pointer.active = true;

    if (dragged) {
      dragged.x = Math.max(dragged.r, Math.min(width - dragged.r, pos.x));
      dragged.y = Math.max(dragged.r, Math.min(height - dragged.r, pos.y));
    }
  });

  const releasePointer = () => {
    if (dragged) {
      dragged.vx = Math.max(-1100, Math.min(1100, pointer.vx));
      dragged.vy = Math.max(-1100, Math.min(1100, pointer.vy));
      dragged = null;
    }
    pointer.active = false;
  };

  canvas.addEventListener('pointerup', releasePointer);
  canvas.addEventListener('pointerleave', releasePointer);
  canvas.addEventListener('pointercancel', releasePointer);

  window.addEventListener(
    'resize',
    () => {
      const prevW = width;
      buildBalls(false);
      if (prevW > 0 && hasDropped) {
        for (let k = 0; k < 25; k++) stepPhysics(STEP);
      }
      draw();
    },
    { passive: true }
  );

  buildBalls(!reducedMotion);

  if (reducedMotion) {
    for (let k = 0; k < 140; k++) stepPhysics(STEP);
    draw();
    return null;
  }

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries[0].isIntersecting;
      isOnScreen = visible;
      if (visible) {
        if (!hasDropped) {
          hasDropped = true;
          buildBalls(true);
        }
        lastTime = performance.now();
        if (!rafId) rafId = requestAnimationFrame(loop);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.08 }
  );
  io.observe(document.getElementById('skills'));

  const st = ScrollTrigger.create({
    trigger: '#skills',
    start: 'top top',
    end: '+=105%',
    pin: stage,
    scrub: true,
    anticipatePin: 1,
  });

  return st;
}
