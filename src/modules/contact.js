import { PROFILE } from '../data/portfolioData.js';

export function initContact({ lenis, scrollToTop }) {
  const emailPill = document.getElementById('email-pill');
  const toastEl = document.getElementById('toast');
  const timeEl = document.getElementById('footer-time');
  const yearEl = document.getElementById('footer-year');
  const backTopBtn = document.getElementById('back-to-top');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  let toastTimer = 0;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  };

  emailPill?.addEventListener('click', async () => {
    const email = emailPill.dataset.email || PROFILE.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      const tmp = document.createElement('input');
      tmp.value = email;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
      showToast(`Copied ${email}`);
    }
  });

  const updateLocalTime = () => {
    if (!timeEl) return;
    try {
      const formatter = new Intl.DateTimeFormat('en-IN', {
        timeZone: PROFILE.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      timeEl.textContent = `Solapur, IN · ${formatter.format(new Date())} IST`;
    } catch {
      timeEl.textContent = 'Solapur, IN · IST (+05:30)';
    }
  };

  updateLocalTime();
  const intervalId = window.setInterval(updateLocalTime, 1000);

  backTopBtn?.addEventListener('click', () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else if (scrollToTop) {
      scrollToTop();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  return () => window.clearInterval(intervalId);
}
