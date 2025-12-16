# 📑 فهرس المشروع - منصة دراسية

## 📁 ملفات المشروع

### ملفات HTML (الصفحات):

#### 1. **index.html** - الصفحة الرئيسية
- **الوظيفة:** عرض جميع المواد الدراسية للطلاب
- **المحتوى:**
  - عرض المواد بشكل كروت Grid منظمة
  - أزرار الوصول السريع للأقسام الخمسة
  - زر تسجيل دخول الأدمن
- **الاستخدام:** نقطة البداية للموقع

#### 2. **login.html** - صفحة تسجيل الدخول
- **الوظيفة:** تسجيل دخول الأدمن
- **المحتوى:**
  - نموذج إدخال Password و Code
  - التحقق من البيانات
  - التوجيه للوحة التحكم
- **بيانات الدخول:**
  - Password: `202510040`
  - Code: `poiulkjhm`

#### 3. **admin.html** - لوحة التحكم
- **الوظيفة:** إدارة المواد الدراسية
- **المحتوى:**
  - إضافة/تعديل/حذف المواد
  - ترتيب المواد
  - الانتقال لإدارة محتوى المادة
- **الوصول:** للأدمن فقط (يتطلب تسجيل دخول)

#### 4. **subject.html** - صفحة المادة
- **الوظيفة:** عرض وإدارة محتوى المادة
- **المحتوى:**
  - تبويبات الأقسام الخمسة
  - عرض المحتوى لكل قسم
  - إضافة/تعديل/حذف المحتوى (للأدمن)
- **الاستخدام:** مشترك بين الطلاب والأدمن

---

### ملفات CSS (التصميم):

#### 5. **styles.css** - ملف الأنماط الرئيسي
- **الحجم:** ~15 KB
- **المحتوى:**
  - تصميم عربي كامل (RTL)
  - ألوان هادئة ومريحة
  - Responsive Design
  - أنماط الكروت والأزرار
  - أنماط النماذج والنوافذ المنبثقة
- **الخط:** Cairo من Google Fonts

---

### ملفات JavaScript (البرمجة):

#### 6. **script.js** - ملف JavaScript الرئيسي
- **الحجم:** ~17 KB
- **الوظائف الرئيسية:**
  - إدارة المواد (CRUD)
  - إدارة المحتوى (CRUD)
  - نظام المصادقة
  - التخزين في LocalStorage
  - البحث والإحصائيات
  - تصدير/استيراد البيانات
- **API:** `StudyPlatform` object في Console

---

### ملفات التوثيق:

#### 7. **README.md** - التوثيق الشامل
- **الحجم:** ~12 KB
- **المحتوى:**
  - وصف المشروع والأهداف
  - المميزات الكاملة
  - دليل البدء السريع
  - هيكل المشروع
  - نظام التخزين
  - الوظائف المتقدمة
  - حل المشاكل
  - التطويرات المستقبلية

#### 8. **GUIDE.md** - دليل الاستخدام السريع
- **الحجم:** ~11 KB
- **المحتوى:**
  - خطوات البدء (خطوة بخطوة)
  - دليل الطالب
  - دليل الأدمن
  - نصائح وحيل
  - حل المشاكل الشائعة
  - سيناريوهات الاستخدام

#### 9. **INDEX.md** - هذا الملف
- **الوظيفة:** فهرس سريع لجميع ملفات المشروع

---

## 🗺️ خريطة الموقع (Sitemap)

```
منصة دراسية
│
├── 🏠 الصفحة الرئيسية (index.html)
│   ├── 📚 عرض جميع المواد
│   └── 🔐 زر دخول الأدمن
│
├── 🔑 تسجيل الدخول (login.html)
│   └── ✅ التحقق والتوجيه
│
├── ⚙️ لوحة التحكم (admin.html)
│   ├── ➕ إضافة مادة
│   ├── ✏️ تعديل مادة
│   ├── 🗑️ حذف مادة
│   └── 🔧 إدارة محتوى المادة
│
└── 📖 صفحة المادة (subject.html)
    ├── 📚 المحاضرات
    ├── 👥 السكاشن
    ├── 📝 الكويزات
    ├── 📄 الميدتيرم
    └── 🎓 الفاينل
```

---

## 🔄 تدفق البيانات (Data Flow)

### للطلاب:
```
index.html → اختيار مادة → subject.html → اختيار قسم → عرض المحتوى
```

### للأدمن:
```
login.html → التحقق → admin.html → إدارة المواد
                                   ↓
                          subject.html (وضع الإدارة)
                                   ↓
                          إدارة المحتوى
```

---

## 💾 هيكل البيانات في LocalStorage

### المفاتيح المستخدمة:

#### 1. **subjects** - المواد
```javascript
[
  {
    id: "id_xxx",
    name: "الرياضيات",
    icon: "fas fa-calculator",
    createdAt: "2025-01-01T00:00:00.000Z"
  },
  ...
]
```

#### 2. **subject_{id}_lectures** - محاضرات المادة
```javascript
[
  {
    id: "id_yyy",
    title: "المحاضرة الأولى",
    link: "https://example.com/lecture1.pdf",
    createdAt: "2025-01-01T00:00:00.000Z"
  },
  ...
]
```

#### 3. **subject_{id}_sections** - سكاشن المادة
#### 4. **subject_{id}_quizzes** - كويزات المادة
#### 5. **subject_{id}_midterm** - ميدتيرم المادة
#### 6. **subject_{id}_final** - فاينل المادة

#### 7. **isAdminLoggedIn** - حالة تسجيل الدخول
```javascript
"true" | "false"
```

#### 8. **loginTime** - وقت تسجيل الدخول
```javascript
"1704067200000" // timestamp
```

---

## 🎨 الأيقونات المتاحة

| الأيقونة | الكود | الاستخدام المقترح |
|---------|------|-------------------|
| 🧮 | `fas fa-calculator` | الرياضيات |
| ⚗️ | `fas fa-flask` | الكيمياء |
| ⚛️ | `fas fa-atom` | الفيزياء |
| 🧬 | `fas fa-dna` | الأحياء |
| 📖 | `fas fa-book` | عام |
| 🌍 | `fas fa-globe` | الجغرافيا |
| 🏛️ | `fas fa-landmark` | التاريخ |
| 🗣️ | `fas fa-language` | اللغات |
| 💻 | `fas fa-laptop-code` | البرمجة |
| ✍️ | `fas fa-pen-fancy` | الكتابة |
| 🧠 | `fas fa-brain` | علوم عقلية |
| 📊 | `fas fa-chart-line` | الإحصاء |

---

## 🔧 الوظائف المتقدمة (Console API)

### كائن StudyPlatform:

```javascript
// إدارة المواد
StudyPlatform.getSubjects()
StudyPlatform.getSubjectById(id)
StudyPlatform.addSubject(name, icon)
StudyPlatform.updateSubject(id, updates)
StudyPlatform.removeSubject(id)

// إدارة المحتوى
StudyPlatform.getSubjectContents(subjectId, section)
StudyPlatform.addContent(subjectId, section, title, link)
StudyPlatform.updateContent(subjectId, section, contentId, updates)
StudyPlatform.removeContent(subjectId, section, contentId)

// البحث
StudyPlatform.searchSubjects(query)
StudyPlatform.searchInSubject(subjectId, query)

// الإحصائيات
StudyPlatform.getStatistics()
StudyPlatform.getSubjectStatistics(subjectId)

// إدارة البيانات
StudyPlatform.exportData()
StudyPlatform.importData(data)
StudyPlatform.clearAllData()
StudyPlatform.initializeDemoData()

// المساعدة
StudyPlatform.isAdminLoggedIn()
```

---

## 📊 حجم الملفات

| الملف | الحجم | النوع |
|------|------|-------|
| index.html | ~5 KB | HTML |
| login.html | ~5 KB | HTML |
| admin.html | ~12 KB | HTML |
| subject.html | ~17 KB | HTML |
| styles.css | ~15 KB | CSS |
| script.js | ~17 KB | JavaScript |
| README.md | ~12 KB | Documentation |
| GUIDE.md | ~11 KB | Documentation |
| **المجموع** | **~94 KB** | - |

---

## 🚀 خطوات النشر

### 1. الاستضافة المجانية:
- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting

### 2. الرفع:
- ارفع جميع الملفات (HTML, CSS, JS)
- تأكد من الروابط النسبية

### 3. الوصول:
- شارك رابط index.html مع المستخدمين

---

## ✅ قائمة التحقق (Checklist)

- [x] ✅ الصفحة الرئيسية (index.html)
- [x] ✅ صفحة تسجيل الدخول (login.html)
- [x] ✅ لوحة التحكم (admin.html)
- [x] ✅ صفحة المادة (subject.html)
- [x] ✅ ملف الأنماط (styles.css)
- [x] ✅ ملف JavaScript (script.js)
- [x] ✅ التوثيق الشامل (README.md)
- [x] ✅ دليل الاستخدام (GUIDE.md)
- [x] ✅ فهرس المشروع (INDEX.md)

---

## 🎯 الملخص

المشروع عبارة عن منصة دراسية كاملة مكونة من:
- **4 صفحات HTML** للواجهات المختلفة
- **1 ملف CSS** للتصميم الشامل
- **1 ملف JavaScript** لجميع الوظائف
- **3 ملفات توثيق** للإرشادات والمساعدة

**المجموع:** 9 ملفات فقط، سهلة الإدارة والتطوير! 🎉

---

**للبدء، افتح `index.html` في المتصفح!** 🚀
