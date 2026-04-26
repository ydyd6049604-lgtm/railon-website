const inLegal = window.location.pathname.includes('/legal/');
const root    = inLegal ? '../' : '';

const LOGO_SVG = `<svg width="100%" height="100%" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="rlrib" x1="20%" y1="0%" x2="80%" y2="100%"><stop offset="0%" stop-color="#38bdf8"/><stop offset="20%" stop-color="#6366f1"/><stop offset="50%" stop-color="#7c3aed"/><stop offset="78%" stop-color="#dc2626"/><stop offset="100%" stop-color="#f97316"/></linearGradient><linearGradient id="rlspd" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f97316" stop-opacity="1"/><stop offset="100%" stop-color="#f97316" stop-opacity="0"/></linearGradient><linearGradient id="rlspd2" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.9"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></linearGradient></defs><line x1="8" y1="58" x2="50" y2="58" stroke="url(#rlspd2)" stroke-width="3.5" stroke-linecap="round"/><line x1="5" y1="66" x2="44" y2="66" stroke="url(#rlspd2)" stroke-width="2.5" stroke-linecap="round"/><line x1="6" y1="140" x2="52" y2="140" stroke="url(#rlspd)" stroke-width="4.5" stroke-linecap="round"/><line x1="4" y1="150" x2="45" y2="150" stroke="url(#rlspd)" stroke-width="3.2" stroke-linecap="round"/><line x1="6" y1="159" x2="36" y2="159" stroke="url(#rlspd)" stroke-width="2" stroke-linecap="round"/><path d="M52 22 C115 18 148 38 148 68 C148 92 132 108 106 114 L148 170" fill="none" stroke="url(#rlrib)" stroke-width="11" stroke-linecap="round"/><path d="M52 34 C108 30 134 48 134 70 C134 91 118 106 94 112 L134 162" fill="none" stroke="url(#rlrib)" stroke-width="9" stroke-linecap="round"/><path d="M52 44 C102 42 122 54 122 72 C122 90 106 104 84 110 L120 154" fill="none" stroke="url(#rlrib)" stroke-width="7" stroke-linecap="round"/><path d="M52 54 C96 52 110 60 110 74 C110 88 96 100 74 108 L104 148" fill="none" stroke="url(#rlrib)" stroke-width="5" stroke-linecap="round"/><line x1="52" y1="22" x2="52" y2="170" stroke="url(#rlrib)" stroke-width="14" stroke-linecap="round"/></svg>`;

const NAV = `
<nav id="main-nav">
  <a href="${root}index.html" class="nav-logo">
    <div class="nav-logo-mark">${LOGO_SVG}</div>
    <span class="nav-logo-text">RAILON</span>
  </a>
  <ul class="nav-links" id="nav-menu">
    <li><a href="${root}index.html">Home</a></li>
    <li><a href="${root}services.html">Services</a></li>
    <li><a href="${root}compliance.html">Compliance</a></li>
    <li><a href="${root}pricing.html">Pricing</a></li>
    <li><a href="${root}about.html">About</a></li>
    <li><a href="${root}contact.html" class="nav-cta">Contact</a></li>
  </ul>
  <button class="nav-hamburger" id="nav-hamburger" aria-label="Toggle menu" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
</nav>

<!-- Mobile drawer -->
<div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
  <div class="mobile-drawer-inner">
    <a href="${root}index.html" class="mobile-nav-logo">
      <div class="nav-logo-mark" style="width:32px;height:32px">${LOGO_SVG}</div>
      <span class="nav-logo-text">RAILON</span>
    </a>
    <ul class="mobile-nav-links">
      <li><a href="${root}index.html">Home</a></li>
      <li><a href="${root}services.html">Services</a></li>
      <li><a href="${root}compliance.html">Compliance</a></li>
      <li><a href="${root}pricing.html">Pricing</a></li>
      <li><a href="${root}about.html">About</a></li>
    </ul>
    <a href="${root}contact.html" class="mobile-cta">Contact →</a>
  </div>
</div>
<div class="mobile-overlay" id="mobile-overlay"></div>

<style>
/* ── HAMBURGER BUTTON ── */
.nav-hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px;
  z-index: 200;
}
.nav-hamburger span {
  display: block;
  width: 22px;
  height: 2px;
  background: #7a8fa8;
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease, background 0.2s;
}
.nav-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); background: #e8edf5; }
.nav-hamburger.open span:nth-child(2) { opacity: 0; }
.nav-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); background: #e8edf5; }

/* ── MOBILE DRAWER ── */
.mobile-drawer {
  position: fixed;
  top: 0; right: 0;
  width: min(300px, 85vw);
  height: 100vh;
  background: #0a1628;
  border-left: 1px solid rgba(99,102,241,0.2);
  z-index: 150;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.4,0,0.2,1);
  display: flex;
  flex-direction: column;
  padding: 0;
}
.mobile-drawer.open { transform: translateX(0); }

.mobile-drawer-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.5rem;
  padding-top: 4.5rem;
}

.mobile-nav-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.mobile-nav-links {
  list-style: none;
  flex: 1;
}
.mobile-nav-links li {
  border-bottom: 1px solid rgba(255,255,255,0.05);
}
.mobile-nav-links li a {
  display: block;
  padding: 1rem 0;
  color: #7a8fa8;
  text-decoration: none;
  font-family: 'Barlow Semi Condensed', sans-serif;
  font-weight: 600;
  font-size: 1.1rem;
  letter-spacing: 0.02em;
  transition: color 0.2s, padding-left 0.2s;
}
.mobile-nav-links li a:hover {
  color: #e8edf5;
  padding-left: 6px;
}
.mobile-nav-links li a.active { color: #6366f1; }

.mobile-cta {
  display: block;
  background: #6366f1;
  color: white;
  text-decoration: none;
  text-align: center;
  padding: 0.9rem;
  border-radius: 10px;
  font-family: 'Barlow Semi Condensed', sans-serif;
  font-weight: 700;
  font-size: 1rem;
  margin-top: 1.5rem;
  transition: background 0.2s;
}
.mobile-cta:hover { background: #4f46e5; }

/* ── OVERLAY ── */
.mobile-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(4px);
  z-index: 140;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s;
}
.mobile-overlay.open { opacity: 1; pointer-events: all; }

/* ── SHOW HAMBURGER ON MOBILE ── */
@media (max-width: 768px) {
  .nav-hamburger { display: flex; }
  .nav-links { display: none !important; }
}
</style>`;

const FOOTER = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="${root}index.html" class="nav-logo">
          <div class="nav-logo-mark">${LOGO_SVG}</div>
          <span class="nav-logo-text">RAILON</span>
        </a>
        <p>Digital payment infrastructure connecting regulated payment providers, compliance tools, and global banking networks into one scalable solution.</p>
      </div>
      <div class="footer-col">
        <h5>Platform</h5>
        <ul>
          <li><a href="${root}services.html">Services</a></li>
          <li><a href="${root}pricing.html">Pricing</a></li>
          <li><a href="${root}compliance.html">Compliance</a></li>
          <li><a href="${root}contact.html">API Access</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Company</h5>
        <ul>
          <li><a href="${root}about.html">About Us</a></li>
          <li><a href="${root}contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Legal</h5>
        <ul>
          <li><a href="${root}legal/terms.html">Terms &amp; Conditions</a></li>
          <li><a href="${root}legal/privacy.html">Privacy Policy</a></li>
          <li><a href="${root}legal/aml.html">AML Policy</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="footer-disc">Railon operates as a non-custodial technology infrastructure provider. All regulated financial activities are conducted by licensed partners. Registered in Mexico. &copy; 2026 Railon.</p>
      <div class="footer-legal-links">
        <a href="${root}legal/terms.html">Terms</a>
        <a href="${root}legal/privacy.html">Privacy</a>
        <a href="${root}legal/aml.html">AML</a>
      </div>
    </div>
  </div>
</footer>`;

document.getElementById('nav-placeholder').innerHTML = NAV;
document.getElementById('footer-placeholder').innerHTML = FOOTER;

// ── HAMBURGER LOGIC ──
document.addEventListener('DOMContentLoaded', () => {
  const btn     = document.getElementById('nav-hamburger');
  const drawer  = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-overlay');

  function openMenu() {
    btn.classList.add('open');
    drawer.classList.add('open');
    overlay.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    btn.classList.remove('open');
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', () => btn.classList.contains('open') ? closeMenu() : openMenu());
  overlay.addEventListener('click', closeMenu);

  // Close on link click
  document.querySelectorAll('.mobile-nav-links a, .mobile-cta').forEach(a => {
    a.addEventListener('click', closeMenu);
  });

  // Close on ESC
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  // Active link highlight
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav-links a').forEach(link => {
    if (link.getAttribute('href') === path || link.getAttribute('href') === root + path) {
      link.classList.add('active');
    }
  });

  // Nav scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('main-nav');
    if (nav) nav.style.background = window.scrollY > 50
      ? 'rgba(6,13,26,0.98)'
      : 'rgba(6,13,26,0.85)';
  });
});
