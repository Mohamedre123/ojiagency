/* ============================================================
   OJI AGENCY – Interactions & Animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── AOS ── */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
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
  initCarouselArrows();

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
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.createElement('canvas');
  canvas.id = 'oji-canvas';
  canvas.setAttribute('aria-hidden','true');
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d', { alpha: true });
  const fine = window.matchMedia('(pointer: fine)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, fine ? 1.25 : 1);
  let W = 0, H = 0, stars = [], planets = [], meteors = [];
  const pointer = { x: -9999, y: -9999, active: false };
  const COLORS = ['255,255,255','255,255,255','255,255,255','216,180,254','201,154,214','167,139,250'];

  // Pre-rendered glow sprite: no shadowBlur in the frame loop (that was the frame-drop source).
  const glow = document.createElement('canvas'); glow.width = glow.height = 64;
  const gtx = glow.getContext('2d');
  const gg = gtx.createRadialGradient(32,32,0,32,32,32);
  gg.addColorStop(0,'rgba(216,180,254,.85)'); gg.addColorStop(.35,'rgba(140,57,159,.35)'); gg.addColorStop(1,'rgba(110,24,136,0)');
  gtx.fillStyle = gg; gtx.fillRect(0,0,64,64);

  function planetSprite(r, c1, c2, ring) {
    const s = Math.ceil(r * (ring ? 5.2 : 4.0));
    const c = document.createElement('canvas'); c.width = c.height = s;
    const x = c.getContext('2d'), cx = s/2, cy = s/2;
    const halo = x.createRadialGradient(cx,cy,r*.6,cx,cy,r*1.9);
    halo.addColorStop(0,'rgba(140,57,159,.28)'); halo.addColorStop(1,'rgba(110,24,136,0)');
    x.fillStyle = halo; x.beginPath(); x.arc(cx,cy,r*1.9,0,6.283); x.fill();
    const body = x.createRadialGradient(cx-r*.45,cy-r*.5,r*.15,cx,cy,r*1.15);
    body.addColorStop(0,c1); body.addColorStop(.55,c2); body.addColorStop(1,'#160a24');
    x.fillStyle = body; x.beginPath(); x.arc(cx,cy,r,0,6.283); x.fill();
    x.save(); x.beginPath(); x.arc(cx,cy,r,0,6.283); x.clip();
    x.fillStyle = 'rgba(255,255,255,.10)';
    for (let i=-2;i<3;i++){ x.beginPath(); x.ellipse(cx, cy+i*r*.34, r, r*.13, -.18, 0, 6.283); x.fill(); }
    x.restore();
    if (ring) {
      x.save(); x.translate(cx,cy); x.rotate(-.32);
      x.strokeStyle='rgba(216,180,254,.75)'; x.lineWidth=Math.max(1.4,r*.10);
      x.beginPath(); x.ellipse(0,0,r*1.85,r*.48,0,0,6.283); x.stroke();
      x.strokeStyle='rgba(140,57,159,.45)'; x.lineWidth=Math.max(1,r*.06);
      x.beginPath(); x.ellipse(0,0,r*2.2,r*.58,0,0,6.283); x.stroke();
      x.restore();
    }
    return c;
  }

  function resize() {
    const nw = innerWidth, nh = innerHeight;
    // Mobile URL-bar show/hide fires resize with height-only change:
    // regenerating stars/planets then makes the whole background jump/freeze.
    if (W && nw === W && Math.abs(nh - H) < 180) return;
    const sx = W ? nw / W : 1, sy = H ? nh / H : 1;
    W = nw; H = nh;
    canvas.width = Math.round(W*dpr); canvas.height = Math.round(H*dpr);
    canvas.style.width = W+'px'; canvas.style.height = H+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if (stars.length) { // preserve field on real resize, just scale positions
      for (const s of stars) { s.hx *= sx; s.hy *= sy; }
      return;
    }
    const n = Math.min(fine ? 230 : 140, Math.round(W*H/(fine ? 7600 : 9000)));
    stars = Array.from({length:n}, () => ({
      hx: Math.random()*W, hy: Math.random()*H, ox: 0, oy: 0, vx: 0, vy: 0,
      r: Math.random()*1.15+.3, z: Math.random()*.85+.15,
      tw: Math.random()*6.283, sp: .003+Math.random()*.007,
      drift: .02+Math.random()*.07, ang: Math.random()*6.283, c: COLORS[(Math.random()*COLORS.length)|0]
    }));
    const defs = [
      [.10,.20,26,'#e9d5ff','#7e22ce',true,.9],[.88,.16,18,'#f5d0fe','#a21caf',false,.7],
      [.80,.78,34,'#ddd6fe','#6d28d9',true,.55],[.16,.84,15,'#fae8ff','#9333ea',false,.8],
      [.58,.10,11,'#ede9fe','#8b5cf6',false,.65],[.38,.92,20,'#f3e8ff','#7c3aed',true,.45],
      [.95,.52,12,'#e9d5ff','#a855f7',false,.6]
    ];
    planets = defs.map(d => ({ fx:d[0], fy:d[1], r:d[2]*(fine?1:.72), img:planetSprite(d[2]*(fine?1:.72),d[3],d[4],d[5]),
      z:d[6], ox:0, oy:0, vx:0, vy:0, ph:Math.random()*6.283, fx2:.6+Math.random()*.9, fy2:.5+Math.random()*.9, amp:16+Math.random()*20 }));
  }

  function spawnMeteor() {
    // Real meteors: any direction, fast, brief.
    const ang = Math.random()*Math.PI*2;
    const sp = 5.5 + Math.random()*4.5;
    const edge = (Math.random()*4)|0;
    let x, y;
    if (edge===0){ x=Math.random()*W; y=-30; } else if (edge===1){ x=W+30; y=Math.random()*H; }
    else if (edge===2){ x=Math.random()*W; y=H+30; } else { x=-30; y=Math.random()*H; }
    // Bias the heading into the screen so it crosses the view.
    const toCx = W/2-x, toCy = H/2-y, base = Math.atan2(toCy,toCx);
    const a = base + (Math.random()-.5)*1.5;
    meteors.push({ x, y, vx: Math.cos(a)*sp, vy: Math.sin(a)*sp, life: 1, decay: .006+Math.random()*.007, len: 16+Math.random()*14 });
  }

  let last = 0, nextMeteor = 2600;
  function draw(t) {
    requestAnimationFrame(draw);
    if (document.hidden || !W) { last = t; return; }
    const dt = Math.min(2.2, Math.max(.4, (t-last)/16.667 || 1)); last = t;
    ctx.clearRect(0,0,W,H);
    const R = fine ? 190 : 150, R2 = R*R;

    // Planets: drift, parallax, attracted toward pointer, spring home when it leaves.
    for (const p of planets) {
      p.ph += .0011*dt;
      const hx = p.fx*W + Math.sin(p.ph*p.fx2)*p.amp*p.z, hy = p.fy*H + Math.cos(p.ph*p.fy2)*p.amp*.75*p.z;
      let ax = -p.ox*.006, ay = -p.oy*.006;
      if (pointer.active) {
        const dx = pointer.x-(hx+p.ox), dy = pointer.y-(hy+p.oy), d = Math.hypot(dx,dy) || 1;
        const pull = Math.max(0, 1-d/(R*2.6)) * .018 * p.z;
        ax += dx/d*pull*4; ay += dy/d*pull*4;
      }
      p.vx = (p.vx+ax*dt)*Math.pow(.955,dt); p.vy = (p.vy+ay*dt)*Math.pow(.955,dt);
      p.ox += p.vx*dt; p.oy += p.vy*dt;
      const s = p.img.width;
      ctx.globalAlpha = .78;
      ctx.drawImage(p.img, hx+p.ox-s/2, hy+p.oy-s/2);
    }
    ctx.globalAlpha = 1;

    // Stars: home position + spring offset; nearby stars gather toward pointer, release on leave.
    for (const s of stars) {
      s.tw += s.sp*dt;
      s.hx += Math.cos(s.ang)*s.drift*s.z*dt; s.hy += Math.sin(s.ang)*s.drift*s.z*dt; if (s.hx < -6) s.hx = W+6; if (s.hx > W+6) s.hx = -6; if (s.hy < -6) s.hy = H+6; if (s.hy > H+6) s.hy = -6;
      let ax = -s.ox*.010, ay = -s.oy*.010, near = 0;
      if (pointer.active) {
        const dx = pointer.x-(s.hx+s.ox), dy = pointer.y-(s.hy+s.oy), d2 = dx*dx+dy*dy;
        if (d2 < R2) { const d = Math.sqrt(d2)||1; near = 1-d/R; const f = near*near*.13*s.z; ax += dx/d*f; ay += dy/d*f; }
      }
      s.vx = (s.vx+ax*dt)*Math.pow(.94,dt); s.vy = (s.vy+ay*dt)*Math.pow(.94,dt);
      s.ox += s.vx*dt; s.oy += s.vy*dt;
      const x = s.hx+s.ox, y = s.hy+s.oy;
      const a = .38+.42*Math.abs(Math.sin(s.tw)) + near*.35;
      if (near > .12 || s.r > 1.45) { const gs = (s.r+near*2.2)*9; ctx.globalAlpha = Math.min(.8,a); ctx.drawImage(glow,x-gs/2,y-gs/2,gs,gs); ctx.globalAlpha = 1; }
      ctx.beginPath(); ctx.arc(x,y,s.r+near*1.1,0,6.283);
      ctx.fillStyle = 'rgba('+s.c+','+Math.min(1,a).toFixed(3)+')'; ctx.fill();
    }

    if (!reduced) {
      nextMeteor -= dt*16.667;
      if (nextMeteor <= 0) { spawnMeteor(); if (Math.random()<.12) spawnMeteor(); nextMeteor = 3200+Math.random()*5200; }
      for (let i=meteors.length-1;i>=0;i--) {
        const m = meteors[i];
        m.x += m.vx*dt; m.y += m.vy*dt; m.life -= m.decay*dt;
        if (m.life <= 0 || m.x<-260 || m.x>W+260 || m.y<-260 || m.y>H+260) { meteors.splice(i,1); continue; }
        const tx = m.x-m.vx*m.len, ty = m.y-m.vy*m.len;
        const g = ctx.createLinearGradient(m.x,m.y,tx,ty);
        g.addColorStop(0,'rgba(255,255,255,'+(.95*m.life).toFixed(3)+')');
        g.addColorStop(.3,'rgba(216,180,254,'+(.65*m.life).toFixed(3)+')');
        g.addColorStop(1,'rgba(110,24,136,0)');
        ctx.beginPath(); ctx.moveTo(m.x,m.y); ctx.lineTo(tx,ty);
        ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.stroke();
        ctx.beginPath(); ctx.arc(m.x,m.y,1.8,0,6.283); ctx.fillStyle='rgba(255,255,255,'+m.life.toFixed(3)+')'; ctx.fill();
      }
    }
  }

  addEventListener('pointermove', e => { pointer.x=e.clientX; pointer.y=e.clientY; pointer.active=true; }, {passive:true});
  addEventListener('pointerdown', e => { pointer.x=e.clientX; pointer.y=e.clientY; pointer.active=true; }, {passive:true});
  const release = () => { pointer.active=false; };
  addEventListener('pointerup', e => { if (e.pointerType!=='mouse') release(); }, {passive:true});
  addEventListener('pointercancel', release, {passive:true});
  document.documentElement.addEventListener('mouseleave', release);
  addEventListener('blur', release);
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt=setTimeout(resize,140); }, {passive:true});
  resize(); requestAnimationFrame(draw);
  document.querySelectorAll('.system-card,.portfolio-strip a,.svc-card,.feature-card,.portfolio-card').forEach(c=>{
    c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')},{passive:true});
  });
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
            <img src="${rt}assets/images/logo.svg" alt="OJI Logo">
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
              <a href="${pg}raylo.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/></svg> RayLo</a>
              <a href="${pg}nutq.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg> نُطق</a>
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
      <a href="${pg}raylo.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/></svg> RayLo<span class="dp-sub">منصة الأتمتة العربية من بناء OJI</span></a>
      <a href="${pg}nutq.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg> نُطق<span class="dp-sub">منصة نطق الأطفال من بناء OJI</span></a>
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

/* mobile package expand */
document.querySelectorAll('.pkg-card').forEach(c=>{const f=c.querySelector('.pkg-features');if(!f)return;const b=document.createElement('button');b.className='pkg-more';b.textContent='عرض المزيد';b.onclick=()=>{c.classList.toggle('expanded');b.textContent=c.classList.contains('expanded')?'عرض أقل':'عرض المزيد'};f.after(b)});

function initCarouselArrows(){
  const sel='.systems-grid,.cards-grid,.features-grid,.services-grid,.testimonials-grid,.packages-grid,.q-packages-grid,.why-grid,.portfolio-grid,.home-portfolio';
  document.querySelectorAll(sel).forEach(grid=>{
    if(grid.children.length<2||grid.dataset.arrows)return;grid.dataset.arrows=1;
    const wrap=document.createElement('div');wrap.className='carousel-wrap';
    grid.before(wrap);wrap.appendChild(grid);
    const bar=document.createElement('div');bar.className='carousel-arrows';
    bar.innerHTML='<button type="button" class="car-arrow" data-dir="next" aria-label="التالي">&#8249;</button><button type="button" class="car-arrow" data-dir="prev" aria-label="السابق">&#8250;</button>';
    wrap.appendChild(bar);
    bar.addEventListener('click',e=>{
      const btn=e.target.closest('.car-arrow');if(!btn)return;
      const card=grid.children[0];const step=card.getBoundingClientRect().width+16;
      const rtl=getComputedStyle(grid).direction==='rtl';
      let dir=btn.dataset.dir==='next'?1:-1; if(rtl)dir=-dir;
      grid.scrollBy({left:dir*step,behavior:'smooth'});
    });
  });
}
