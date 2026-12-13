import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CORE_PROJECTS } from '../data/portfolioData.js';

function renderMockHTML(projectId, beatIdx) {
  if (projectId === 'legal-rag') {
    if (beatIdx === 0) {
      return `
        <div class="mock-head">
          <span class="mock-chip mock-chip--dark">Local Vault · Private</span>
          <span class="mock-chip">Step 1 · Ingestion</span>
        </div>
        <div class="mock-card">
          <p class="mock-title">NDA_Vendor_Agreement_v4.pdf</p>
          <p class="mock-sub">42 pages · Indemnification &amp; Liability Clauses detected. Kept 100% offline — zero external API uploads.</p>
          <div class="mock-meter"><span style="width: 34%"></span></div>
        </div>
        <div class="mock-row">
          <div class="mock-metric"><strong>42 pp</strong><span>Dense Legalese</span></div>
          <div class="mock-metric"><strong>0 KB</strong><span>Sent to Cloud</span></div>
        </div>
      `;
    }
    if (beatIdx === 1) {
      return `
        <div class="mock-head">
          <span class="mock-chip">LangGraph Multi-Agent</span>
          <span class="mock-chip mock-chip--dark">ChromaDB RAG</span>
        </div>
        <div class="mock-card mock-card--blue">
          <p class="mock-title">Clause §14.2 · Unlimited Liability</p>
          <p class="mock-sub">Risk Agent flagged unilateral liability cap. RAG matched 4 precedent clauses from local vector store.</p>
          <div class="mock-meter"><span style="width: 78%"></span></div>
        </div>
        <div class="mock-row">
          <div class="mock-metric"><strong>4 Agents</strong><span>Extract · Risk · Simplify</span></div>
          <div class="mock-metric"><strong>Ollama</strong><span>Local LLM</span></div>
        </div>
      `;
    }
    return `
      <div class="mock-head">
        <span class="mock-chip mock-chip--dark">Single-Call Optimized</span>
        <span class="mock-chip">Phase 7 Verified</span>
      </div>
      <div class="mock-card mock-card--blue">
        <p class="mock-title">Plain-English Summary Ready</p>
        <p class="mock-sub">Consolidated 3 Ollama calls into 1 structured pass with contextual obligations &amp; risk insights.</p>
        <div class="mock-meter"><span style="width: 100%"></span></div>
      </div>
      <div class="mock-row">
        <div class="mock-metric"><strong>3× Faster</strong><span>Single LLM Call</span></div>
        <div class="mock-metric"><strong>63 / 63</strong><span>Tests Passed</span></div>
      </div>
    `;
  }

  if (projectId === 'code-play-learn') {
    if (beatIdx === 0) {
      return `
        <div class="mock-head">
          <span class="mock-chip mock-chip--dark">Beginner Track</span>
          <span class="mock-chip">Problem Space</span>
        </div>
        <div class="mock-card">
          <p class="mock-title">Fragmented Practice Loops</p>
          <p class="mock-sub">Learners bounce between passive tutorials, static quizzes, and external editors without instant progress feedback.</p>
          <div class="mock-meter"><span style="width: 30%"></span></div>
        </div>
        <div class="mock-row">
          <div class="mock-metric"><strong>3 Tools</strong><span>Usually Separate</span></div>
          <div class="mock-metric"><strong>Low</strong><span>Retention Loop</span></div>
        </div>
      `;
    }
    if (beatIdx === 1) {
      return `
        <div class="mock-head">
          <span class="mock-chip">OTP Auth + Protected Profile</span>
          <span class="mock-chip mock-chip--dark">MERN Stack</span>
        </div>
        <div class="mock-card mock-card--blue">
          <p class="mock-title">Java Adventure · Variables &amp; Loops</p>
          <p class="mock-sub">Email OTP verified · Express REST API awarding +10 XP per solved challenge &amp; quiz attempt in MongoDB.</p>
          <div class="mock-meter"><span style="width: 72%"></span></div>
        </div>
        <div class="mock-row">
          <div class="mock-metric"><strong>OTP</strong><span>Email Verification</span></div>
          <div class="mock-metric"><strong>Dialogflow</strong><span>Guided Helper</span></div>
        </div>
      `;
    }
    return `
      <div class="mock-head">
        <span class="mock-chip mock-chip--dark">Gamified Workspace</span>
        <span class="mock-chip">Postman Verified</span>
      </div>
      <div class="mock-card mock-card--blue">
        <p class="mock-title">Level Completed · 370 / 370 pts</p>
        <p class="mock-sub">Unified interactive coding sandbox, quizzes, leaderboard progression, and REST endpoints validated via Postman.</p>
        <div class="mock-meter"><span style="width: 100%"></span></div>
      </div>
      <div class="mock-row">
        <div class="mock-metric"><strong>20+</strong><span>Challenges &amp; Quizzes</span></div>
        <div class="mock-metric"><strong>100%</strong><span>REST API Tested</span></div>
      </div>
    `;
  }

  // SpineLIT
  if (beatIdx === 0) {
    return `
      <div class="mock-head">
        <span class="mock-chip mock-chip--dark">Lumbar MRI · L1–S1</span>
        <span class="mock-chip">Clinical Context</span>
      </div>
      <div class="mock-card">
        <p class="mock-title">Automated Screening Without Review</p>
        <p class="mock-sub">Standalone classifiers output labels but miss a structured loop for specialists to validate or correct predictions.</p>
        <div class="mock-meter"><span style="width: 32%"></span></div>
      </div>
      <div class="mock-row">
        <div class="mock-metric"><strong>L1 – S1</strong><span>Lumbar Discs</span></div>
        <div class="mock-metric"><strong>Gap</strong><span>Clinician Input</span></div>
      </div>
    `;
  }
  if (beatIdx === 1) {
    return `
      <div class="mock-head">
        <span class="mock-chip">CNN Classification</span>
        <span class="mock-chip mock-chip--dark">React + Firebase</span>
      </div>
      <div class="mock-card mock-card--blue">
        <p class="mock-title">DDD &amp; Spondylolisthesis Detection</p>
        <p class="mock-sub">CNN pipeline classifies lumbar conditions and surfaces segmented vertebral landmarks inside the clinician dashboard.</p>
        <div class="mock-meter"><span style="width: 76%"></span></div>
      </div>
      <div class="mock-row">
        <div class="mock-metric"><strong>2 Classes</strong><span>DDD · Spondylolisthesis</span></div>
        <div class="mock-metric"><strong>CNN</strong><span>Vision Pipeline</span></div>
      </div>
    `;
  }
  return `
    <div class="mock-head">
      <span class="mock-chip mock-chip--dark">Doctor Feedback Loop</span>
      <span class="mock-chip">Human-in-the-Loop</span>
    </div>
    <div class="mock-card mock-card--blue">
      <p class="mock-title">Clinician Verification Recorded</p>
      <p class="mock-sub">Specialists accept or refine model predictions with clinical notes, closing the loop between AI inference and review.</p>
      <div class="mock-meter"><span style="width: 100%"></span></div>
    </div>
    <div class="mock-row">
      <div class="mock-metric"><strong>Verified</strong><span>Doctor Review Loop</span></div>
      <div class="mock-metric"><strong>Firestore</strong><span>Longitudinal Log</span></div>
    </div>
  `;
}

export function initCoreProjects({ reducedMotion, scrollToProgress }) {
  const counterEl = document.getElementById('projects-counter');
  const kindEl = document.getElementById('project-kind');
  const nameEl = document.getElementById('project-name');
  const hookEl = document.getElementById('project-hook');
  const beatsEl = document.getElementById('project-beats');
  const dotsEl = document.getElementById('project-dots');
  const stackEl = document.getElementById('project-stack');
  const githubEl = document.getElementById('project-github');
  const liveEl = document.getElementById('project-live');
  const urlEl = document.getElementById('project-url');
  const mockEl = document.getElementById('project-mock');
  const tabsEl = document.getElementById('project-tabs');
  const gridEl = document.getElementById('projects-grid');
  const stage = document.getElementById('projects-stage');

  if (!beatsEl || !tabsEl) return null;

  let currentProj = -1;
  let currentBeat = -1;

  tabsEl.innerHTML = CORE_PROJECTS.map(
    (p, i) => `
    <button class="project-tab ${i === 0 ? 'is-active' : ''}" type="button" role="tab" data-proj="${i}">
      <span class="project-tab__num">0${i + 1}</span>
      <span>${p.name}</span>
    </button>
  `
  ).join('');

  const tabBtns = [...tabsEl.querySelectorAll('.project-tab')];

  const renderProject = (projIdx, beatIdx, animateSwap = false) => {
    const proj = CORE_PROJECTS[projIdx];
    if (!proj) return;

    const projChanged = projIdx !== currentProj;
    const beatChanged = beatIdx !== currentBeat || projChanged;

    if (projChanged) {
      const applyProject = () => {
        currentProj = projIdx;
        if (counterEl) counterEl.textContent = `0${projIdx + 1} / 0${CORE_PROJECTS.length}`;
        if (kindEl) kindEl.textContent = proj.kind;
        if (nameEl) nameEl.textContent = proj.name;
        if (hookEl) hookEl.textContent = proj.hook;
        if (stackEl) stackEl.textContent = proj.stack;
        if (githubEl) githubEl.href = proj.github;
        if (liveEl) {
          if (proj.liveUrl) {
            liveEl.href = proj.liveUrl;
            liveEl.hidden = false;
          } else {
            liveEl.removeAttribute('href');
            liveEl.hidden = true;
          }
        }
        if (urlEl) {
          urlEl.href = proj.liveUrl || proj.github;
          urlEl.innerHTML = `<span>${proj.urlLabel}</span><span aria-hidden="true">↗</span>`;
        }

        beatsEl.innerHTML = proj.beats
          .map(
            (b, i) => `
            <div class="project-beat ${i === beatIdx ? 'is-active' : ''}">
              <p class="project-beat__label">${b.label}</p>
              <p class="project-beat__text">${b.text}</p>
            </div>
          `
          )
          .join('');

        dotsEl.innerHTML = proj.beats
          .map((_, i) => `<span class="${i === beatIdx ? 'is-active' : ''}"></span>`)
          .join('');

        tabBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === projIdx));
      };

      if (animateSwap && !reducedMotion && gridEl) {
        gsap.fromTo(
          gridEl,
          { y: 26, opacity: 0.25, rotateX: 6 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.45, ease: 'power3.out' }
        );
      }
      applyProject();
    }

    if (beatChanged) {
      currentBeat = beatIdx;
      const beatNodes = [...beatsEl.querySelectorAll('.project-beat')];
      const dotNodes = [...dotsEl.querySelectorAll('span')];
      beatNodes.forEach((n, i) => n.classList.toggle('is-active', i === beatIdx));
      dotNodes.forEach((d, i) => d.classList.toggle('is-active', i === beatIdx));
      if (mockEl) mockEl.innerHTML = renderMockHTML(proj.id, beatIdx);
    }
  };

  renderProject(0, 0, false);

  if (reducedMotion) {
    tabBtns.forEach((btn, i) => {
      btn.addEventListener('click', () => renderProject(i, 2, false));
    });
    return null;
  }

  const totalSteps = CORE_PROJECTS.length * 3; // 3 projects × 3 beats = 9 beats
  const st = ScrollTrigger.create({
    trigger: '#projects',
    start: 'top top',
    end: `+=${CORE_PROJECTS.length * 150}%`,
    pin: stage,
    scrub: 0.5,
    anticipatePin: 1,
    onUpdate: (self) => {
      const clamped = Math.min(0.9999, Math.max(0, self.progress));
      const step = Math.floor(clamped * totalSteps);
      const projIdx = Math.floor(step / 3);
      const beatIdx = step % 3;
      renderProject(projIdx, beatIdx, projIdx !== currentProj);
    },
  });

  tabBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      const targetProgress = (i * 3 + 0.5) / totalSteps;
      scrollToProgress(st, targetProgress);
    });
  });

  return st;
}
