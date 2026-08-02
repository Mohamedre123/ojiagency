import os, glob, re

def clean_html_files():
    html_files = glob.glob('E:/موقع OJI/**/*.html', recursive=True)
    for file in html_files:
        with open(file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Remove custom cursor HTML
        content = content.replace('<div class="cursor-dot"></div>\n  <div class="cursor-ring"></div>', '')
        
        # Remove old animated background elements
        content = content.replace('<div class="animated-bg"></div>', '')
        
        # Remove canvas background tags entirely using regex
        content = re.sub(r'<!-- Animated Bubbles Background – START -->.*?<!-- Animated Bubbles Background – END -->', '', content, flags=re.DOTALL)
        content = re.sub(r'<canvas id="bg-bubbles-canvas".*?</script>', '', content, flags=re.DOTALL)
        
        with open(file, 'w', encoding='utf-8') as f:
            f.write(content)
    print("Files cleaned up.")

if __name__ == "__main__":
    clean_html_files()
