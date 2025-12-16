/**
 * منصة دراسية - ملف JavaScript الرئيسي
 * يحتوي على جميع الوظائف المتعلقة بإدارة المواد والمحتوى
 */

// ========================================
// وظائف التحقق من تسجيل الدخول
// ========================================

/**
 * التحقق من تسجيل دخول الأدمن
 * @returns {boolean} true إذا كان الأدمن مسجل دخول
 */
function isAdminLoggedIn() {
    const isLoggedIn = localStorage.getItem('isAdminLoggedIn');
    const loginTime = localStorage.getItem('loginTime');
    
    if (!isLoggedIn || !loginTime) {
        return false;
    }
    
    // التحقق من انتهاء صلاحية الجلسة (24 ساعة)
    const currentTime = new Date().getTime();
    const timeDifference = currentTime - parseInt(loginTime);
    const hoursDifference = timeDifference / (1000 * 60 * 60);
    
    if (hoursDifference > 24) {
        // انتهت صلاحية الجلسة
        localStorage.removeItem('isAdminLoggedIn');
        localStorage.removeItem('loginTime');
        return false;
    }
    
    return isLoggedIn === 'true';
}

// ========================================
// وظائف إدارة المواد
// ========================================

/**
 * الحصول على جميع المواد
 * @returns {Array} مصفوفة المواد
 */
function getSubjects() {
    const subjects = localStorage.getItem('subjects');
    return subjects ? JSON.parse(subjects) : [];
}

/**
 * الحصول على مادة محددة بواسطة ID
 * @param {string} id - معرف المادة
 * @returns {Object|null} بيانات المادة أو null
 */
function getSubjectById(id) {
    const subjects = getSubjects();
    return subjects.find(subject => subject.id === id) || null;
}

/**
 * إضافة مادة جديدة
 * @param {string} name - اسم المادة
 * @param {string} icon - أيقونة المادة
 * @returns {Object} المادة المضافة
 */
function addSubject(name, icon) {
    const subjects = getSubjects();
    
    const newSubject = {
        id: generateId(),
        name: name,
        icon: icon,
        createdAt: new Date().toISOString()
    };
    
    subjects.push(newSubject);
    localStorage.setItem('subjects', JSON.stringify(subjects));
    
    // إنشاء محتوى فارغ للأقسام الخمسة
    const sections = ['lectures', 'sections', 'quizzes', 'midterm', 'final'];
    sections.forEach(section => {
        const key = `subject_${newSubject.id}_${section}`;
        localStorage.setItem(key, JSON.stringify([]));
    });
    
    return newSubject;
}

/**
 * تحديث بيانات مادة
 * @param {string} id - معرف المادة
 * @param {Object} updates - البيانات المحدثة
 * @returns {boolean} true إذا تم التحديث بنجاح
 */
function updateSubject(id, updates) {
    const subjects = getSubjects();
    const index = subjects.findIndex(subject => subject.id === id);
    
    if (index === -1) {
        return false;
    }
    
    subjects[index] = {
        ...subjects[index],
        ...updates,
        updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem('subjects', JSON.stringify(subjects));
    return true;
}

/**
 * حذف مادة
 * @param {string} id - معرف المادة
 * @returns {boolean} true إذا تم الحذف بنجاح
 */
function removeSubject(id) {
    const subjects = getSubjects();
    const filteredSubjects = subjects.filter(subject => subject.id !== id);
    
    if (subjects.length === filteredSubjects.length) {
        return false; // المادة غير موجودة
    }
    
    // حذف جميع محتويات المادة
    const sections = ['lectures', 'sections', 'quizzes', 'midterm', 'final'];
    sections.forEach(section => {
        const key = `subject_${id}_${section}`;
        localStorage.removeItem(key);
    });
    
    localStorage.setItem('subjects', JSON.stringify(filteredSubjects));
    return true;
}

// ========================================
// وظائف إدارة المحتوى
// ========================================

/**
 * الحصول على محتوى قسم معين من مادة
 * @param {string} subjectId - معرف المادة
 * @param {string} section - القسم (lectures, sections, quizzes, midterm, final)
 * @returns {Array} مصفوفة المحتويات
 */
function getSubjectContents(subjectId, section) {
    const key = `subject_${subjectId}_${section}`;
    const contents = localStorage.getItem(key);
    return contents ? JSON.parse(contents) : [];
}

/**
 * حفظ محتوى قسم معين
 * @param {string} subjectId - معرف المادة
 * @param {string} section - القسم
 * @param {Array} contents - المحتويات
 */
function saveSubjectContents(subjectId, section, contents) {
    const key = `subject_${subjectId}_${section}`;
    localStorage.setItem(key, JSON.stringify(contents));
}

/**
 * إضافة محتوى جديد لقسم
 * @param {string} subjectId - معرف المادة
 * @param {string} section - القسم
 * @param {string} title - عنوان المحتوى
 * @param {string} link - رابط المحتوى
 * @returns {Object} المحتوى المضاف
 */
function addContent(subjectId, section, title, link) {
    const contents = getSubjectContents(subjectId, section);
    
    const newContent = {
        id: generateId(),
        title: title,
        link: link,
        createdAt: new Date().toISOString()
    };
    
    contents.push(newContent);
    saveSubjectContents(subjectId, section, contents);
    
    return newContent;
}

/**
 * الحصول على محتوى محدد
 * @param {string} subjectId - معرف المادة
 * @param {string} section - القسم
 * @param {string} contentId - معرف المحتوى
 * @returns {Object|null} المحتوى أو null
 */
function getContentById(subjectId, section, contentId) {
    const contents = getSubjectContents(subjectId, section);
    return contents.find(content => content.id === contentId) || null;
}

/**
 * تحديث محتوى
 * @param {string} subjectId - معرف المادة
 * @param {string} section - القسم
 * @param {string} contentId - معرف المحتوى
 * @param {Object} updates - البيانات المحدثة
 * @returns {boolean} true إذا تم التحديث بنجاح
 */
function updateContent(subjectId, section, contentId, updates) {
    const contents = getSubjectContents(subjectId, section);
    const index = contents.findIndex(content => content.id === contentId);
    
    if (index === -1) {
        return false;
    }
    
    contents[index] = {
        ...contents[index],
        ...updates,
        updatedAt: new Date().toISOString()
    };
    
    saveSubjectContents(subjectId, section, contents);
    return true;
}

/**
 * حذف محتوى
 * @param {string} subjectId - معرف المادة
 * @param {string} section - القسم
 * @param {string} contentId - معرف المحتوى
 * @returns {boolean} true إذا تم الحذف بنجاح
 */
function removeContent(subjectId, section, contentId) {
    const contents = getSubjectContents(subjectId, section);
    const filteredContents = contents.filter(content => content.id !== contentId);
    
    if (contents.length === filteredContents.length) {
        return false; // المحتوى غير موجود
    }
    
    saveSubjectContents(subjectId, section, filteredContents);
    return true;
}

// ========================================
// وظائف مساعدة
// ========================================

/**
 * توليد معرف فريد
 * @returns {string} معرف فريد
 */
function generateId() {
    return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

/**
 * تنسيق التاريخ
 * @param {string} dateString - تاريخ ISO
 * @returns {string} تاريخ منسق
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('ar-EG', options);
}

/**
 * التحقق من صحة الرابط
 * @param {string} url - الرابط
 * @returns {boolean} true إذا كان الرابط صحيح
 */
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch (e) {
        return false;
    }
}

// ========================================
// وظائف تصدير واستيراد البيانات
// ========================================

/**
 * تصدير جميع البيانات
 * @returns {Object} كائن يحتوي على جميع البيانات
 */
function exportData() {
    const subjects = getSubjects();
    const data = {
        subjects: subjects,
        contents: {},
        exportDate: new Date().toISOString()
    };
    
    subjects.forEach(subject => {
        const sections = ['lectures', 'sections', 'quizzes', 'midterm', 'final'];
        sections.forEach(section => {
            const key = `subject_${subject.id}_${section}`;
            data.contents[key] = getSubjectContents(subject.id, section);
        });
    });
    
    return data;
}

/**
 * استيراد البيانات
 * @param {Object} data - البيانات المراد استيرادها
 * @returns {boolean} true إذا تم الاستيراد بنجاح
 */
function importData(data) {
    try {
        // حفظ المواد
        localStorage.setItem('subjects', JSON.stringify(data.subjects));
        
        // حفظ المحتويات
        Object.keys(data.contents).forEach(key => {
            localStorage.setItem(key, JSON.stringify(data.contents[key]));
        });
        
        return true;
    } catch (e) {
        console.error('خطأ في استيراد البيانات:', e);
        return false;
    }
}

/**
 * حذف جميع البيانات
 * @returns {boolean} true إذا تم الحذف بنجاح
 */
function clearAllData() {
    if (confirm('هل أنت متأكد من حذف جميع البيانات؟ هذا الإجراء لا يمكن التراجع عنه!')) {
        const subjects = getSubjects();
        
        // حذف محتويات جميع المواد
        subjects.forEach(subject => {
            const sections = ['lectures', 'sections', 'quizzes', 'midterm', 'final'];
            sections.forEach(section => {
                const key = `subject_${subject.id}_${section}`;
                localStorage.removeItem(key);
            });
        });
        
        // حذف المواد
        localStorage.removeItem('subjects');
        
        return true;
    }
    return false;
}

// ========================================
// وظائف البحث
// ========================================

/**
 * البحث في المواد
 * @param {string} query - كلمة البحث
 * @returns {Array} مصفوفة المواد المطابقة
 */
function searchSubjects(query) {
    const subjects = getSubjects();
    const lowerQuery = query.toLowerCase();
    
    return subjects.filter(subject => 
        subject.name.toLowerCase().includes(lowerQuery)
    );
}

/**
 * البحث في محتوى مادة
 * @param {string} subjectId - معرف المادة
 * @param {string} query - كلمة البحث
 * @returns {Object} نتائج البحث مقسمة حسب الأقسام
 */
function searchInSubject(subjectId, query) {
    const lowerQuery = query.toLowerCase();
    const sections = ['lectures', 'sections', 'quizzes', 'midterm', 'final'];
    const results = {};
    
    sections.forEach(section => {
        const contents = getSubjectContents(subjectId, section);
        results[section] = contents.filter(content => 
            content.title.toLowerCase().includes(lowerQuery)
        );
    });
    
    return results;
}

// ========================================
// وظائف الإحصائيات
// ========================================

/**
 * الحصول على إحصائيات المنصة
 * @returns {Object} كائن يحتوي على الإحصائيات
 */
function getStatistics() {
    const subjects = getSubjects();
    let totalContents = 0;
    const sectionCounts = {
        lectures: 0,
        sections: 0,
        quizzes: 0,
        midterm: 0,
        final: 0
    };
    
    subjects.forEach(subject => {
        Object.keys(sectionCounts).forEach(section => {
            const contents = getSubjectContents(subject.id, section);
            sectionCounts[section] += contents.length;
            totalContents += contents.length;
        });
    });
    
    return {
        totalSubjects: subjects.length,
        totalContents: totalContents,
        sectionCounts: sectionCounts
    };
}

/**
 * الحصول على إحصائيات مادة محددة
 * @param {string} subjectId - معرف المادة
 * @returns {Object} إحصائيات المادة
 */
function getSubjectStatistics(subjectId) {
    const sections = ['lectures', 'sections', 'quizzes', 'midterm', 'final'];
    const stats = {
        totalContents: 0,
        sectionCounts: {}
    };
    
    sections.forEach(section => {
        const contents = getSubjectContents(subjectId, section);
        stats.sectionCounts[section] = contents.length;
        stats.totalContents += contents.length;
    });
    
    return stats;
}

// ========================================
// تهيئة البيانات الافتراضية (للتجربة)
// ========================================

/**
 * إضافة بيانات تجريبية
 * يمكن استخدامها لتجربة المنصة
 */
function initializeDemoData() {
    // التحقق من وجود بيانات
    const existingSubjects = getSubjects();
    if (existingSubjects.length > 0) {
        console.log('البيانات موجودة بالفعل');
        return false;
    }
    
    // إضافة مواد تجريبية
    const math = addSubject('الرياضيات', 'fas fa-calculator');
    const physics = addSubject('الفيزياء', 'fas fa-atom');
    const chemistry = addSubject('الكيمياء', 'fas fa-flask');
    
    // إضافة محتوى تجريبي للرياضيات
    addContent(math.id, 'lectures', 'المحاضرة الأولى - المقدمة', 'https://example.com/math-lecture-1');
    addContent(math.id, 'lectures', 'المحاضرة الثانية - الجبر', 'https://example.com/math-lecture-2');
    addContent(math.id, 'quizzes', 'كويز 1 - الفصل الأول', 'https://example.com/math-quiz-1');
    
    // إضافة محتوى تجريبي للفيزياء
    addContent(physics.id, 'lectures', 'المحاضرة الأولى - الحركة', 'https://example.com/physics-lecture-1');
    addContent(physics.id, 'sections', 'سكشن 1 - تطبيقات الحركة', 'https://example.com/physics-section-1');
    
    // إضافة محتوى تجريبي للكيمياء
    addContent(chemistry.id, 'lectures', 'المحاضرة الأولى - الذرة', 'https://example.com/chemistry-lecture-1');
    addContent(chemistry.id, 'midterm', 'نموذج ميدتيرم 2024', 'https://example.com/chemistry-midterm');
    
    console.log('تم إضافة البيانات التجريبية بنجاح');
    return true;
}

// ========================================
// Console Commands للمطورين
// ========================================

// إتاحة الوظائف في console للتجربة
if (typeof window !== 'undefined') {
    window.StudyPlatform = {
        // إدارة المواد
        getSubjects,
        getSubjectById,
        addSubject,
        updateSubject,
        removeSubject,
        
        // إدارة المحتوى
        getSubjectContents,
        addContent,
        updateContent,
        removeContent,
        
        // البحث
        searchSubjects,
        searchInSubject,
        
        // الإحصائيات
        getStatistics,
        getSubjectStatistics,
        
        // البيانات
        exportData,
        importData,
        clearAllData,
        initializeDemoData,
        
        // المساعدة
        isAdminLoggedIn
    };
    
    console.log('%c📚 منصة دراسية', 'font-size: 20px; font-weight: bold; color: #4a90e2;');
    console.log('%cاستخدم StudyPlatform في Console للوصول للوظائف المتقدمة', 'color: #6c757d;');
    console.log('مثال: StudyPlatform.getStatistics()');
}
