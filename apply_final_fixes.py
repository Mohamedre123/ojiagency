import os

css_path = r'E:\موقع OJI\assets\css\premium-theme.css'

css_to_append = """
/* Global Animated Background with #692DA0 */
body {
    background: linear-gradient(-45deg, #0d0614, #2a0b4e, #0d0614, #1a0b2e);
    background-size: 400% 400%;
    animation: gradientBG 15s ease infinite;
}

@keyframes gradientBG {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

/* Fix Portfolio Stats Grid */
.stats-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2rem;
    margin: 4rem auto;
    max-width: 1200px;
    padding: 0 5%;
}

.stat-card {
    background: rgba(105, 45, 160, 0.15) !important;
    border: 1px solid rgba(105, 45, 160, 0.4) !important;
    border-radius: 20px !important;
    padding: 2.5rem 1rem !important;
    text-align: center;
    transition: all 0.4s ease !important;
    backdrop-filter: blur(10px);
}

.stat-card:hover {
    transform: translateY(-10px) !important;
    border-color: var(--oji-brand-light) !important;
    box-shadow: 0 10px 30px rgba(105, 45, 160, 0.3) !important;
}

.stat-number {
    font-size: 3rem !important;
    font-weight: 900;
    color: #fff;
    margin-bottom: 0.5rem;
    text-shadow: 0 0 20px rgba(105, 45, 160, 0.8);
}

.stat-label {
    color: #e0e0e0;
    font-size: 1.2rem;
    font-weight: 500;
}

/* Fix CTA Buttons on Services Pages */
.cta-section {
    text-align: center !important;
    padding: 5rem 5% !important;
    background: rgba(105, 45, 160, 0.05);
    border-radius: 40px;
    margin: 4rem auto;
    max-width: 1200px;
    border: 1px solid rgba(105, 45, 160, 0.1);
}

.cta-section .container {
    text-align: center !important;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.cta-title {
    font-size: 2.5rem !important;
    color: #fff;
    margin-bottom: 1.5rem !important;
    font-weight: 800;
}

.cta-description {
    color: var(--oji-text-muted);
    font-size: 1.2rem !important;
    max-width: 600px;
    margin: 0 auto 2.5rem auto !important;
    line-height: 1.8;
}

.cta-btn {
    display: inline-block !important;
    margin: 0 auto !important;
    padding: 1.2rem 3rem !important;
    background: linear-gradient(135deg, var(--oji-brand), var(--oji-brand-light)) !important;
    color: #fff !important;
    border-radius: 50px !important;
    font-size: 1.2rem !important;
    font-weight: bold !important;
    text-decoration: none !important;
    transition: all 0.3s ease !important;
    border: none !important;
}

.cta-btn:hover {
    transform: translateY(-5px) !important;
    box-shadow: 0 15px 30px rgba(105, 45, 160, 0.4) !important;
}
"""

with open(css_path, 'a', encoding='utf-8') as f:
    f.write(css_to_append)

print("Fixes applied successfully.")
