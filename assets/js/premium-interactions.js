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
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let W,H,stars=[],meteors=[],mouse={x:-9999,y:-9999,tx:-9999,ty:-9999};
  function resize(){W=innerWidth;H=innerHeight;canvas.width=W*dpr;canvas.height=H*dpr;canvas.style.width=W+'px';canvas.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.min(240,Math.round(W*H/9000));
    stars=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.3,z:Math.random()*.8+.2,tw:Math.random()*6.28,sp:Math.random()*.015+.004,hue:Math.random()<.25?'201,154,214':'255,255,255'}));}
  function spawnMeteor(){meteors.push({x:Math.random()*W*.8+W*.15,y:Math.random()*H*.35,vx:-(Math.random()*5+6),vy:Math.random()*3+3,life:1});}
  let lastMeteor=0,lastT=0;
  function draw(t){
    requestAnimationFrame(draw);
    if(document.hidden) return;
    if(t-lastT<16) return; lastT=t;
    mouse.x+=(mouse.tx-mouse.x)*.06; mouse.y+=(mouse.ty-mouse.y)*.06;
    ctx.clearRect(0,0,W,H);
    const px=(mouse.x/W-.5),py=(mouse.y/H-.5);
    for(const s of stars){
      s.tw+=s.sp; s.x-=s.z*.06; if(s.x<-4){s.x=W+4;s.y=Math.random()*H}
      const dx=s.x-mouse.x,dy=s.y-mouse.y,d2=dx*dx+dy*dy;
      const near=d2<22500?(1-Math.sqrt(d2)/150):0;
      const a=.35+.65*Math.abs(Math.sin(s.tw))+near*.6;
      const x=s.x-px*26*s.z+dx*(near*.12), y=s.y-py*26*s.z+dy*(near*.12);
      ctx.beginPath();ctx.arc(x,y,s.r+near*1.4,0,6.283);
      ctx.fillStyle=`rgba(${s.hue},${Math.min(1,a)})`;
      ctx.shadowBlur=near*14+s.r*3;ctx.shadowColor='rgba(140,57,159,.9)';ctx.fill();ctx.shadowBlur=0;
      if(near>.45){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(mouse.x,mouse.y);ctx.strokeStyle=`rgba(140,57,159,${near*.28})`;ctx.lineWidth=.6;ctx.stroke();}
    }
    if(!reduced && t-lastMeteor>2600+Math.random()*2600){spawnMeteor();lastMeteor=t;}
    meteors=meteors.filter(m=>m.life>0&&m.x>-220&&m.y<H+220);
    for(const m of meteors){
      m.x+=m.vx;m.y+=m.vy;m.life-=.008;
      const tx=m.x-m.vx*16,ty=m.y-m.vy*16;
      const g=ctx.createLinearGradient(m.x,m.y,tx,ty);
      g.addColorStop(0,`rgba(255,255,255,${.95*m.life})`);g.addColorStop(.25,`rgba(201,154,214,${.7*m.life})`);g.addColorStop(1,'rgba(110,24,136,0)');
      ctx.beginPath();ctx.moveTo(m.x,m.y);ctx.lineTo(tx,ty);ctx.strokeStyle=g;ctx.lineWidth=2;ctx.lineCap='round';ctx.shadowBlur=12;ctx.shadowColor='rgba(140,57,159,.9)';ctx.stroke();ctx.shadowBlur=0;
    }
  }
  addEventListener('mousemove',e=>{mouse.tx=e.clientX;mouse.ty=e.clientY},{passive:true});
  addEventListener('touchmove',e=>{if(e.touches[0]){mouse.tx=e.touches[0].clientX;mouse.ty=e.touches[0].clientY}},{passive:true});
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(resize,150)},{passive:true});
  resize();requestAnimationFrame(draw);
  // card spotlight follows mouse
  document.querySelectorAll('.system-card,.portfolio-strip a,.svc-card,.feature-card').forEach(c=>{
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
              <a href="${pg}raylo.html">RayLo</a>
              <a href="${pg}oji-brain.html">Oji Brain</a>
              <a href="${pg}oji-builder.html">Oji Builder</a>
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
      <a href="${pg}raylo.html">RayLo<span class="dp-sub">منصة الأتمتة العربية من بناء OJI</span></a>
      <a href="${pg}oji-brain.html">Oji Brain<span class="dp-sub">عقل مشروعك الإبداعي بالذكاء الاصطناعي</span></a>
      <a href="${pg}oji-builder.html">Oji Builder<span class="dp-sub">من فكرة إلى موقع كامل في دقائق</span></a>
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
