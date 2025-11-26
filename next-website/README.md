# موقع Next.js المتكامل 📚

موقع ويب شخصي متطور مبني بتقنية Next.js مع نظام إدارة محتوى متقدم ودعم كامل للغة العربية.

## ✨ المميزات

### 🎨 التصميم والتطوير
- **تصميم متجاوب** - يعمل على جميع الأجهزة والشاشات
- **دعم كامل للعربية** - RTL وخط Cairo الجميل
- **تصميم عصري** - واجهة مستخدم احترافية وأنيقة
- **أداء عالي** - مُحسّن للسرعة والتحميل

### 📝 إدارة المحتوى
- **نظام إدارة محتوى مدمج** - واجهة بسيطة لإضافة المحتوى
- **دعم المقالات والصفحات** - تنظيم المحتوى بسهولة
- **بحث متقدم** - البحث في جميع المحتويات
- **تصنيفات ووسوم** - تنظيم المحتوى بطريقة ذكية

### 🚀 الأداء والتحسين
- **Static Site Generation** - صفحات سريعة ومحسّنة
- **SEO محسّن** - تحسين محركات البحث
- **تحميل سريع** - ضغط وحفظ موارد الموقع
- **Cache ذكي** - تخزين مؤقت للمحتوى

### 🔧 التطوير والنشر
- **Next.js 14** - أحدث إصدار من Next.js
- **TypeScript** - أمان أفضل للكود
- **Tailwind CSS** - تصميم سريع ومرن
- **GitHub Integration** - نشر تلقائي

## 🛠️ التقنيات المستخدمة

| التقنية | الغرض |
|---------|-------|
| Next.js 14 | إطار العمل الأساسي |
| TypeScript | أمان الكود |
| Tailwind CSS | التصميم والتطوير |
| React 18 | مكتبة الواجهة |
| Cloudflare Pages | الاستضافة والنشر |

## 🚀 البدء السريع

### متطلبات النظام
- Node.js 18+ أو أحدث
- npm أو yarn
- Git

### التثبيت

1. **نسخ المستودع:**
```bash
git clone https://github.com/USERNAME/REPOSITORY-NAME.git
cd REPOSITORY-NAME
```

2. **تثبيت التبعيات:**
```bash
npm install
```

3. **تشغيل التطوير:**
```bash
npm run dev
```

4. **افتح المتصفح:**
```
http://localhost:3000
```

## 📁 هيكل المشروع

```
next-website/
├── src/
│   ├── app/                    # App Router
│   │   ├── blog/              # صفحات المقالات
│   │   ├── pages/             # صفحات ثابتة
│   │   ├── about/             # صفحة عني
│   │   ├── contact/           # صفحة اتصل بنا
│   │   ├── admin/             # لوحة الإدارة
│   │   ├── api/               # API Routes
│   │   ├── globals.css        # الأنماط العامة
│   │   ├── layout.tsx         # التخطيط الأساسي
│   │   └── page.tsx           # الصفحة الرئيسية
│   ├── components/            # المكونات
│   │   ├── Layout.tsx         # التخطيط العام
│   │   ├── Navbar.tsx         # شريط التنقل
│   │   ├── Footer.tsx         # الذيل
│   │   └── ArticleCard.tsx    # بطاقة المقال
│   └── lib/                   # المكتبات
│       └── content.ts         # إدارة المحتوى
├── content/                   # محتويات الموقع
│   ├── posts/                 # مقالات
│   └── pages/                 # صفحات
├── data/                      # البيانات
│   └── content.json           # قاعدة بيانات المحتوى
├── public/                    # الملفات العامة
├── package.json               # إعدادات المشروع
├── next.config.ts             # إعدادات Next.js
├── tailwind.config.js         # إعدادات Tailwind
└── tsconfig.json              # إعدادات TypeScript
```

## 📝 إضافة المحتوى

### إضافة مقال جديد

1. **تحرير ملف البيانات:**
```json
// data/content.json
{
  "posts": [
    {
      "id": 3,
      "title": "عنوان المقال الجديد",
      "slug": "new-post-slug",
      "excerpt": "ملخص مختصر للمقال",
      "content": "# عنوان المقال\n\nمحتوى المقال هنا...",
      "author": "اسمك",
      "date": "2025-11-26",
      "category": "تصنيف المقال",
      "tags": ["وسم1", "وسم2"],
      "image": "/images/post-image.jpg",
      "published": true
    }
  ]
}
```

### إضافة صفحة جديدة

```json
// data/content.json
{
  "pages": [
    {
      "id": 3,
      "title": "عنوان الصفحة",
      "slug": "new-page-slug",
      "content": "محتوى الصفحة هنا...",
      "author": "اسمك",
      "date": "2025-11-26",
      "published": true
    }
  ]
}
```

## 🚀 النشر على Cloudflare Pages

### الخطوات التفصيلية:

1. **رفع المشروع إلى GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPOSITORY-NAME.git
git push -u origin main
```

2. **إعداد Cloudflare Pages:**
   - اذهب إلى [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - انقر على "Pages" → "Create a project"
   - اختر "Connect to Git" → GitHub
   - اختر مستودعك
   - إعدادات البناء:
     - **Build command:** `npm run build`
     - **Build output directory:** `out`
     - **Node.js version:** `18`

3. **النشر:**
   - انقر "Save and Deploy"
   - انتظر حتى انتهاء البناء
   - احصل على رابط موقعك!

### النشر التلقائي

عند رفع أي تحديثات إلى GitHub، سيتم نشرها تلقائياً على Cloudflare Pages.

## 🔍 SEO والتحسين

### تحسين محركات البحث
- **Meta Tags محسّنة** - عنوان ووصف وتحليلات
- **Open Graph** - مشاركة أفضل على وسائل التواصل
- **Structured Data** - بيانات منظمة للمحتوى
- **Sitemap** - خريطة الموقع تلقائية

### أداء سريع
- **Static Generation** - صفحات سريعة
- **Image Optimization** - ضغط الصور
- **Code Splitting** - تقسيم الكود
- **Lazy Loading** - تحميل تدريجي

## 🧪 الاختبار

```bash
# فحص الأخطاء
npm run lint

# فحص النوع
npm run type-check

# بناء المشروع
npm run build
```

## 🛡️ الأمان

- **CSP Headers** - حماية من XSS
- **Secure Headers** - headers آمنة
- **HTTPS** - اتصال مشفر
- **Input Validation** - فحص المدخلات

## 📱 التوافق

- ✅ Chrome (أحدث إصدار)
- ✅ Firefox (أحدث إصدار)
- ✅ Safari (أحدث إصدار)
- ✅ Edge (أحدث إصدار)
- ✅ iOS Safari
- ✅ Chrome Mobile
- ✅ Samsung Internet

## 🤝 المساهمة

نرحب بمساهماتك! يرجى:

1. Fork المشروع
2. إنشاء branch جديد (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push إلى Branch (`git push origin feature/amazing-feature`)
5. فتح Pull Request

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT - انظر [LICENSE](LICENSE) للتفاصيل.

## 📞 الدعم والمساعدة

إذا واجهت أي مشكلة أو تحتاج مساعدة:

- 📧 **البريد الإلكتروني:** contact@example.com
- 🐛 **بلاغ خطأ:** [GitHub Issues](https://github.com/USERNAME/REPOSITORY-NAME/issues)
- 📖 **الوثائق:** [التوثيق الكامل](./DEPLOYMENT.md)

## 🎯 خارطة الطريق

- [ ] نظام تعليقات
- [ ] بحث متقدم مع Elasticsearch
- [ ] دعم متعدد اللغات
- [ ] تطبيق PWA
- [ ] تحليلات متقدمة
- [ ] نظام إشعارات
- [ ] API للمحتوى
- [ ] نظام مستخدمين

---

**تم إنشاء هذا المشروع بـ ❤️ للمجتمع العربي**

> هذا المشروع مصمم ليكون نقطة انطلاق قوية لأي شخص يريد موقع ويب شخصي أو مدونة احترافية.
