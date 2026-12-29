# مكتبة الاستعارة — نسخة تجريبية ثابتة

موقع عربي RTL ثابت (HTML/CSS/JS بدون إطار) جاهز للنشر على GitHub Pages.
النسخة تجريبية: `noindex` مفعّل، والدفع والقارئ داخل الموقع لم يُبنيا بعد.

## بنية المشروع

```
index.html          الصفحة الرئيسية (كتب مختارة)
books.html          الكتالوج: بحث + فلترة تصنيفات
book.html           صفحة تفاصيل الكتاب (?id=slug)
how.html            كيف تعمل الاستعارة
terms.html          الشروط (مسودة للمراجعة القانونية قبل الإطلاق)
privacy.html        الخصوصية (مسودة)
contact.html        تواصل
data/catalog.json   بيانات الكتالوج كلها — مصدر الحقيقة الوحيد
assets/style.css    الهوية: كحلي/ذهبي/كريمي، خط Cairo
assets/app.js       تحميل الكتالوج وبناء البطاقات
assets/covers/      أغلفة حقيقية بأسماء slug لاتينية (44 غلافًا)
_screenshots/       لقطات اختبار محلية (لا تُنشر بالضرورة)
```

## إضافة كتاب جديد

1. ضع صورة الغلاف في `assets/covers/` باسم slug لاتيني، مثال: `my-book.jpg`
   (الأفضل 1600×2560 بنسبة 5:8).
2. أضف عنصرًا واحدًا إلى مصفوفة `books` في `data/catalog.json`:

```json
{
  "id": "my-book",
  "title": "عنوان الكتاب",
  "author": "اسم المؤلف",
  "pages": 200,
  "category": "روايات",
  "prices": {"7": 10, "14": 15, "21": 20},
  "description": "وصف عربي قصير…",
  "description_en": "Short English description…",
  "badge": "طبعة نظيفة",
  "cover": "assets/covers/my-book.jpg"
}
```

3. حدّث الصفحة — يظهر الكتاب في الكتالوج والبحث والفلترة تلقائيًا.
   للكتب غير الصادرة بعد استخدم الشارة `ترجمة جديدة — قريبًا`.

**قاعدة صارمة:** لا تضع نصوص الكتب الكاملة (MD/EPUB/PDF) في هذا الريبو العام أبدًا؛
النصوص تبقى في الريبو الخاص `kotobi-library-content`، والقارئ المحمي يقرأ منها لاحقًا.

## النشر على GitHub Pages

1. ارفع محتوى هذا المجلد إلى ريبو الموقع العام (الفرع `main`).
2. في الريبو: Settings → Pages → Source: Deploy from a branch → `main` / `(root)`.
3. يظهر الموقع على `https://<username>.github.io/<repo>/` خلال دقائق.
4. قبل الإطلاق الرسمي فقط: احذف سطر `noindex` من الصفحات، واربط الدومين
   `kotobidigital.com` من Settings → Pages → Custom domain مع تحديث DNS.

## تشغيل محلي

```bash
python3 -m http.server 8765
# افتح http://localhost:8765
```

(فتح الملفات مباشرة بـ file:// لن يعمل لأن الكتالوج يُقرأ بـ fetch.)
