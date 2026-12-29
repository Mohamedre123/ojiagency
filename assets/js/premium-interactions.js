/* ============================================================
   OJI AGENCY – Interactions & Animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── AOS ── */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 550,
      once: true,
      easing: 'ease-out-cubic',
      offset: 60,
      disable: window.innerWidth < 768
    });
  }

  /* ── Canvas Particle Background ── */
  initParticles();

  /* ── Custom Cursor ── */
  initCursor();

  /* ── Navbar scroll effect ── */
  const nav = document.querySelector('.main-nav');
  if (nav) {
    /* rAF-throttled and only written when the state actually flips, so a
       scroll no longer forces a style recalc on every single event. */
    let navTicking = false, navScrolled = false;
    window.addEventListener('scroll', () => {
      if (navTicking) return;
      navTicking = true;
      requestAnimationFrame(() => {
        const next = window.scrollY > 40;
        if (next !== navScrolled) {
          navScrolled = next;
          nav.classList.toggle('scrolled', next);
        }
        navTicking = false;
      });
    }, { passive: true });
  }

  /* ── Mobile Sidebar ── */
  initSidebar();

  /* ── Floating WhatsApp Button (all pages) ── */
  initFloatingWhatsApp();

  /* ── Inject "أنظمتنا" dropdown into desktop nav (all pages) ── */
  injectSystemsNavLink();

  /* ── Inject Quiz link into desktop nav (all pages) ── */
  injectQuizNavLink();

  /* ── Animated Numbers ── */
  initCounters();

  /* ── Magnetic Buttons ── */
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.btn-primary,.btn-ghost,.btn-fill-pkg,.btn-outline-pkg,.nav-cta,.sidebar-cta,.submit-btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.25;
        const y = (e.clientY - r.top - r.height / 2) * 0.25;
        btn.style.transform = `translate3d(${x}px,${y}px,0) scale(1.04)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ── Smooth anchor scrolling ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = (document.querySelector('.main-nav') || {offsetHeight: 74}).offsetHeight;
      window.scrollTo({ top: target.offsetTop - navH - 20, behavior: 'smooth' });
    });
  });

});

/* ─────────────────────────────────────────────
   PARTICLES CANVAS
───────────────────────────────────────────── */
function initParticles() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;


  const isMobile = window.innerWidth < 768;

  const canvas = document.createElement('canvas');
  canvas.id = 'oji-canvas';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.25);
  let W, H, particles = [];

  const COUNT      = isMobile ? 40 : 75;
  const LINK_DIST  = 0; // no constellation lines: budget goes to brighter stars + meteors
  const LINK_DIST2 = LINK_DIST * LINK_DIST;
  const TARGET_FPS = 30;
  const FRAME_MS   = 1000 / TARGET_FPS;
  const COLORS = ['rgba(255,255,255,', 'rgba(255,255,255,', 'rgba(240,214,255,', 'rgba(224,138,194,', 'rgba(186,120,230,'];

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() < 0.18 ? Math.random() * 1.4 + 1.6 : Math.random() * 1.3 + 0.5,
      dx: (Math.random() - 0.5) * 0.9,
      dy: (Math.random() - 0.5) * 0.9,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      opacity: Math.random() * 0.45 + 0.45,
      life: Math.random()
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, createParticle);
  }

  const planets = Array.from({ length: isMobile ? 3 : 5 }, function (_, i) {
    return { x: Math.random(), y: Math.random(), r: 26 + Math.random() * 46,
             dx: (Math.random() - 0.5) * 0.00035, dy: (Math.random() - 0.5) * 0.00025,
             hue: ['166,74,201', '106,27,154', '224,138,194'][i % 3] };
  });

  let meteors = [], nextMeteor = 1200 + Math.random() * 2500;
  function spawnMeteor() {
    const fromLeft = Math.random() < 0.5;
    meteors.push({ x: Math.random() * W * 0.7 + (fromLeft ? 0 : W * 0.3), y: Math.random() * H * 0.35,
      vx: (fromLeft ? 1 : -1) * (7 + Math.random() * 5), vy: 4 + Math.random() * 3,
      life: 0, max: 55 + Math.random() * 25 });
  }
  let lastT = 0;
  function draw(t) {
    if (document.hidden) { requestAnimationFrame(draw); return; }
    if (t - lastT < FRAME_MS) { requestAnimationFrame(draw); return; }
    lastT = t;
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < planets.length; i++) {
      const pl = planets[i];
      pl.x += pl.dx; pl.y += pl.dy;
      if (pl.x < -0.15) pl.x = 1.15; else if (pl.x > 1.15) pl.x = -0.15;
      if (pl.y < -0.15) pl.y = 1.15; else if (pl.y > 1.15) pl.y = -0.15;
      const px = pl.x * W, py = pl.y * H;
      const g = ctx.createRadialGradient(px - pl.r * 0.35, py - pl.r * 0.35, pl.r * 0.1, px, py, pl.r);
      g.addColorStop(0, 'rgba(' + pl.hue + ',0.30)');
      g.addColorStop(0.7, 'rgba(' + pl.hue + ',0.10)');
      g.addColorStop(1, 'rgba(' + pl.hue + ',0)');
      ctx.beginPath(); ctx.arc(px, py, pl.r, 0, Math.PI * 2);
      ctx.fillStyle = g; ctx.fill();
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.dx;
      p.y += p.dy;
      p.life += 0.012;
      p.opacity = 0.55 + Math.sin(p.life) * 0.4;

      if (p.x < -10) p.x = W + 10;
      else if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      else if (p.y > H + 10) p.y = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.opacity + ')';
      ctx.fill();
    }

    if (LINK_DIST > 0) {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST2) {
            const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.08;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(166,74,201,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
    }

    // shooting stars: one every few seconds, cheap gradient streak
    nextMeteor -= FRAME_MS;
    if (nextMeteor <= 0 && meteors.length < 2) { spawnMeteor(); nextMeteor = 2600 + Math.random() * 4200; }
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i]; m.x += m.vx; m.y += m.vy; m.life++;
      const fade = Math.sin(Math.min(m.life / m.max, 1) * Math.PI);
      const tx = m.x - m.vx * 14, ty = m.y - m.vy * 14;
      const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
      g.addColorStop(0, 'rgba(255,255,255,' + (0.95 * fade) + ')');
      g.addColorStop(0.25, 'rgba(224,138,194,' + (0.55 * fade) + ')');
      g.addColorStop(1, 'rgba(166,74,201,0)');
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty);
      ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.stroke();
      ctx.beginPath(); ctx.arc(m.x, m.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,' + fade + ')'; ctx.fill();
      if (m.life >= m.max || m.x < -160 || m.x > W + 160 || m.y > H + 60) meteors.splice(i, 1);
    }

    requestAnimationFrame(draw);
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { lastT = 0; requestAnimationFrame(draw); }
  });

  init();
  requestAnimationFrame(draw);
}

/* ─────────────────────────────────────────────
   CUSTOM CURSOR
───────────────────────────────────────────── */
function initCursor() {
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  if (!window.matchMedia('(pointer: fine)').matches) {
    dot.style.display = 'none';
    ring.style.display = 'none';
    document.body.style.cursor = 'auto';
    document.querySelectorAll('a,button').forEach(el => el.style.cursor = 'pointer');
    return;
  }

  let mx = 0, my = 0, rx = 0, ry = 0;

  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;
  }, { passive: true });

  (function animateRing() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
    requestAnimationFrame(animateRing);
  })();

  document.querySelectorAll('a,button,.svc-card,.pkg-card,.g-card,.testi-card,.portfolio-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
}

/* ─────────────────────────────────────────────
   MOBILE SIDEBAR
───────────────────────────────────────────── */
function initSidebar() {
  // Determine path prefixes
  // pg  = prefix for files inside pages/ folder
  // rt  = prefix for files at root level (index.html, assets/)
  const isRoot = !window.location.pathname.includes('/pages/');
  const pg = isRoot ? 'pages/' : '';   // pages/X.html  OR  X.html (same dir)
  const rt = isRoot ? '' : '../';      // index.html    OR  ../index.html

  const sidebarExists = document.querySelector('.mobile-sidebar');
  if (!sidebarExists) {
    const html = `
      <div class="mobile-overlay"></div>
      <aside class="mobile-sidebar" dir="rtl">
        <button class="sidebar-close" aria-label="إغلاق القائمة">×</button>
        <div class="sidebar-logo">
          <a href="${rt}index.html">
            <img src="${rt}assets/images/Untitled (1).png" alt="OJI Logo">
          </a>
        </div>
        <nav class="sidebar-links">
          <a href="${rt}index.html">الرئيسية</a>

          <div class="sidebar-dropdown">
            <a href="#" class="sidebar-dropdown-toggle">
              <span>خدماتنا</span>
              <svg class="sidebar-toggle" width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 5l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
            <div class="sidebar-sub">
              <a href="${pg}digital-marketing.html">التسويق الإلكتروني</a>
              <a href="${pg}real-estate-marketing.html">التسويق العقاري</a>
              <a href="${pg}restaurant-marketing.html">تسويق المطاعم والكافيهات</a>
              <a href="${pg}medical-marketing.html">تسويق العيادات والمراكز الطبية</a>
            </div>
          </div>

          <div class="sidebar-dropdown">
            <a href="#" class="sidebar-dropdown-toggle">
              <span>أنظمتنا</span>
              <svg class="sidebar-toggle" width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 5l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
            <div class="sidebar-sub">
              <a href="${pg}oji-brain.html">🧠 Oji Brain</a>
              <a href="${pg}oji-builder.html">⚡ Oji Builder</a>
            </div>
          </div>

          <a href="${rt}index.html#packages">الباقات</a>
          <a href="${rt}index.html#testimonials">آراء شركائنا</a>
          <a href="${pg}portfolio.html">أعمالنا</a>
          <a href="${pg}contact.html">تواصل معنا</a>
          <a href="${pg}quote.html">عرض سعر</a>
          <a href="${pg}packages-quiz.html">🎯 اعرف باقتك المثالية</a>
        </nav>
        <div class="sidebar-footer">
          <a href="https://wa.me/966576913063" class="sidebar-cta">استشارة مجانية مجاناً 💬</a>
        </div>
      </aside>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
  }

  const overlay  = document.querySelector('.mobile-overlay');
  const sidebar  = document.querySelector('.mobile-sidebar');
  const hamburger = document.querySelector('.hamburger');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('open');
    if (hamburger) hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    if (hamburger) hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', e => {
    if (e.target.closest('.hamburger'))       { openSidebar(); return; }
    if (e.target.closest('.sidebar-close'))   { closeSidebar(); return; }
    if (e.target.matches('.mobile-overlay'))  { closeSidebar(); return; }

    // Dropdown toggle
    const toggle = e.target.closest('.sidebar-dropdown-toggle');
    if (toggle) {
      e.preventDefault();
      const sub = toggle.closest('.sidebar-dropdown')?.querySelector('.sidebar-sub');
      if (sub) sub.classList.toggle('open');
      return;
    }

    // Close on link click (not dropdown toggles)
    const link = e.target.closest('.mobile-sidebar a:not(.sidebar-dropdown-toggle)');
    if (link) closeSidebar();
  });
}

/* ─────────────────────────────────────────────
   ANIMATED NUMBER COUNTERS
───────────────────────────────────────────── */
function initCounters() {
  const items = document.querySelectorAll('.animated-number');
  if (!items.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.getAttribute('data-target') || 0);
      const suffix = el.getAttribute('data-suffix') || (target > 50 ? '%' : '+');
      let current = 0;
      const step = target / 55;

      const update = () => {
        current += step;
        if (current < target) {
          el.textContent = Math.ceil(current) + suffix;
          requestAnimationFrame(update);
        } else {
          el.textContent = target + suffix;
        }
      };
      update();
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });

  items.forEach(el => obs.observe(el));
}

/* ─────────────────────────────────────────────
   COUNTDOWN TIMER
───────────────────────────────────────────── */
function initCountdown(daysFromNow = 45) {
  const deadline = Date.now() + daysFromNow * 86400000;

  const dEl = document.getElementById('days');
  const hEl = document.getElementById('hours');
  const mEl = document.getElementById('minutes');
  const sEl = document.getElementById('seconds');

  if (!sEl) return;

  function tick() {
    let t = Math.max(0, deadline - Date.now());
    const days    = Math.floor(t / 86400000);
    const hours   = Math.floor((t % 86400000) / 3600000);
    const minutes = Math.floor((t % 3600000) / 60000);
    const seconds = Math.floor((t % 60000) / 1000);

    if (dEl) dEl.textContent = days;
    if (hEl) hEl.textContent = String(hours).padStart(2,'0');
    if (mEl) mEl.textContent = String(minutes).padStart(2,'0');
    if (sEl) sEl.textContent = String(seconds).padStart(2,'0');

    if (t > 0) setTimeout(tick, 1000);
  }
  tick();
}

/* ─────────────────────────────────────────────
   FLOATING WHATSAPP BUTTON (injected on every page)
───────────────────────────────────────────── */
function initFloatingWhatsApp() {
  if (document.querySelector('.fab-whatsapp')) return;
  const a = document.createElement('a');
  a.className = 'fab-whatsapp';
  a.href = 'https://wa.me/966576913063';
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', 'تواصل معنا عبر واتساب');
  a.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.15-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.015c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c0-5.445 4.439-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
    </svg>
  `;
  document.body.appendChild(a);
}

/* ─────────────────────────────────────────────
   INJECT "أنظمتنا" DROPDOWN INTO DESKTOP NAV
───────────────────────────────────────────── */
function injectSystemsNavLink() {
  const menu = document.querySelector('.main-nav .nav-menu');
  if (!menu) return;

  const isRoot = !window.location.pathname.includes('/pages/');
  const pg = isRoot ? 'pages/' : '';
  const path = window.location.pathname;
  const onBrain   = path.endsWith('oji-brain.html');
  const onBuilder = path.endsWith('oji-builder.html');

  // Remove any pre-existing systems item so position stays consistent
  menu.querySelectorAll('.systems-nav-item').forEach(li => li.remove());

  const li = document.createElement('li');
  li.className = 'dropdown systems-nav-item';
  li.innerHTML = `
    <a href="#"${onBrain || onBuilder ? ' class="active"' : ''}>أنظمتنا
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style="vertical-align:middle;margin-right:4px">
        <path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </a>
    <div class="dropdown-panel">
      <a href="${pg}oji-brain.html">🧠 Oji Brain<span class="dp-sub">عقل مشروعك الإبداعي بالذكاء الاصطناعي</span></a>
      <a href="${pg}oji-builder.html">⚡ Oji Builder<span class="dp-sub">من فكرة إلى موقع كامل في دقائق</span></a>
    </div>
  `;

  // Place it right after the "خدماتنا" dropdown; otherwise append
  const servicesLi = menu.querySelector('li.dropdown:not(.systems-nav-item)');
  if (servicesLi) servicesLi.insertAdjacentElement('afterend', li);
  else menu.appendChild(li);
}

/* ─────────────────────────────────────────────
   INJECT QUIZ LINK INTO DESKTOP NAV
───────────────────────────────────────────── */
function injectQuizNavLink() {
  const menu = document.querySelector('.main-nav .nav-menu');
  if (!menu) return;

  const isRoot = !window.location.pathname.includes('/pages/');
  const href = (isRoot ? 'pages/' : '') + 'packages-quiz.html';
  const isCurrent = window.location.pathname.endsWith('packages-quiz.html');

  // Remove any pre-existing quiz links so we control position consistently
  menu.querySelectorAll('a[href*="packages-quiz.html"]').forEach(a => {
    const li = a.closest('li');
    if (li) li.remove();
  });

  const li = document.createElement('li');
  li.className = 'quiz-nav-item';
  li.innerHTML = `<a href="${href}"${isCurrent ? ' class="active"' : ''}>🎯 اعرف باقتك</a>`;
  menu.appendChild(li);
}

/* Fail-safe: if AOS CDN fails, never leave content invisible */
window.addEventListener('load', function () {
  setTimeout(function () {
    if (typeof AOS === 'undefined') {
      document.querySelectorAll('[data-aos]').forEach(function (el) {
        el.style.opacity = '1'; el.style.transform = 'none';
      });
    }
  }, 1200);
});

/* Count-up animation for stat numbers — settles on the exact original text */
(function(){
  var els=document.querySelectorAll('.stat-num,.p-stat-num');
  if(!els.length) return;
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fmt(v,dec,comma){
    var s=v.toFixed(dec);
    if(comma){var p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');s=p.join('.');}
    return s;
  }
  function animate(el){
    var original=el.textContent.trim();
    var tokens=[];var re=/\d[\d,]*(?:\.\d+)?/g;var m;
    while((m=re.exec(original))!==null){
      var raw=m[0];var dec=(raw.split('.')[1]||'').length;
      tokens.push({index:m.index,raw:raw,value:parseFloat(raw.replace(/,/g,'')),dec:dec,comma:raw.indexOf(',')>-1});
    }
    if(!tokens.length||reduced){el.textContent=original;return;}
    var dur=1500,start=null;
    function frame(ts){
      if(!start)start=ts;
      var t=Math.min((ts-start)/dur,1);
      var e=1-Math.pow(1-t,3);
      if(t>=1){el.textContent=original;return;}
      var out='',last=0;
      tokens.forEach(function(tok){
        out+=original.slice(last,tok.index)+fmt(tok.value*e,tok.dec,tok.comma);
        last=tok.index+tok.raw.length;
      });
      out+=original.slice(last);
      el.textContent=out;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){animate(en.target);io.unobserve(en.target);}
      });
    },{threshold:.35});
    els.forEach(function(el){io.observe(el);});
  }else{els.forEach(animate);}
})();

/* OJI v22 — gallery viewer + true lightbox:
   stage slide animation, fullscreen full-quality image, click image
   to advance, double-click / button / pinch / wheel zoom with pan,
   swipe + arrows + keyboard, smooth directional transitions. */
(function () {
  function build(gallery) {
    var shots = gallery.querySelectorAll('.project-shot img');
    if (!shots.length) return;
    var items = Array.prototype.filter.call(shots, function (img) {
      return !/cover\.jpg/.test(img.getAttribute('src') || '');
    });
    if (!items.length) items = Array.prototype.slice.call(shots);
    var srcs = items.map(function (img) { return img.getAttribute('src'); });
    var alts = items.map(function (img) { return img.getAttribute('alt') || ''; });
    var idx = 0, animating = false;

    var stage = document.createElement('div');
    stage.className = 'gv-stage';
    stage.innerHTML =
      '<img class="gv-img gv-a" alt="" decoding="async">' +
      '<img class="gv-img gv-b" alt="" decoding="async">' +
      '<button type="button" class="gv-arrow gv-prev" aria-label="السابق">&#8594;</button>' +
      '<button type="button" class="gv-arrow gv-next" aria-label="التالي">&#8592;</button>' +
      '<span class="gv-count"></span>' +
      '<button type="button" class="gv-open">عرض بالحجم الكامل</button>';
    var thumbs = document.createElement('div');
    thumbs.className = 'gv-thumbs';
    srcs.forEach(function (src, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'gv-thumb';
      b.setAttribute('aria-label', 'صورة ' + (i + 1));
      b.innerHTML = '<img loading="lazy" decoding="async" src="' + src + '" alt="">';
      b.addEventListener('click', function () { show(i, i > idx ? 1 : -1); });
      thumbs.appendChild(b);
    });
    gallery.appendChild(stage); gallery.appendChild(thumbs);

    var layers = [stage.querySelector('.gv-a'), stage.querySelector('.gv-b')];
    var front = 0;
    var count = stage.querySelector('.gv-count');
    var thumbEls = thumbs.querySelectorAll('.gv-thumb');
    var preloaded = {};
    function preload(i) {
      i = (i + srcs.length) % srcs.length;
      if (preloaded[i]) return; preloaded[i] = true;
      var im = new Image(); im.decoding = 'async'; im.src = srcs[i];
    }
    function show(i, dir) {
      var next = (i + srcs.length) % srcs.length;
      if (next === idx && layers[front].src) { sync(); return; }
      dir = dir || 1;
      var back = layers[1 - front], cur = layers[front];
      back.src = srcs[next]; back.alt = alts[next];
      back.className = 'gv-img ' + (1 - front ? 'gv-b' : 'gv-a') + ' gv-enter';
      back.style.transform = 'translateX(' + (dir * 46) + 'px) scale(.985)';
      back.style.opacity = '0';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          back.style.transform = 'translateX(0) scale(1)';
          back.style.opacity = '1';
          cur.style.transform = 'translateX(' + (dir * -46) + 'px) scale(.985)';
          cur.style.opacity = '0';
        });
      });
      front = 1 - front; idx = next; sync();
      preload(idx + 1); preload(idx - 1);
    }
    function sync() {
      count.textContent = (idx + 1) + ' / ' + srcs.length;
      thumbEls.forEach(function (t, j) { t.classList.toggle('on', j === idx); });
      var active = thumbEls[idx];
      if (active) active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }
    stage.querySelector('.gv-prev').addEventListener('click', function () { show(idx - 1, -1); });
    stage.querySelector('.gv-next').addEventListener('click', function () { show(idx + 1, 1); });

    /* ---- lightbox ---- */
    var lb = null, lbImg = null, lbCount = null, zoom = 1, panX = 0, panY = 0;
    function applyZoom() {
      lbImg.style.transform = 'translate(' + panX + 'px,' + panY + 'px) scale(' + zoom + ')';
      lbImg.classList.toggle('zoomed', zoom > 1);
    }
    function setLb(i, dir) {
      idx = (i + srcs.length) % srcs.length;
      zoom = 1; panX = 0; panY = 0;
      lbImg.style.transition = 'none';
      lbImg.style.opacity = '0';
      lbImg.style.transform = 'translateX(' + ((dir || 1) * 56) + 'px) scale(.98)';
      lbImg.src = srcs[idx]; lbImg.alt = alts[idx];
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          lbImg.style.transition = 'transform .38s cubic-bezier(.22,.9,.3,1),opacity .3s ease';
          lbImg.style.opacity = '1';
          applyZoom();
        });
      });
      lbCount.textContent = (idx + 1) + ' / ' + srcs.length;
      sync(); preload(idx + 1); preload(idx - 1);
      var cur = layers[front];
      cur.src = srcs[idx]; cur.style.transform = 'translateX(0) scale(1)'; cur.style.opacity = '1';
      layers[1 - front].style.opacity = '0';
    }
    function openLb() {
      if (!lb) {
        lb = document.createElement('div');
        lb.className = 'oji-lb';
        lb.innerHTML =
          '<button type="button" class="oji-lb-close" aria-label="إغلاق">×</button>' +
          '<button type="button" class="oji-lb-zoom" aria-label="تكبير">+</button>' +
          '<button type="button" class="oji-lb-arrow oji-lb-prev" aria-label="السابق">&#8594;</button>' +
          '<div class="oji-lb-frame"><img alt="" decoding="async" draggable="false"></div>' +
          '<button type="button" class="oji-lb-arrow oji-lb-next" aria-label="التالي">&#8592;</button>' +
          '<span class="oji-lb-count"></span>' +
          '<span class="oji-lb-hint">دوس على الصورة للتقليب · دوس مرتين للتكبير · دوس بره الصورة للخروج</span>';
        document.body.appendChild(lb);
        lbImg = lb.querySelector('img');
        lbCount = lb.querySelector('.oji-lb-count');
        lb.querySelector('.oji-lb-close').addEventListener('click', closeLb);
        lb.querySelector('.oji-lb-prev').addEventListener('click', function () { setLb(idx - 1, -1); });
        lb.querySelector('.oji-lb-next').addEventListener('click', function () { setLb(idx + 1, 1); });
        lb.querySelector('.oji-lb-zoom').addEventListener('click', function () {
          zoom = zoom > 1 ? 1 : 2.4; panX = 0; panY = 0;
          lbImg.style.transition = 'transform .32s ease'; applyZoom();
        });
        lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('oji-lb-frame')) closeLb(); });
        var downX = null, downY = null, moved = false, lastTap = 0, pinchD = 0;
        lbImg.addEventListener('pointerdown', function (e) {
          downX = e.clientX; downY = e.clientY; moved = false;
          lbImg.setPointerCapture(e.pointerId);
        });
        lbImg.addEventListener('pointermove', function (e) {
          if (downX === null) return;
          var dx = e.clientX - downX, dy = e.clientY - downY;
          if (Math.abs(dx) + Math.abs(dy) > 8) moved = true;
          if (zoom > 1 && moved) {
            panX += dx; panY += dy; downX = e.clientX; downY = e.clientY;
            lbImg.style.transition = 'none'; applyZoom();
          }
        });
        lbImg.addEventListener('pointerup', function (e) {
          if (downX === null) return;
          var dx = e.clientX - downX;
          var wasMoved = moved; downX = null;
          if (zoom > 1) return;
          if (wasMoved && Math.abs(dx) > 45) { setLb(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); return; }
          if (!wasMoved) {
            var now = Date.now();
            if (now - lastTap < 320) {
              zoom = 2.4; lbImg.style.transition = 'transform .32s ease'; applyZoom(); lastTap = 0;
            } else {
              lastTap = now;
              setTimeout(function () {
                if (lastTap && Date.now() - lastTap >= 320 && zoom === 1) setLb(idx + 1, 1);
              }, 330);
            }
          }
        });
        lbImg.addEventListener('wheel', function (e) {
          e.preventDefault();
          zoom = Math.min(4, Math.max(1, zoom + (e.deltaY < 0 ? .35 : -.35)));
          if (zoom === 1) { panX = 0; panY = 0; }
          lbImg.style.transition = 'transform .18s ease'; applyZoom();
        }, { passive: false });
        lb.addEventListener('touchmove', function (e) {
          if (e.touches.length === 2) {
            var d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX,
                               e.touches[0].clientY - e.touches[1].clientY);
            if (pinchD) {
              zoom = Math.min(4, Math.max(1, zoom * d / pinchD));
              if (zoom === 1) { panX = 0; panY = 0; }
              lbImg.style.transition = 'none'; applyZoom();
            }
            pinchD = d; e.preventDefault();
          }
        }, { passive: false });
        lb.addEventListener('touchend', function () { pinchD = 0; }, { passive: true });
        document.addEventListener('keydown', function (e) {
          if (!lb.classList.contains('open')) return;
          if (e.key === 'Escape') closeLb();
          if (e.key === 'ArrowRight') setLb(idx - 1, -1);
          if (e.key === 'ArrowLeft') setLb(idx + 1, 1);
        });
      }
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
      setLb(idx, 1);
    }
    function closeLb() {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    }
    layers.forEach(function (im) { im.addEventListener('click', openLb); });
    stage.querySelector('.gv-open').addEventListener('click', openLb);

    var touchX = null;
    stage.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      touchX = null;
    }, { passive: true });

    layers[0].src = srcs[0]; layers[0].style.opacity = '1';
    sync(); preload(1); preload(srcs.length - 1);
  }
  function init() { document.querySelectorAll('.project-gallery').forEach(build); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* OJI v28 — whole project card opens the project (text or image),
   buttons keep their own actions. */
(function () {
  function init() {
    document.querySelectorAll('.portfolio-card').forEach(function (card) {
      var link = card.querySelector('.btn-gallery') || card.querySelector('.portfolio-img');
      if (!link) return;
      card.classList.add('card-clickable');
      card.addEventListener('click', function (e) {
        if (e.target.closest('a,button')) return;
        if (window.getSelection && String(window.getSelection())) return;
        window.location.href = link.href;
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
