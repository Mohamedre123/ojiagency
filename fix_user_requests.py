import os
import re

css_path = r'E:\موقع OJI\assets\css\premium-theme.css'

new_css = """
/* CSS fixes per user request */

/* 1. Center why choose us */
.services-grid {
    display: grid !important;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)) !important;
    gap: 2rem !important;
    margin-top: 3rem;
    max-width: 1200px;
    margin-left: auto !important;
    margin-right: auto !important;
    justify-content: center;
}

/* 2. Center CTA buttons */
.cta-buttons {
    display: flex;
    justify-content: center !important;
    gap: 15px;
    flex-wrap: wrap;
    margin-top: 2rem;
}
.cta-content {
    text-align: center !important;
    margin: 0 auto;
    width: 100%;
}

/* 3. Global animated background elements */
.bg-blur-orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(100px);
    z-index: -1;
    animation: floatOrb 20s infinite alternate ease-in-out;
    opacity: 0.6;
}
.orb-1 {
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(105, 45, 160, 0.4) 0%, transparent 70%);
    top: -200px;
    right: -200px;
}
.orb-2 {
    width: 700px;
    height: 700px;
    background: radial-gradient(circle, rgba(65, 20, 100, 0.6) 0%, transparent 70%);
    bottom: -300px;
    left: -200px;
    animation-delay: -10s;
}
@keyframes floatOrb {
    0% { transform: translate(0, 0) scale(1); }
    100% { transform: translate(-100px, 100px) scale(1.2); }
}
.bg-noise {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    z-index: -1;
    opacity: 0.03;
    background-image: url('data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E');
    pointer-events: none;
}

/* 4. Countdown Stylings */
.offer-countdown {
    text-align: center;
    padding: 30px;
    background: rgba(105, 45, 160, 0.1);
    border: 1px solid var(--oji-brand-light);
    border-radius: 20px;
    max-width: 600px;
    margin: 40px auto !important;
}
.countdown-text {
    font-size: 1.5rem;
    color: #fff;
    margin-bottom: 20px;
    font-weight: bold;
}
.countdown-timer {
    display: flex;
    justify-content: center;
    gap: 15px;
    direction: ltr;
}
.time-unit {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: var(--oji-surface);
    padding: 15px 20px;
    border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.1);
    min-width: 80px;
}
.time-number {
    font-size: 2rem;
    font-weight: 900;
    color: var(--oji-brand-light);
}
.time-label {
    font-size: 0.9rem;
    color: #ccc;
    margin-top: 5px;
}

/* 5. Success Stories Enhancements */
.story-header, .success-header {
    margin-bottom: 1.5rem;
    display: block;
}
.story-title, .success-title {
    font-size: 1.5rem !important;
    font-weight: 800;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}
"""
with open(css_path, 'a', encoding='utf-8') as f:
    f.write(new_css)

pages_dir = r'E:\موقع OJI\pages'
for file in os.listdir(pages_dir):
    if not file.endswith('.html'): continue
    path = os.path.join(pages_dir, file)
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Add aos to packages
    content = re.sub(r'class="package-card(.*?)"', r'class="package-card\1" data-aos="fade-up"', content)
    # Prevent duplicate data-aos
    content = content.replace('data-aos="fade-up" data-aos="fade-up"', 'data-aos="fade-up"')
    
    # Add icon to story/success titles if not exists
    if '🏆' not in content:
        content = re.sub(r'<h3 class="(story-title|success-title)">(.*?)</h3>', r'<h3 class="\1"><span style="font-size:1.5rem; color: #FFD700;">🏆</span> \2</h3>', content)

    # Note: user pointed out restaurant marketing CTA broken button
    # Let's verify and overwrite just in case:
    if "restaurant-marketing" in file:
        content = content.replace('<a class="btn-primary" href="https://wa.me/966576913063">احصل علي استشارة مجانية</a>', '<a class="btn-primary magnet-btn" href="https://wa.me/966576913063">احصل على استشارة مجانية</a>')
        content = content.replace('<a class="btn-primary" href="../contact.html">احصل علي استشارة مجانية</a>', '<a class="btn-primary" href="../pages/contact.html">احصل على استشارة مجانية</a>')

    # Also make sure the cta button wrapper has justified styling 
    if '<div class="cta-buttons">' in content:
        # Should be handled by the CSS above, but let's make sure there are no inline styles breaking it
        pass

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

print('Changes applied')
