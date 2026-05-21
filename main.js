// ============================================
// PORTFOLIO NOHLAN BUSSON — SPA
// ============================================
const PAGES = ['accueil', 'qui-suis-je', 'parcours', 'competences', 'professionnel', 'conclusion'];
let currentPage = 'accueil';
let isTransitioning = false;

// ====== NAVIGATION SPA ======
function navigateTo(pageId, skipTransition = false) {
  if (isTransitioning || pageId === currentPage) return;
  if (!PAGES.includes(pageId)) pageId = 'accueil';

  isTransitioning = true;
  const transition = document.getElementById('pageTransition');

  const doSwitch = () => {
    document.querySelectorAll('.spa-page').forEach(p => p.classList.remove('active'));
    const target = document.querySelector(`[data-page="${pageId}"]`);
    if (target) target.classList.add('active');

    currentPage = pageId;
    history.replaceState(null, '', `#${pageId}`);

    window.scrollTo({ top: 0, behavior: 'instant' });
    updateNavStates();

    setTimeout(() => {
      relaunchAnimations();
      isTransitioning = false;
    }, 100);
  };

  if (skipTransition) {
    doSwitch();
  } else {
    transition.classList.add('active');
    setTimeout(() => {
      doSwitch();
      setTimeout(() => transition.classList.remove('active'), 300);
    }, 400);
  }
}

function updateNavStates() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === currentPage);
  });
  document.querySelectorAll('.progress-dot').forEach(dot => {
    dot.classList.toggle('active', dot.dataset.section === currentPage);
  });
}

function relaunchAnimations() {
  const activePage = document.querySelector('.spa-page.active');
  if (!activePage) return;

  activePage.querySelectorAll('.fade-in').forEach(el => el.classList.remove('visible'));

  if (window._fadeObserver) window._fadeObserver.disconnect();
  window._fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  activePage.querySelectorAll('.fade-in').forEach(el => window._fadeObserver.observe(el));

  const firstFade = activePage.querySelector('.fade-in');
  if (firstFade) firstFade.classList.add('visible');

  // Étoiles
  activePage.querySelectorAll('.stars').forEach(star => {
    if (star.dataset.created) return;
    const count = parseInt(star.dataset.count) || 50;
    let html = '';
    for (let i = 0; i < count; i++) {
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const size = Math.random() * 2 + 0.5;
      const delay = Math.random() * 4;
      const dur = Math.random() * 3 + 2;
      html += `<div class="star" style="left:${x}%;top:${y}%;width:${size}px;height:${size}px;animation-delay:${delay}s;animation-duration:${dur}s;"></div>`;
    }
    star.innerHTML = html;
    star.dataset.created = '1';
  });
}

// ====== HANDLERS ======
document.addEventListener('click', (e) => {
  // Liens SPA
  const link = e.target.closest('[data-section]');
  if (link) {
    e.preventDefault();
    navigateTo(link.dataset.section);
    document.getElementById('navLinks')?.classList.remove('active');
    return;
  }

  // Onglets escales
  const tab = e.target.closest('.escale-tab');
  if (tab) {
    const target = tab.dataset.target;
    document.querySelectorAll('.escale-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.escale-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.querySelector(`.escale-content[data-content="${target}"]`)?.classList.add('active');
  }
});

document.getElementById('navToggle')?.addEventListener('click', () => {
  document.getElementById('navLinks')?.classList.toggle('active');
});

// ====== INIT ======
window.addEventListener('DOMContentLoaded', () => {
  const hash = location.hash.replace('#', '');
  const initialPage = PAGES.includes(hash) ? hash : 'accueil';
  if (initialPage !== 'accueil') {
    navigateTo(initialPage, true);
  } else {
    updateNavStates();
    relaunchAnimations();
  }

  setTimeout(() => {
    document.getElementById('flightProgress')?.classList.add('visible');
  }, 800);
});

window.addEventListener('hashchange', () => {
  const hash = location.hash.replace('#', '');
  if (PAGES.includes(hash) && hash !== currentPage) {
    navigateTo(hash, true);
  }
});

// Clavier
document.addEventListener('keydown', (e) => {
  if (isTransitioning) return;
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  const idx = PAGES.indexOf(currentPage);
  if (e.key === 'ArrowRight' && idx < PAGES.length - 1) {
    navigateTo(PAGES[idx + 1]);
  } else if (e.key === 'ArrowLeft' && idx > 0) {
    navigateTo(PAGES[idx - 1]);
  } else if (/^[1-6]$/.test(e.key)) {
    navigateTo(PAGES[parseInt(e.key) - 1]);
  }
});

// Scroll
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  if (window.scrollY > 600) {
    scrollTopBtn?.classList.add('visible');
  } else {
    scrollTopBtn?.classList.remove('visible');
  }

  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 30) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
});

scrollTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Time updater
function updateTime() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  document.querySelectorAll('[data-time]').forEach(el => {
    el.textContent = `${h}:${m}`;
  });
}
updateTime();
setInterval(updateTime, 60000);
