# دليل النشر - موقع Next.js على Cloudflare Pages

## الخطوات للنشر

### 1. تحضير المشروع

```bash
# تثبيت التبعيات
npm install

# بناء المشروع
npm run build

# تشغيل المشروع محلياً
npm run dev
```

### 2. رفع المشروع إلى GitHub

```bash
# إضافة الملفات
git init
git add .
git commit -m "Initial commit: Next.js static website"

# ربط المستودع
git remote add origin https://github.com/USERNAME/REPOSITORY-NAME.git

# رفع الكود
git branch -M main
git push -u origin main
```

### 3. النشر على Cloudflare Pages

1. **ادخل إلى لوحة تحكم Cloudflare Pages:**
   - اذهب إلى [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - انقر على "Pages" في القائمة الجانبية

2. **إنشاء مشروع جديد:**
   - انقر على "Create a project"
   - اختر "Connect to Git"

3. **ربط GitHub:**
   - اختر "GitHub" كمسار التحكم بالنسخ
   - انقر على "Begin authorization"
   - اختر المستودع الذي يحتوي على المشروع

4. **إعدادات البناء:**
   - **Build command:** `npm run build`
   - **Build output directory:** `out` (للـ static export)
   - **Node.js version:** `18` أو أحدث

5. **متغيرات البيئة (اختيارية):**
   - يمكنك إضافة متغيرات البيئة إذا كنت تحتاجها

6. **النشر:**
   - انقر على "Save and Deploy"

### 4. النشر التلقائي

بعد إعداد النشر الأولي، كلما قمت برفع تحديثات إلى GitHub، سيتم نشرها تلقائياً على Cloudflare Pages.

## متطلبات Cloudflare Pages

- Node.js 18+ مدعوم
- دعم Static Export من Next.js
- بناء تلقائي وإضافة CSS/JS optimization

## رابط الموقع

بعد النشر، ستحصل على رابط مثل:
`https://your-project.pages.dev`

## إضافة نطاق مخصص

1. في لوحة تحكم Cloudflare Pages، انقر على مشروعك
2. اذهب إلى "Custom domains"
3. أضف نطاقك الخاص
4. اتبع تعليمات إعداد DNS في Cloudflare

## نصائح للنشر الأمثل

### تحسين الأداء

1. **فعّل Cloudflare Cache**
   - في لوحة تحكم Cloudflare Pages
   - اذهب إلى "Caching" واضبط الإعدادات

2. **استخدم Cloudflare Analytics**
   - لتتبع أداء الموقع
   - إحصائيات الزوار

3. **فعّل HTTP/2 و HTTP/3**
   - يتم تفعيلها تلقائياً مع Cloudflare

### الأمان

1. **فعّل HTTPS دائماً**
   - Cloudflare يوفر SSL مجاني

2. **استخدم Content Security Policy**
   - في إعدادات Cloudflare

## استكشاف الأخطاء

### مشاكل البناء

1. **خطأ Node.js version:**
   - تأكد من استخدام Node.js 18+
   - أضف `"engines": {"node": ">=18"}` في package.json

2. **خطأ في التبعيات:**
   - تأكد من وجود package.json كامل
   - شغل `npm install` محلياً للتأكد

3. **خطأ في Static Export:**
   - تأكد من إضافة `output: 'export'` في next.config.js

### مشاكل في العرض

1. **صفحات 404:**
   - تأكد من إعداد routes بشكل صحيح
   - استخدم relative paths في الروابط

2. **مشاكل CSS:**
   - تأكد من بناء Tailwind CSS
   - تأكد من `globals.css` مُضبط بشكل صحيح

## دعم إضافي

- [دليل Cloudflare Pages](https://developers.cloudflare.com/pages/)
- [دليل Next.js للتطوير](https://nextjs.org/docs)
- [دليل GitHub للمبتدئين](https://docs.github.com/en/get-started)