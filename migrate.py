import os
import re

SOURCE_DIR = r"E:\شغل\ofooq\oji\Oji Website\newest\الاجدد\ادخل هنا البروجكتات الرسميه هنا\المعتمد الجديد هو دا\بالالوان الجديده\#U0627#U062e#U0631 #U062a#U0639#U062f#U064a#U0644\final\pages"
DEST_DIR = r"E:\موقع OJI\pages"

HEADER_TEMPLATE = """<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title} - OJI</title>
    <!-- Use Alexandria Font for an extremely modern Arabic aesthetic -->
    <link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../assets/css/premium-theme.css">
    <link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css" />
    <style>
        /* Adapt old classes to new theme seamlessly */
        .page-content-wrapper { padding-top: 150px; padding-bottom: 50px; }
        .page-content-wrapper section { padding: 4rem 5%; max-width: 1200px; margin: 0 auto; background: transparent !important; }
        .page-content-wrapper .hero-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; margin-top: 3rem; text-align: center; }
        .page-content-wrapper .service-grid, .page-content-wrapper .packages-grid, .page-content-wrapper .success-grid, .page-content-wrapper .features-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 3rem;
        }
        .page-content-wrapper h1 { font-size: 3.5rem; margin-bottom: 1.5rem; font-weight: 800; background: linear-gradient(135deg, #ffffff, var(--oji-brand-light), var(--oji-brand)); -webkit-background-clip: text; color: transparent; text-align:center;}
        .page-content-wrapper h2.section-title { font-size: 2.5rem; text-align: center; margin-bottom: 1rem; color: #fff;}
        .page-content-wrapper p { text-align: center; color: var(--oji-text-muted); font-size: 1.1rem; line-height: 1.8;}
        
        /* Elements */
        .page-content-wrapper .hero-stat, .page-content-wrapper .service-item, .page-content-wrapper .package-card, .page-content-wrapper .success-card, .page-content-wrapper .feature-card {
            background: var(--oji-surface) !important;
            border: 1px solid var(--oji-border) !important;
            padding: 2.5rem 2rem !important;
            border-radius: 24px !important;
            transition: all 0.4s ease !important;
            text-align: center;
        }
        .page-content-wrapper .hero-stat:hover, .page-content-wrapper .service-item:hover, .page-content-wrapper .package-card:hover, .page-content-wrapper .success-card:hover, .page-content-wrapper .feature-card:hover {
            transform: translateY(-8px) !important;
            border-color: var(--oji-brand-light) !important;
            box-shadow: 0 0 20px rgba(105, 45, 160, 0.3) !important;
        }
        .page-content-wrapper .service-icon, .page-content-wrapper .feature-icon { font-size: 3rem; margin-bottom: 1rem; display: block; }
        .page-content-wrapper ul.service-features, .page-content-wrapper ul.package-features { list-style: none; padding: 0; text-align: right; }
        .page-content-wrapper ul li { padding: 0.8rem 0; border-bottom: 1px solid rgba(255,255,255,0.05); color: #fff; }
        .page-content-wrapper ul.package-features li::before, .page-content-wrapper ul.service-features li::before { content: "✔"; color: var(--oji-brand-light); margin-left: 10px; font-weight: bold; }
        .page-content-wrapper .package-price { font-size: 2.5rem; font-weight: 800; color: #fff; margin-bottom: 1rem;}
        .page-content-wrapper .package-btn, .page-content-wrapper .btn-primary, .page-content-wrapper .btn-secondary {
            display: inline-block; padding: 1rem 2rem; background: var(--oji-brand); color: #fff; border-radius: 50px; text-decoration: none; font-weight: 700; margin-top: 1rem; transition: 0.3s; 
        }
        .page-content-wrapper .package-btn:hover, .page-content-wrapper .btn-primary:hover, .page-content-wrapper .btn-secondary:hover { background: var(--oji-brand-light); transform: translateY(-3px);}
    </style>
</head>
<body>
    <div class="cursor-dot"></div>
    <div class="cursor-ring"></div>
    <div class="bg-blur-orb orb-1"></div>
    <div class="bg-blur-orb orb-2"></div>
    <div class="bg-noise"></div>

    <nav class="glass-nav">
        <div class="nav-container">
            <a href="../index.html" class="brand-logo">
                <img src="../assets/images/logo.png" alt="OJI Logo" class="brand-logo-img">
            </a>
            <div class="nav-links">
                <a href="../index.html">الرئيسية</a>
                <div class="dropdown">
                    <a href="#" style="cursor: pointer;" class="active">خدماتنا ▾</a>
                    <div class="dropdown-menu">
                        <a href="digital-marketing.html">التسويق الإلكتروني</a>
                        <a href="real-estate-marketing.html">التسويق العقاري</a>
                        <a href="restaurant-marketing.html">تسويق المطاعم والكافيهات</a>
                        <a href="medical-marketing.html">تسويق العيادات والمراكز الطبية</a>
                    </div>
                </div>
                <a href="../index.html#packages">الباقات الاستثنائية</a>
                <a href="../index.html#testimonials">آراء شركائنا</a>
                <a href="portfolio.html">أعمالنا</a>
                <a href="contact.html">تواصل معنا</a>
            </div>
            <a href="https://wa.me/966576913063" class="btn-primary-small magnet-btn">استشارة مجانية</a>
        </div>
    </nav>
    <div class="page-content-wrapper">
"""

FOOTER = """
    </div>
    <!-- Footer / Contact -->
    <footer id="contact" class="modern-footer">
        <div class="footer-contact-box" data-aos="zoom-in">
            <h2>هل أنت مستعد لمضاعفة المبيعات؟</h2>
            <p>لا تتردد في مناقشة أفكارك ومشاريعك مع خبرائنا. الاستشارة مجانية عبر الواتساب.</p>
            <a href="https://wa.me/966576913063" class="btn-primary-large magnet-btn">
                راسلنا عبر الواتساب الآن 💬
            </a>
        </div>
        
        <div class="footer-content" style="padding-top: 2rem;">
            <div class="footer-brand" style="margin-bottom: 2rem;">
                <img src="../assets/images/logo.png" alt="OJI Logo" class="footer-logo">
                <p>وكالة OJI الرائدة في التسويق الرقمي بلمسة إبداعية مبنية على البيانات لنجاح مستدام.</p>
            </div>
            <div class="footer-social" style="display: flex; gap: 1rem; justify-content: center; margin-bottom: 2rem;">
                <a href="" target="_blank" class="social-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.15-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.015c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c0-5.445 4.439-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                </a>
                <a href="" target="_blank" class="social-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                </a>
                <a href="" target="_blank" class="social-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12.18.067C9.9-.036 7.55-.005 5.253.376c-.23.037-.417.2-.553.388-1.597 2.18-1.745 4.98-1.01 7.498.283.974.7 1.892 1.258 2.705.123.18.239.38.2.597-.04.22-.225.378-.445.418-1.16.208-2.288.7-3.267 1.416-.279.204-.399.566-.282.898.63 1.77 1.405 3.493 2.378 5.1.186.307.502.5.86.533.91.085 1.834.116 2.71.05.58-.035 1.155-.133 1.714-.298.12-.03.226.079.186.196-.285.835-.615 1.654-1.037 2.428-.158.29-.413.518-.737.64-.175.066-.318.196-.402.355-.123.235-.06.524.167.72.68.583 1.405 1.11 2.203 1.517.587.302 1.26.47 1.938.452.924-.025 1.848-.198 2.723-.526.467-.175.908-.415 1.294-.71.218-.166.417-.358.586-.583.167-.218.472-.258.683-.095.534.417 1.115.758 1.737 1.018.667.28 1.385.452 2.112.483.743.03 1.493.003 2.222-.128.528-.094.995-.367 1.345-.815.176-.239.124-.582-.12-.76-.086-.062-.187-.1-.295-.11-.47-.047-.942-.142-1.396-.286-.464-.15-.89-.37-1.284-.658-.066-.048-.094-.132-.066-.21.433-.948.74-1.954.912-2.997.042-.236.17-.442.368-.58.114-.08.24-.134.372-.158.4-.075.787-.205 1.152-.375.466-.218.9-.5 1.3-.82.17-.13.25-.34.205-.55-.06-.28-.175-.546-.35-.788-1.12-1.503-1.638-3.32-1.572-5.18.018-.464.075-.926.172-1.383.05-.246-.07-.492-.29-.607-.94-.492-1.93-1.07-2.905-1.52.014-1.2.06-2.433.013-3.64C22.695 3.328 19.98 1.08 16.7.27a13.39 13.39 0 0 0-4.52-.204zm1.536 7.973h.007c.075 0 .152.062.152.138v3.258c0 .2.083.39.23.535l1.6 1.558a.466.466 0 0 1 .135.34c-.01.076-.07.137-.148.136h-1.94c-.2 0-.39.082-.534.23l-1.325 1.34c-.1.102-.276.102-.378 0l-1.328-1.34a.754.754 0 0 0-.535-.23h-1.94c-.078 0-.138-.058-.148-.135a.467.467 0 0 1 .135-.34L9.5 9.967a.754.754 0 0 0 .23-.534v-3.26c0-.075.077-.136.155-.136h.006c.074 0 .15.06.15.136v1.943c0 .324.263.585.586.585h.858c.323 0 .584-.26.584-.585V8.176c0-.074.077-.135.152-.135h.008c.075 0 .15.06.15.135v.85c0 .323.264.585.586.585h.86c.322 0 .584-.262.584-.585v-.85c0-.075.056-.135.13-.135z"/></svg>
                </a>
                <a href="" target="_blank" class="social-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
                </a>
                <a href="" target="_blank" class="social-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.16-3.44-3.37-3.46-5.7-.02-1.56.45-3.11 1.34-4.39 1.46-2.06 3.97-3.21 6.51-2.92.29.04.58.07.87.13v4.11c-.26-.11-.53-.22-.81-.3-.72-.2-1.48-.16-2.18.06-1.11.39-2.05 1.31-2.29 2.45-.14.62-.1 1.28.18 1.86.37.76 1.05 1.38 1.84 1.62 1.22.37 2.64.09 3.53-.87.71-.77 1.02-1.8 1.03-2.85V.02z"/></svg>
                </a>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 OJI Digital Marketing Agency. صُنع بشغف.</p>
        </div>
    </footer>
    <style>
        .social-icon { display: inline-flex; align-items: center; justify-content: center; width: 45px; height: 45px; border-radius: 50%; background: rgba(105, 45, 160, 0.1); color: var(--oji-text-muted); border: 1px solid var(--oji-border); transition: all 0.3s ease; }
        .social-icon:hover { background: var(--oji-brand); color: #fff; transform: translateY(-5px); border-color: var(--oji-brand-light); box-shadow: 0 5px 15px rgba(105, 45, 160, 0.4); }
    </style>
    <script src="https://unpkg.com/aos@next/dist/aos.js"></script>
    <script src="../assets/js/premium-interactions.js"></script>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const target = entry.target;
                        const targetVal = +target.getAttribute('data-target');
                        if(targetVal) {
                            let current = 0; const speed = targetVal / 50; 
                            const updateNum = () => {
                                current += speed;
                                if (current < targetVal) { target.innerText = Math.ceil(current) + (targetVal > 50 ? '%' : '+'); requestAnimationFrame(updateNum); }
                                else { target.innerText = targetVal + (targetVal > 50 ? '%' : '+'); }
                            };
                            updateNum(); observer.unobserve(target);
                        }
                    }
                });
            });
            document.querySelectorAll('.animated-number').forEach(el => observer.observe(el));
        });
    </script>
</body>
</html>
"""

def extract_body(html_content):
    # Extract everything between <body> and </body>, then refine
    # Actually, we just need to skip everything before <!-- Hero Section --> or <section> and skip the footer.
    
    # Let's use regex to find the content between the header and the footer.
    # We can match from the first <section> up to <footer ...
    match = re.search(r'(<section.*?)</footer', html_content, re.IGNORECASE | re.DOTALL)
    if match:
        content = match.group(1)
        # Drop the last </section> if it has some stray divs, wait, better match up to <!-- Footer -->
        return content
    return ""

def generate():
    if not os.path.exists(DEST_DIR):
        os.makedirs(DEST_DIR)
        
    for file in os.listdir(SOURCE_DIR):
        if not file.endswith('.html'): continue
            
        with open(os.path.join(SOURCE_DIR, file), 'r', encoding='utf-8') as f:
            content = f.read()
            
        # Get title
        title_match = re.search(r'<title>(.*?)</title>', content)
        title = title_match.group(1) if title_match else "OJI Service"
        
        main_content = extract_body(content)
        
        # Now replace known old structural elements that don't look good
        # The internal new CSS defined in HEADER_TEMPLATE will make them look perfect!
        
        final_html = HEADER_TEMPLATE.replace("{title}", title) + main_content + FOOTER
        
        with open(os.path.join(DEST_DIR, file), 'w', encoding='utf-8') as f:
            f.write(final_html)

if __name__ == "__main__":
    generate()
