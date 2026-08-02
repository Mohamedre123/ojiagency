import os
import re

css_path = r'E:\موقع OJI\assets\css\premium-theme.css'

mobile_css = """
/* --- ULTRA MOBILE SIDEBAR MENU --- */
.mobile-sidebar {
    position: fixed;
    top: 0;
    right: -100%;
    width: 280px;
    height: 100vh;
    background: rgba(10, 4, 20, 0.95);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-left: 1px solid var(--oji-border-strong);
    z-index: 99999;
    transition: right 0.4s cubic-bezier(0.77, 0, 0.175, 1);
    display: flex;
    flex-direction: column;
    padding: 80px 30px 40px;
    box-shadow: -10px 0 30px rgba(0,0,0,0.8);
    overflow-y: auto;
}

.mobile-sidebar.active {
    right: 0;
}

.mobile-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background: rgba(0,0,0,0.7);
    backdrop-filter: blur(5px);
    z-index: 99998;
    opacity: 0;
    visibility: hidden;
    transition: all 0.4s ease;
}

.mobile-overlay.active {
    opacity: 1;
    visibility: visible;
}

.mobile-sidebar-links {
    display: flex;
    flex-direction: column;
    gap: 25px;
    margin-bottom: auto;
}

.mobile-sidebar-link {
    color: #fff;
    font-size: 1.2rem;
    font-weight: 700;
    text-decoration: none;
    transition: all 0.3s ease;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    padding-bottom: 10px;
    display: block;
}

.mobile-sidebar-link:hover, .mobile-sidebar-link.active {
    color: var(--oji-brand-light);
    transform: translateX(-10px);
}

.mobile-sidebar .dropdown-menu {
    position: static;
    display: none;
    background: transparent;
    border: none;
    box-shadow: none;
    padding: 10px 20px 0 0;
    width: 100%;
    transform: none;
    opacity: 1;
    visibility: visible;
}

.mobile-sidebar .dropdown.active .dropdown-menu {
    display: flex;
    flex-direction: column;
}

.mobile-sidebar .dropdown-menu a {
    color: var(--oji-text-muted);
    padding: 8px 0;
    border-bottom: none;
    font-size: 1rem;
    font-weight: 500;
}

.mobile-sidebar .dropdown-menu a:hover {
    color: var(--oji-brand-light);
    transform: translateX(-5px);
}

.mobile-sidebar-footer {
    margin-top: 40px;
}

.mobile-sidebar-btn {
    display: block;
    width: 100%;
    text-align: center;
    padding: 15px;
    background: linear-gradient(135deg, var(--oji-brand), var(--oji-brand-light));
    color: #fff;
    text-decoration: none;
    border-radius: 50px;
    font-weight: bold;
    font-size: 1.1rem;
    box-shadow: var(--glow-brand);
}

.close-sidebar-btn {
    position: absolute;
    top: 30px;
    left: 30px;
    font-size: 2rem;
    color: #fff;
    background: transparent;
    border: none;
    cursor: pointer;
    z-index: 100000;
    transition: transform 0.3s;
}

.close-sidebar-btn:hover {
    color: var(--oji-brand-light);
    transform: rotate(90deg);
}

/* Base states: Hide mobile elements on desktop */
.mobile-menu-btn, .mobile-sidebar, .mobile-overlay {
    display: none;
}

/* Mobile specific queries */
@media (max-width: 900px) {
    /* Hide desktop nav elements completely on mobile */
    .glass-nav .nav-links {
        display: none !important; 
    }
    .glass-nav .btn-primary-small {
        display: none !important; 
    }

    /* Show hamburger */
    .mobile-menu-btn {
        display: flex !important; 
        margin-right: auto;
        background: transparent;
        border: none;
        cursor: pointer;
        flex-direction: column;
        gap: 6px;
        z-index: 10;
        padding: 10px;
    }

    .mobile-menu-btn span {
        display: block;
        width: 30px;
        height: 3px;
        background: #fff;
        border-radius: 3px;
        transition: all 0.3s ease;
    }
    
    /* Make sure sidebar and overlay display correctly on mobile */
    .mobile-sidebar {
        display: flex;
    }
    .mobile-overlay {
        display: block;
    }
}
"""

with open(css_path, 'r', encoding='utf-8') as f:
    css_content = f.read()

if '/* --- ULTRA MOBILE SIDEBAR MENU --- */' not in css_content:
    with open(css_path, 'a', encoding='utf-8') as f:
        f.write(mobile_css)


js_path = r'E:\موقع OJI\assets\js\premium-interactions.js'

mobile_js = r"""

// Mobile Sidebar Logic (Added via update script)
document.addEventListener('DOMContentLoaded', () => {
    // Only inject if it doesn't already exist and IF we are on mobile size
    if (!document.querySelector('.mobile-sidebar')) {
        let isRoot = false;
        if(window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
            isRoot = true;
        } else if(!window.location.pathname.includes('/pages/')) {
            // Probably running live server at root
            isRoot = true;
        }
        
        const rootPath = isRoot ? '' : '../';
        const pagesPath = isRoot ? 'pages/' : '';

        const sidebarHTML = `
            <div class="mobile-overlay"></div>
            <div class="mobile-sidebar" dir="rtl">
                <button class="close-sidebar-btn">×</button>
                <div class="mobile-sidebar-links">
                    <a href="${rootPath}index.html" class="mobile-sidebar-link">الرئيسية</a>
                    
                    <div class="dropdown">
                        <a href="#" class="mobile-sidebar-link dropdown-toggle">خدماتنا ▾</a>
                        <div class="dropdown-menu">
                            <a href="${rootPath}${pagesPath}digital-marketing.html">التسويق الإلكتروني</a>
                            <a href="${rootPath}${pagesPath}real-estate-marketing.html">التسويق العقاري</a>
                            <a href="${rootPath}${pagesPath}restaurant-marketing.html">تسويق المطاعم والكافيهات</a>
                            <a href="${rootPath}${pagesPath}medical-marketing.html">تسويق العيادات والمراكز الطبية</a>
                        </div>
                    </div>

                    <a href="${rootPath}index.html#packages" class="mobile-sidebar-link">الباقات الاستثنائية</a>
                    <a href="${rootPath}index.html#testimonials" class="mobile-sidebar-link">آراء شركائنا</a>
                    <a href="${rootPath}${pagesPath}portfolio.html" class="mobile-sidebar-link">أعمالنا</a>
                    <a href="${rootPath}${pagesPath}contact.html" class="mobile-sidebar-link">تواصل معنا</a>
                </div>
                <div class="mobile-sidebar-footer">
                    <a href="https://wa.me/966576913063" class="mobile-sidebar-btn">استشارة مجانية</a>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', sidebarHTML);
    }

    // Since we dynamically inject it, we handle click events using event delegation
    document.addEventListener('click', (e) => {
        const sidebar = document.querySelector('.mobile-sidebar');
        const overlay = document.querySelector('.mobile-overlay');

        if (!sidebar || !overlay) return;

        // Open Sidebar via Hambuger (Look for closest to handle span clicks too)
        const mobileBtn = e.target.closest('.mobile-menu-btn');
        if (mobileBtn) {
            sidebar.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden'; 
            return;
        }

        // Close sidebar via Close Button or Overlay
        if (e.target.closest('.close-sidebar-btn') || e.target.matches('.mobile-overlay')) {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
            return;
        }

        // Dropdown Toggle
        const dropdownToggle = e.target.closest('.mobile-sidebar .dropdown-toggle');
        if (dropdownToggle) {
            e.preventDefault();
            dropdownToggle.parentElement.classList.toggle('active');
            return;
        }

        // Close when clicking ANY link that is NOT a dropdown
        const sidebarLink = e.target.closest('.mobile-sidebar-link:not(.dropdown-toggle), .mobile-sidebar .dropdown-menu a');
        if (sidebarLink) {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});
"""

with open(js_path, 'r', encoding='utf-8') as f:
    js_content = f.read()

if 'Mobile Sidebar Logic' not in js_content:
    with open(js_path, 'a', encoding='utf-8') as f:
        f.write(mobile_js)

print("Mobile side-nav updates applied!")
