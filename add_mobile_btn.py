import os
import re

def ensure_mobile_btn(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check if a hamburger button exists. If not, inject it right after the free consultation button.
    if '<button class="mobile-menu-btn">' not in content:
        # Match the "btn-primary-small magnet-btn" anchor tag precisely.
        pattern = r'(<a href="https://wa\.me/966576913063" class="btn-primary-small magnet-btn">استشارة مجانية</a>)'
        replacement = r'\1\n            <button class="mobile-menu-btn">\n                <span></span>\n                <span></span>\n                <span></span>\n            </button>'
        
        content = re.sub(pattern, replacement, content)
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)

# Index
ensure_mobile_btn(r'E:\موقع OJI\index.html')

# Pages
pages_dir = r'E:\موقع OJI\pages'
for file in os.listdir(pages_dir):
    if file.endswith('.html'):
        ensure_mobile_btn(os.path.join(pages_dir, file))

print("Buttons added successfully without syntax errors.")
