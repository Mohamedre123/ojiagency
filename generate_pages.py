import os

PAGES = [
    {
        "filename": "contact.html",
        "title": "تواصل معنا - OJI",
        "header_title": "تواصل معنا 📞",
        "content_html": '''
        <p>نحن أقرب إليك مما تتخيل! دعنا نبدأ ببناء قصة نجاحك التالية اليوم.</p>
        <div class="svc-card" style="margin-top:2rem;">
            <h3>معلومات التواصل</h3>
            <p><strong>واتساب:</strong> <a href="https://wa.me/966576913063">966576913063+</a></p>
            <p><strong>سناب شات:</strong> oja7066</p>
            <p><strong>انستجرام:</strong> ojiagency</p>
            <p>نعمل على مدار الساعة لاستقبال استفساراتكم وحجز استشارتكم المجانية.</p>
        </div>'''
    },
    {
        "filename": "digital-marketing.html",
        "title": "التسويق الإلكتروني - OJI",
        "header_title": "التسويق الإلكتروني الشامل 💻",
        "content_html": '''
        <p>نقدم استراتيجيات تسويق رقمي متكاملة تبني وجودك الإلكتروني بقوة وتحقق أهدافك.</p>
        <div class="svc-card" style="margin-top:2rem;">
            <h3>أهم ما نقدمه:</h3>
            <ul style="list-style: none; line-height: 2;">
                <li>✔ إدارة حسابات تواصل اجتماعي احترافية.</li>
                <li>✔ إنشاء وتنفيذ حملات إعلانية مدفوعة بدقة (Meta, Google, Snapchat, TikTok).</li>
                <li>✔ تحسين ظهور موقعك في محركات البحث (SEO).</li>
                <li>✔ كتابة وتصميم محتوى يعكس روح الجودة للعلامة التجارية.</li>
            </ul>
        </div>'''
    },
    {
        "filename": "medical-marketing.html",
        "title": "تسويق العيادات والمراكز الطبية - OJI",
        "header_title": "تسويق العيادات والمراكز الطبية 🏥",
        "content_html": '''
        <p>تحتاج الخدمات الطبية إلى تسويق مبني على الثقة والمصداقية، وهذا ما نبرع به.</p>
        <div class="svc-card" style="margin-top:2rem;">
            <h3>نوفر للقطاع الطبي:</h3>
            <ul style="list-style: none; line-height: 2;">
                <li>✔ إدارة السمعة الطبية على الإنترنت وبناء ثقة المرضى.</li>
                <li>✔ صناعة محتوى توعوي طبي يبرز خبرات أطباء المركز.</li>
                <li>✔ استهداف دقيق محلي لزيادة حجوزات العيادة.</li>
                <li>✔ توثيق مصور احترافي لتجربة العلاج.</li>
            </ul>
        </div>'''
    },
    {
        "filename": "portfolio.html",
        "title": "أعمالنا - OJI",
        "header_title": "معرض أعمالنا 🖼️",
        "content_html": '''
        <p>نثبت نجاحنا عبر قائمة طويلة من شركاء النجاح في مختلف القطاعات.</p>
        <div class="svc-card" style="margin-top:2rem;">
            <h3>لمحة عن إنجازاتنا:</h3>
            <ul style="list-style: none; line-height: 2;">
                <li>✔ إدارة أكثر من 15 مشروع تسويقي ناجح.</li>
                <li>✔ تحويل مبيعات المتاجر الإلكترونية للضعف (400% نمو فعلي).</li>
                <li>✔ انتشار واسع لحملات عقارية وطبية رائدة.</li>
                <br>
                <p>قريباً سيتم إطلاق معرض مرئي شامل يضم تصاميمنا وحملات الإعلانات لشركائنا.</p>
            </ul>
        </div>'''
    },
    {
        "filename": "real-estate-marketing.html",
        "title": "التسويق العقاري - OJI",
        "header_title": "التسويق العقاري 🏢",
        "content_html": '''
        <p>القطاع العقاري يحتاج إلى استراتيجيات متطورة للوصول للطبقة المستهدفة (المستثمرين والباحثين عن مسكن).</p>
        <div class="svc-card" style="margin-top:2rem;">
            <h3>كيف نسوق مشاريعك؟</h3>
            <ul style="list-style: none; line-height: 2;">
                <li>✔ تصميم إعلانات مرئية راقية تبرز رفاهية وتفاصيل الوحدات.</li>
                <li>✔ استهداف فئات ذات ملاءة مالية معينة.</li>
                <li>✔ جلب عملاء محتملين (Lead Generation) بجودة عالية للمبيعات.</li>
                <li>✔ استراتيجيات ترويجية لبيع المخططات السكنية والتجارية.</li>
            </ul>
        </div>'''
    },
    {
        "filename": "restaurant-marketing.html",
        "title": "تسويق المطاعم والكافيهات - OJI",
        "header_title": "تسويق المطاعم والكافيهات 🍽️",
        "content_html": '''
        <p>اصنع شهية لعملائك قبل حتى أن يزوروا مكانك. نحن نجعل الأعين تتذوق قبل الأفواه.</p>
        <div class="svc-card" style="margin-top:2rem;">
            <h3>خدمات المطاعم:</h3>
            <ul style="list-style: none; line-height: 2;">
                <li>✔ تصوير منتجات وفيديو احترافي يبرز جمالية الأطباق.</li>
                <li>✔ استهداف جغرافي لضمان جلب زوار من المناطق المحيطة (Local SEO + Ads).</li>
                <li>✔ إدارة تقييمات قوقل ماب لرفع مصداقية المطعم/الكافيه.</li>
                <li>✔ صناعة عروض ترويجية لزيادة أعداد الرواد في الفترات الهادئة.</li>
            </ul>
        </div>'''
    }
]

html_template = """<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../assets/css/premium-theme.css">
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
                <a href="../index.html#services">الخدمات</a>
                <a href="../index.html#packages">الباقات الاستثنائية</a>
            </div>
            <a href="https://wa.me/966576913063" class="btn-primary-small magnet-btn">استشارة مجانية</a>
        </div>
    </nav>

    <section class="hero-section" style="min-height: 60vh; padding-top:200px; display:block;">
        <div class="section-header">
            <h1 class="section-title text-highlight" style="font-size: 3.5rem;">{header_title}</h1>
            <div class="section-desc">
                {content}
            </div>
        </div>
        <div style="text-align: center; margin-top:3rem;">
            <a href="https://wa.me/966576913063" class="btn-primary magnet-btn">ابدأ معنا الآن 🚀</a>
        </div>
    </section>

    <footer class="modern-footer">
        <div class="footer-content">
            <div class="footer-brand">
                <img src="../assets/images/logo.png" alt="OJI Logo" class="footer-logo">
                <p>وكالة OJI الرائدة في التسويق الرقمي بلمسة إبداعية.</p>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 OJI Digital Marketing Agency. صُنع بشغف.</p>
        </div>
    </footer>

    <script src="../assets/js/premium-interactions.js"></script>
</body>
</html>
"""

def generate():
    pages_dir = "E:/موقع OJI/pages"
    if not os.path.exists(pages_dir):
        os.makedirs(pages_dir)
        
    for p in PAGES:
        filepath = os.path.join(pages_dir, p['filename'])
        content = html_template.format(
            title=p['title'],
            header_title=p['header_title'],
            content=p['content_html']
        )
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
            
    print("Pages generated successfully.")

if __name__ == "__main__":
    generate()
