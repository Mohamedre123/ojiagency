import os
import glob

# Find all HTML files
html_files = glob.glob('E:/موقع OJI/**/*.html', recursive=True)

# Code chunks to inject
head_injection = """
  <!-- AOS Animation CSS -->
  <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
  <!-- Premium Modern UI Theme -->
  <link rel="stylesheet" href="{root_path}assets/css/premium-theme.css">
</head>
"""

body_injection = """
  <!-- Custom Advanced Cursor -->
  <div class="cursor-dot"></div>
  <div class="cursor-ring"></div>

  <!-- AOS Animation JS -->
  <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
  <!-- Premium Interactions JS -->
  <script src="{root_path}assets/js/premium-interactions.js"></script>
</body>
"""

# HTML pattern to inject the logo
old_logo = """<div class="logo">
                <a href="index.html" style="text-decoration: none;">
                    <span class="logo-text">OJI</span>
                </a>
            </div>"""
new_logo_index = """<div class="logo">
                <a href="index.html" class="logo-brand">
                    <img src="assets/images/logo.png" onerror="this.onerror=null;this.src='../assets/images/logo.png';this.onerror=function(){this.style.display='none';this.nextElementSibling.style.display='inline-block'};" alt="OJI Logo" class="brand-logo-img">
                    <span class="logo-text fallback-text">OJI</span>
                </a>
            </div>"""

new_logo_pages = """<div class="logo">
                <a href="../index.html" class="logo-brand">
                    <img src="../assets/images/logo.png" onerror="this.onerror=null;this.src='assets/images/logo.png';this.onerror=function(){this.style.display='none';this.nextElementSibling.style.display='inline-block'};" alt="OJI Logo" class="brand-logo-img">
                    <span class="logo-text fallback-text">OJI</span>
                </a>
            </div>"""

def add_aos_attributes(content):
    # Just a simple regex or replace for section/cards
    # But replacing it dynamically might be tricky string-wise. Let's just do it in JS using `document.querySelectorAll`.
    return content

for file in html_files:
    is_index = 'index.html' in os.path.basename(file)
    root_path = "" if is_index else "../"
    
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # Injecting head
    if "</head>" in content and "premium-theme.css" not in content:
        content = content.replace("</head>", head_injection.format(root_path=root_path))
    
    # Injecting body
    if "</body>" in content and "cursor-dot" not in content:
        content = content.replace("</body>", body_injection.format(root_path=root_path))

    # Replacing logo HTML flexibly to avoid whitespace misses
    import re
    logo_pattern = re.compile(r'<div class="logo">.*?<span class="logo-text">OJI</span>.*?</a>\s*</div>', re.DOTALL)
    
    if is_index:
        content = logo_pattern.sub(new_logo_index, content)
    else:
        content = logo_pattern.sub(new_logo_pages, content)

    # Make old container classes AOS enabled where we can easily match
    content = content.replace('class="service-card"', 'class="service-card" data-aos="fade-up"')
    content = content.replace('class="excellence-card', 'class="excellence-card" data-aos="fade-up"')
    content = content.replace('class="partner-item"', 'class="partner-item" data-aos="zoom-in"')
    content = content.replace('class="offer-card', 'class="offer-card" data-aos="flip-up"')
    content = content.replace('class="floating-card', 'class="floating-card" data-aos="fade-down"')
    content = content.replace('class="section-title"', 'class="section-title" data-aos="fade-up"')

    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)

print("HTML files updated successfully.")
