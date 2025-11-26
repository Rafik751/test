# دليل النشر السريع - Cloudflare Pages

## الخطوات (5 دقائق)

### 1. تحضير المشروع
```bash
npm install
npm run build
```

### 2. رفع إلى GitHub
```bash
git init
git add .
git commit -m "Initial commit: Next.js website"
git remote add origin https://github.com/USERNAME/REPOSITORY-NAME.git
git push -u origin main
```

### 3. النشر على Cloudflare
1. اذهب إلى [Cloudflare Pages](https://dash.cloudflare.com/)
2. انقر "Create a project" → "Connect to Git"
3. اختر GitHub واختر مستودعك
4. إعدادات البناء:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Node.js version:** `18`
5. انقر "Save and Deploy"

### 4. انتظر 🎉
- انتظر 3-5 دقائق للبناء
- احصل على رابط: `https://your-project.pages.dev`
- النشر التلقائي عند أي تحديث!

## معلومات مهمة
- **Demo Login:** admin / password123
- **Demo Content:** مقالتان جاهزتان
- **Fully Responsive:** يعمل على الجوال والكمبيوتر
- **SEO Optimized:** محسن لمحركات البحث
- **Fast Loading:** تحميل سريع مع Cloudflare

## مشاكل شائعة
- **Build fails:** تأكد من Node.js 18+
- **404 errors:** تأكد من إعدادات Next.js export
- **CSS issues:** شغل `npm run build` محلياً أولاً

**للمزيد من التفاصيل:** اقرأ [DEPLOYMENT.md](./DEPLOYMENT.md)