/* CV Builder - single-file app */
(() => {
  'use strict';

  // ---------- I18N ----------
  const I18N = {
    ar: {
      brand: 'سيرتي',
      eyebrow: 'مجاني · بدون علامة مائية · متوافق مع ATS',
      heroTitle: 'أنشئ سيرة ذاتية احترافية<br><span class="accent">تُلفت انتباه أصحاب العمل</span>',
      heroSub: 'اكتب بياناتك، شاهد المعاينة مباشرة، وصدّر سيرتك الذاتية PDF خلال دقائق. يدعم العربية والإنجليزية.',
      recommended: 'موصى به',
      startNew: 'إنشاء سيرة جديدة',
      startNewDesc: 'ابدأ من الصفر مع محرر سهل ومعاينة مباشرة.',
      importCv: 'استيراد بيانات محفوظة',
      importCvDesc: 'حمّل ملف JSON سبق تصديره لاستكمال التعديل.',
      trustAts: 'تصاميم متوافقة مع ATS',
      trustLang: 'عربي / English',
      trustFree: 'تصدير PDF مجاني',
      footerNote: 'بياناتك تُحفظ محليًا في متصفحك.',
      home: 'الرئيسية',
      saved: 'محفوظ',
      saving: 'جارٍ الحفظ...',
      exportJson: 'حفظ البيانات',
      downloadPdf: 'تحميل PDF',
      tabContent: 'المحتوى',
      tabDesign: 'التصميم',
      secPersonal: 'المعلومات الشخصية',
      secSummary: 'الملخص المهني',
      secExperience: 'الخبرة العملية',
      secEducation: 'التعليم',
      secSkills: 'المهارات',
      secLanguages: 'اللغات',
      uploadPhoto: 'رفع صورة',
      editPhoto: 'تعديل الصورة',
      removePhoto: 'إزالة',
      photoEditorTitle: 'تعديل الصورة الشخصية',
      photoEditorSub: 'اضبط الحجم والموضع والفلاتر. التعديلات تُطبّق على معاينة السيرة.',
      dragHint: 'اسحب الصورة لضبط الموضع',
      photoShape: 'شكل الإطار',
      shapeCircle: 'دائري',
      shapeRounded: 'مربع دائري',
      shapeSquare: 'مربع',
      zoom: 'التكبير',
      posX: 'الموضع الأفقي',
      posY: 'الموضع العمودي',
      rotation: 'الدوران',
      brightness: 'السطوع',
      contrast: 'التباين',
      saturation: 'التشبع',
      warmth: 'الدفء',
      grayscale: 'أبيض وأسود',
      aiEnhanceTitle: 'تحسين الصورة بالذكاء الاصطناعي',
      aiEnhanceDesc: 'يحلّل الصورة ويضبط الإضاءة والتباين والحدة تلقائيًا على جهازك (بدون رفع الصورة).',
      aiEnhanceBtn: 'تحسين ذكي',
      aiEnhancing: 'جارٍ تحليل الصورة وتحسينها...',
      aiEnhanced: 'تم التحسين تلقائيًا. يمكنك تعديل النتيجة يدويًا.',
      aiNoPhoto: 'ارفع صورة أولًا.',
      resetEdits: 'إعادة ضبط',
      cancel: 'إلغاء',
      savePhoto: 'حفظ الصورة',
      fullName: 'الاسم الكامل',
      jobTitle: 'المسمى الوظيفي',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      location: 'الموقع',
      website: 'الموقع / LinkedIn',
      summaryLabel: 'نبذة مختصرة عن خبراتك وأهدافك',
      summaryHint: 'نصيحة: 2-4 جمل تركز على سنوات الخبرة، التخصص، وأبرز إنجاز.',
      addExperience: 'إضافة خبرة',
      addEducation: 'إضافة تعليم',
      addLanguage: 'إضافة لغة',
      addCustomSection: 'إضافة فقرة جديدة',
      customSection: 'فقرة مخصصة',
      sectionTitle: 'عنوان الفقرة',
      itemTitle: 'العنوان',
      itemSubtitle: 'جهة / مكان (اختياري)',
      itemDate: 'التاريخ (اختياري)',
      itemDesc: 'الوصف',
      addSectionItem: 'إضافة عنصر',
      aiAssistantTitle: 'تحسين السيرة بالذكاء الاصطناعي',
      aiAssistantHint: 'يقترح ملخصًا مهنيًا، مهارات، نقاط خبرة، وشهادات تدريبية بناءً على المسمى والبيانات الحالية. يمكنك تطبيق الاقتراحات بنقرة.',
      aiSuggestBtn: 'اقتراح تحسينات',
      aiClearBtn: 'مسح الاقتراحات',
      aiNoData: 'أضف المسمى الوظيفي أو بعض المهارات أولًا للحصول على اقتراحات أدق.',
      aiApplied: 'تم التطبيق.',
      aiSummary: 'ملخص مقترح',
      aiSkills: 'مهارات مقترحة',
      aiBullets: 'نقاط خبرة مقترحة',
      aiCourses: 'شهادات / دورات مقترحة',
      aiRoles: 'مهام / مسؤوليات مقترحة',
      apply: 'تطبيق',
      add: 'إضافة',
      translateTitle: 'ترجمة السيرة للإنجليزية',
      translateHint: 'ينشئ نسخة إنجليزية كاملة من بيانات السيرة الحالية (مع تبديل اتجاه القالب إلى EN). تتم الترجمة تلقائيًا للنصوص، ويمكنك مراجعتها بعد ذلك.',
      translateBtn: 'إنشاء نسخة إنجليزية',
      translating: 'جارٍ ترجمة السيرة...',
      translated: 'تم إنشاء النسخة الإنجليزية. راجع النصوص للتدقيق.',
      translateError: 'تعذرت الترجمة التلقائية بالكامل. تم تحويل إعدادات اللغة ويمكنك تعديل النصوص يدويًا.',
      translateNoText: 'لا يوجد نص كافٍ للترجمة.',
      skillsLabel: 'أضف مهارة واضغط Enter',
      skillsHint: 'أضف المهارة وحدد مستواها. يمكنك تغيير طريقة العرض في السيرة.',
      skillDisplayLabel: 'طريقة عرض المستوى',
      skillTags: 'بدون مستوى',
      skillBars: 'خطوط',
      skillPercent: 'نسبة %',
      skillStars: 'نجوم',
      skillDots: 'نقاط',
      addSkill: 'إضافة',
      templateLabel: 'النموذج',
      tplClassic: 'كلاسيكي',
      tplModern: 'عصري',
      tplMinimal: 'بسيط',
      tplElegant: 'أنيق',
      accentColor: 'لون التمييز',
      customColor: 'مخصص',
      cvLang: 'لغة السيرة الذاتية',
      cvLangHint: 'يغيّر اتجاه وتنسيق ورقة السيرة الذاتية.',
      fontLabel: 'الخط',
      fontSizeLabel: 'حجم الخط',
      lineHeightLabel: 'تباعد الأسطر',
      marginLabel: 'هوامش الصفحة',
      photoSettingsLabel: 'الصورة الشخصية',
      photoSizeLabel: 'حجم الصورة',
      photoShapeLabel: 'شكل الصورة في السيرة',
      headingsLabel: 'العناوين',
      headingUppercase: 'عناوين بأحرف كبيرة (EN)',
      headingUppercaseSub: 'مناسب للعناوين الإنجليزية.',
      sizeS: 'صغير',
      sizeM: 'متوسط',
      sizeL: 'كبير',
      lhCompact: 'مضغوط',
      lhNormal: 'عادي',
      lhRelaxed: 'مريح',
      marginNarrow: 'ضيقة',
      marginNormal: 'عادية',
      marginWide: 'واسعة',
      showPhoto: 'إظهار الصورة الشخصية',
      showPhotoSub: 'بعض الجهات تفضّل سيرة بدون صورة.',
      resetData: 'مسح البيانات والبدء من جديد',
      previewLabel: 'معاينة مباشرة',
      experience: 'خبرة',
      education: 'تعليم',
      language: 'لغة',
      role: 'المسمى الوظيفي',
      company: 'جهة العمل',
      startDate: 'تاريخ البداية',
      endDate: 'تاريخ النهاية',
      present: 'مثال: حتى الآن',
      description: 'الوصف / الإنجازات',
      degree: 'الدرجة العلمية',
      school: 'الجامعة / المؤسسة',
      eduYear: 'سنة التخرج',
      eduNotes: 'ملاحظات (اختياري)',
      langName: 'اللغة',
      langLevel: 'المستوى',
      remove: 'حذف',
      moveUp: 'أعلى',
      moveDown: 'أسفل',
      phName: 'مثال: أحمد محمد',
      phTitle: 'مثال: مهندس برمجيات',
      phLocation: 'الرياض، السعودية',
      phSummary: 'اكتب ملخصًا مهنيًا يبرز خبراتك وأهم إنجازاتك...',
      phRole: 'مثال: مدير مشاريع',
      phCompany: 'مثال: شركة أرامكو',
      phStart: '2021',
      phEnd: 'حتى الآن',
      phDesc: '• أدرت فريقًا مكونًا من 8 أشخاص...\n• حققت زيادة بنسبة 20% في...',
      phDegree: 'بكالوريوس علوم الحاسب',
      phSchool: 'جامعة الملك سعود',
      phEduYear: '2020',
      phEduNotes: 'بتقدير ممتاز',
      phLang: 'العربية',
      phLangLevel: 'اللغة الأم',
      phSkill: 'مثال: إدارة المشاريع',
      confirmReset: 'هل تريد مسح جميع البيانات والبدء من جديد؟',
      emptySummary: 'أضف ملخصًا مهنيًا ليظهر هنا.',
      emptyExperience: 'أضف خبراتك العملية.',
      emptyEducation: 'أضف مؤهلاتك التعليمية.',
      emptySkills: 'أضف مهاراتك.',
      emptyLanguages: 'أضف اللغات.',
      contactEmail: 'البريد',
      contactPhone: 'الهاتف',
      contactLocation: 'الموقع',
      contactWeb: 'الرابط',
      presentNow: 'حتى الآن'
    },
    en: {
      brand: 'MyResume',
      eyebrow: 'Free · No watermark · ATS-friendly',
      heroTitle: 'Build a professional resume<br><span class="accent">that gets you noticed</span>',
      heroSub: 'Enter your details, see a live preview, and export a polished PDF in minutes. Supports Arabic and English.',
      recommended: 'Recommended',
      startNew: 'Create a new resume',
      startNewDesc: 'Start from scratch with an easy editor and live preview.',
      importCv: 'Import saved data',
      importCvDesc: 'Load a previously exported JSON file to continue editing.',
      trustAts: 'ATS-friendly layouts',
      trustLang: 'Arabic / English',
      trustFree: 'Free PDF export',
      footerNote: 'Your data is saved locally in your browser.',
      home: 'Home',
      saved: 'Saved',
      saving: 'Saving...',
      exportJson: 'Save data',
      downloadPdf: 'Download PDF',
      tabContent: 'Content',
      tabDesign: 'Design',
      secPersonal: 'Personal details',
      secSummary: 'Professional summary',
      secExperience: 'Experience',
      secEducation: 'Education',
      secSkills: 'Skills',
      secLanguages: 'Languages',
      uploadPhoto: 'Upload photo',
      editPhoto: 'Edit photo',
      removePhoto: 'Remove',
      photoEditorTitle: 'Edit profile photo',
      photoEditorSub: 'Adjust size, position, and filters. Changes apply to the resume preview.',
      dragHint: 'Drag image to reposition',
      photoShape: 'Frame shape',
      shapeCircle: 'Circle',
      shapeRounded: 'Rounded',
      shapeSquare: 'Square',
      zoom: 'Zoom',
      posX: 'Horizontal position',
      posY: 'Vertical position',
      rotation: 'Rotation',
      brightness: 'Brightness',
      contrast: 'Contrast',
      saturation: 'Saturation',
      warmth: 'Warmth',
      grayscale: 'Grayscale',
      aiEnhanceTitle: 'AI photo enhancement',
      aiEnhanceDesc: 'Analyzes the photo and auto-adjusts lighting, contrast, and sharpness on your device (no upload).',
      aiEnhanceBtn: 'AI enhance',
      aiEnhancing: 'Analyzing and enhancing photo...',
      aiEnhanced: 'Auto-enhanced. You can fine-tune the result manually.',
      aiNoPhoto: 'Upload a photo first.',
      resetEdits: 'Reset',
      cancel: 'Cancel',
      savePhoto: 'Save photo',
      fullName: 'Full name',
      jobTitle: 'Job title',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      website: 'Website / LinkedIn',
      summaryLabel: 'A short summary of your experience and goals',
      summaryHint: 'Tip: 2–4 sentences focused on years of experience, specialty, and a key achievement.',
      addExperience: 'Add experience',
      addEducation: 'Add education',
      addLanguage: 'Add language',
      addCustomSection: 'Add custom section',
      customSection: 'Custom section',
      sectionTitle: 'Section title',
      itemTitle: 'Title',
      itemSubtitle: 'Organization / place (optional)',
      itemDate: 'Date (optional)',
      itemDesc: 'Description',
      addSectionItem: 'Add item',
      aiAssistantTitle: 'AI resume improvements',
      aiAssistantHint: 'Suggests a professional summary, skills, experience bullets, and training courses based on your title and current data. Apply suggestions with one click.',
      aiSuggestBtn: 'Suggest improvements',
      aiClearBtn: 'Clear suggestions',
      aiNoData: 'Add a job title or some skills first for better suggestions.',
      aiApplied: 'Applied.',
      aiSummary: 'Suggested summary',
      aiSkills: 'Suggested skills',
      aiBullets: 'Suggested experience bullets',
      aiCourses: 'Suggested certifications / courses',
      aiRoles: 'Suggested responsibilities',
      apply: 'Apply',
      add: 'Add',
      translateTitle: 'Translate resume to English',
      translateHint: 'Creates a full English version of the current resume data (and switches resume direction to EN). Text is translated automatically; review afterwards.',
      translateBtn: 'Create English version',
      translating: 'Translating resume...',
      translated: 'English version created. Please review the text.',
      translateError: 'Automatic translation did not fully complete. Language settings were switched; you can edit text manually.',
      translateNoText: 'Not enough text to translate.',
      skillsLabel: 'Type a skill and press Enter',
      skillsHint: 'Add a skill and set its level. You can change how levels appear in the resume.',
      skillDisplayLabel: 'Level display',
      skillTags: 'No level',
      skillBars: 'Bars',
      skillPercent: 'Percent',
      skillStars: 'Stars',
      skillDots: 'Dots',
      addSkill: 'Add',
      templateLabel: 'Template',
      tplClassic: 'Classic',
      tplModern: 'Modern',
      tplMinimal: 'Minimal',
      tplElegant: 'Elegant',
      accentColor: 'Accent color',
      customColor: 'Custom',
      cvLang: 'Resume language',
      cvLangHint: 'Changes the direction and layout of the resume sheet.',
      fontLabel: 'Font',
      fontSizeLabel: 'Font size',
      lineHeightLabel: 'Line spacing',
      marginLabel: 'Page margins',
      photoSettingsLabel: 'Profile photo',
      photoSizeLabel: 'Photo size',
      photoShapeLabel: 'Photo shape in resume',
      headingsLabel: 'Headings',
      headingUppercase: 'Uppercase headings (EN)',
      headingUppercaseSub: 'Useful for English section titles.',
      sizeS: 'Small',
      sizeM: 'Medium',
      sizeL: 'Large',
      lhCompact: 'Compact',
      lhNormal: 'Normal',
      lhRelaxed: 'Relaxed',
      marginNarrow: 'Narrow',
      marginNormal: 'Normal',
      marginWide: 'Wide',
      showPhoto: 'Show profile photo',
      showPhotoSub: 'Some employers prefer a resume without a photo.',
      resetData: 'Clear data and start over',
      previewLabel: 'Live preview',
      experience: 'Experience',
      education: 'Education',
      language: 'Language',
      role: 'Job title',
      company: 'Company',
      startDate: 'Start date',
      endDate: 'End date',
      present: 'e.g. Present',
      description: 'Description / achievements',
      degree: 'Degree',
      school: 'School / University',
      eduYear: 'Graduation year',
      eduNotes: 'Notes (optional)',
      langName: 'Language',
      langLevel: 'Level',
      remove: 'Remove',
      moveUp: 'Up',
      moveDown: 'Down',
      phName: 'e.g. Ahmed Mohammed',
      phTitle: 'e.g. Software Engineer',
      phLocation: 'Riyadh, Saudi Arabia',
      phSummary: 'Write a professional summary highlighting your experience and key achievements...',
      phRole: 'e.g. Project Manager',
      phCompany: 'e.g. Acme Inc.',
      phStart: '2021',
      phEnd: 'Present',
      phDesc: '• Led a team of 8 people...\n• Increased revenue by 20%...',
      phDegree: 'B.Sc. Computer Science',
      phSchool: 'King Saud University',
      phEduYear: '2020',
      phEduNotes: 'Graduated with honors',
      phLang: 'Arabic',
      phLangLevel: 'Native',
      phSkill: 'e.g. Project management',
      confirmReset: 'Clear all data and start over?',
      emptySummary: 'Add a professional summary to show it here.',
      emptyExperience: 'Add your work experience.',
      emptyEducation: 'Add your education.',
      emptySkills: 'Add your skills.',
      emptyLanguages: 'Add languages.',
      contactEmail: 'Email',
      contactPhone: 'Phone',
      contactLocation: 'Location',
      contactWeb: 'Website',
      presentNow: 'Present'
    }
  };

  // ---------- STATE ----------
  const STORAGE_KEY = 'cv_builder_v1';
  const uid = () => Math.random().toString(36).slice(2, 10);

  function defaultPhotoSettings() {
    return {
      zoom: 1,
      x: 0,
      y: 0,
      rotate: 0,
      brightness: 100,
      contrast: 100,
      saturate: 100,
      grayscale: 0,
      warmth: 0,
      shape: 'circle'
    };
  }

  function defaultData() {
    const lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
    const sampleAr = {
      personal: {
        name: 'أحمد محمد',
        title: 'مهندس برمجيات',
        email: 'ahmed@example.com',
        phone: '+966 50 000 0000',
        location: 'الرياض، السعودية',
        website: 'linkedin.com/in/ahmed',
        summary: 'مهندس برمجيات بخبرة 5 سنوات في تطوير تطبيقات الويب والأنظمة الخلفية. متخصص في بناء منتجات قابلة للتوسع وتحسين تجربة المستخدم. أسعى للمساهمة في فريق طموح يقدم حلولًا مؤثرة.',
        photo: '',
        photoOriginal: '',
        photoSettings: defaultPhotoSettings()
      },
      experience: [
        { id: uid(), role: 'مهندس برمجيات أول', company: 'شركة تقنية', start: '2022', end: 'حتى الآن', desc: '• تطوير وصيانة تطبيقات ويب تخدم أكثر من 50 ألف مستخدم.\n• تحسين أداء الواجهة وتقليل زمن التحميل بنسبة 35%.\n• التعاون مع فريق متعدد التخصصات لإطلاق ميزات جديدة.' },
        { id: uid(), role: 'مطور ويب', company: 'شركة حلول رقمية', start: '2019', end: '2022', desc: '• بناء واجهات مستخدم تفاعلية باستخدام JavaScript.\n• تطوير واجهات برمجة تطبيقات REST ودمجها مع الواجهة الأمامية.' }
      ],
      education: [
        { id: uid(), degree: 'بكالوريوس علوم الحاسب', school: 'جامعة الملك سعود', year: '2019', notes: 'تقدير جيد جدًا' }
      ],
      skills: [
        { id: uid(), name: 'JavaScript', level: 90 },
        { id: uid(), name: 'React', level: 85 },
        { id: uid(), name: 'Node.js', level: 80 },
        { id: uid(), name: 'SQL', level: 75 },
        { id: uid(), name: 'Git', level: 85 },
        { id: uid(), name: 'حل المشكلات', level: 90 }
      ],
      languages: [
        { id: uid(), name: 'العربية', level: 'اللغة الأم' },
        { id: uid(), name: 'الإنجليزية', level: 'متقدم' }
      ],
      customSections: [],
      sectionOrder: ['summary','experience','education','skills','languages'],
      settings: { template: 'classic', accent: '#1f6f5c', cvLang: 'ar', font: 'Cairo', showPhoto: true, fontSize: 'm', lineHeight: 'normal', margin: 'normal', photoSize: 'm', photoShape: 'circle', headingCase: 'normal', skillDisplay: 'tags' }
    };
    const sampleEn = {
      personal: {
        name: 'Ahmed Mohammed',
        title: 'Software Engineer',
        email: 'ahmed@example.com',
        phone: '+966 50 000 0000',
        location: 'Riyadh, Saudi Arabia',
        website: 'linkedin.com/in/ahmed',
        summary: 'Software engineer with 5 years of experience building web applications and backend systems. Focused on scalable products and strong user experiences. Looking to contribute to an ambitious team delivering impactful solutions.',
        photo: '',
        photoOriginal: '',
        photoSettings: defaultPhotoSettings()
      },
      experience: [
        { id: uid(), role: 'Senior Software Engineer', company: 'Tech Company', start: '2022', end: 'Present', desc: '• Built and maintained web applications serving 50k+ users.\n• Improved frontend performance and reduced load time by 35%.\n• Collaborated with a cross-functional team to ship new features.' },
        { id: uid(), role: 'Web Developer', company: 'Digital Solutions', start: '2019', end: '2022', desc: '• Developed interactive user interfaces with JavaScript.\n• Built REST APIs and integrated them with frontend applications.' }
      ],
      education: [
        { id: uid(), degree: 'B.Sc. Computer Science', school: 'King Saud University', year: '2019', notes: 'Very Good' }
      ],
      skills: [
        { id: uid(), name: 'JavaScript', level: 90 },
        { id: uid(), name: 'React', level: 85 },
        { id: uid(), name: 'Node.js', level: 80 },
        { id: uid(), name: 'SQL', level: 75 },
        { id: uid(), name: 'Git', level: 85 },
        { id: uid(), name: 'Problem Solving', level: 90 }
      ],
      languages: [
        { id: uid(), name: 'Arabic', level: 'Native' },
        { id: uid(), name: 'English', level: 'Professional' }
      ],
      customSections: [],
      sectionOrder: ['summary','experience','education','skills','languages'],
      settings: { template: 'classic', accent: '#1f6f5c', cvLang: 'en', font: 'Inter', showPhoto: true, fontSize: 'm', lineHeight: 'normal', margin: 'normal', photoSize: 'm', photoShape: 'circle', headingCase: 'normal', skillDisplay: 'tags' }
    };
    return lang === 'en' ? sampleEn : sampleAr;
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || !data.personal || !data.settings) return null;
      return data;
    } catch { return null; }
  }

  let uiLang = localStorage.getItem('cv_builder_ui_lang') || 'ar';
  let state = normalize(load() || defaultData());
  let saveTimer = null;
  let zoom = 1;

  // Photo editor runtime
  let photoEditor = {
    open: false,
    img: null,
    originalSrc: '',
    settings: defaultPhotoSettings(),
    dragging: false,
    dragStart: null
  };

  function t(key) { return (I18N[uiLang] && I18N[uiLang][key]) || I18N.ar[key] || key; }
  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  function nl2brSafe(s) { return esc(s).replace(/\n/g, '<br>'); }
  function has(v) { return String(v || '').trim().length > 0; }

  function persist() {
    clearTimeout(saveTimer);
    setSaveIndicator(true);
    saveTimer = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setSaveIndicator(false);
    }, 350);
  }
  function persistNow() {
    clearTimeout(saveTimer);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    setSaveIndicator(false);
  }
  function setSaveIndicator(saving) {
    const el = document.getElementById('saveIndicator');
    if (!el) return;
    el.classList.toggle('saving', saving);
    const span = el.querySelector('[data-i18n]');
    if (span) span.textContent = saving ? t('saving') : t('saved');
  }

  // ---------- UI LANG ----------
  function applyUiLang() {
    uiLang = uiLang === 'en' ? 'en' : 'ar';
    localStorage.setItem('cv_builder_ui_lang', uiLang);
    document.documentElement.lang = uiLang;
    document.documentElement.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
    document.body.style.fontFamily = uiLang === 'ar'
      ? "'Cairo', system-ui, -apple-system, sans-serif"
      : "'Inter', 'Cairo', system-ui, -apple-system, sans-serif";
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val.includes('<')) el.innerHTML = val;
      else el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      el.title = t(el.getAttribute('data-i18n-title'));
    });
    // placeholders
    const ph = (id, key) => { const el = document.getElementById(id); if (el) el.placeholder = t(key); };
    ph('f_name', 'phName');
    ph('f_title', 'phTitle');
    ph('f_location', 'phLocation');
    ph('f_summary', 'phSummary');
    ph('skillInput', 'phSkill');
    // toggle labels
    document.querySelectorAll('.lang-pill').forEach(el => { el.textContent = uiLang === 'ar' ? 'EN' : 'AR'; });
    // update html lang attribute for doc
    document.title = uiLang === 'ar' ? 'منشئ السيرة الذاتية | CV Builder' : 'Resume Builder | منشئ السيرة الذاتية';
    renderAll();
  }

  // ---------- RENDER: FORM ----------
  function bindPersonalInputs() {
    const map = {
      f_name: 'name', f_title: 'title', f_email: 'email',
      f_phone: 'phone', f_location: 'location', f_website: 'website',
      f_summary: 'summary'
    };
    Object.entries(map).forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (el.value !== (state.personal[key] || '')) el.value = state.personal[key] || '';
    });
  }

  function renderPhoto() {
    const wrap = document.getElementById('photoPreview');
    if (!wrap) return;
    if (state.personal.photo) {
      wrap.classList.add('has-photo');
      wrap.innerHTML = `<img src="${state.personal.photo}" alt="Photo" />`;
    } else {
      wrap.classList.remove('has-photo');
      wrap.innerHTML = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.2" stroke="currentColor" stroke-width="1.5"/><path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    }
  }

  function renderExperience() {
    const list = document.getElementById('experienceList');
    list.innerHTML = state.experience.map((item, idx) => `
      <div class="item-card" data-id="${item.id}">
        <div class="item-card-head">
          <span class="item-card-title">${t('experience')} ${idx + 1}</span>
          <div class="item-actions">
            <button class="icon-action" data-action="exp-up" data-id="${item.id}" title="${t('moveUp')}" ${idx===0?'disabled':''} style="${idx===0?'opacity:.35;pointer-events:none':''}">↑</button>
            <button class="icon-action" data-action="exp-down" data-id="${item.id}" title="${t('moveDown')}" ${idx===state.experience.length-1?'disabled':''} style="${idx===state.experience.length-1?'opacity:.35;pointer-events:none':''}">↓</button>
            <button class="icon-action danger" data-action="exp-del" data-id="${item.id}" title="${t('remove')}">✕</button>
          </div>
        </div>
        <div class="item-grid">
          <label class="field">
            <span>${t('role')}</span>
            <input type="text" data-exp="${item.id}" data-key="role" value="${esc(item.role)}" placeholder="${esc(t('phRole'))}" />
          </label>
          <label class="field">
            <span>${t('company')}</span>
            <input type="text" data-exp="${item.id}" data-key="company" value="${esc(item.company)}" placeholder="${esc(t('phCompany'))}" />
          </label>
          <label class="field">
            <span>${t('startDate')}</span>
            <input type="text" data-exp="${item.id}" data-key="start" value="${esc(item.start)}" placeholder="${esc(t('phStart'))}" />
          </label>
          <label class="field">
            <span>${t('endDate')}</span>
            <input type="text" data-exp="${item.id}" data-key="end" value="${esc(item.end)}" placeholder="${esc(t('phEnd'))}" />
          </label>
          <label class="field full">
            <span>${t('description')}</span>
            <textarea data-exp="${item.id}" data-key="desc" rows="4" placeholder="${esc(t('phDesc'))}">${esc(item.desc)}</textarea>
          </label>
        </div>
      </div>
    `).join('');
  }

  function renderEducation() {
    const list = document.getElementById('educationList');
    list.innerHTML = state.education.map((item, idx) => `
      <div class="item-card" data-id="${item.id}">
        <div class="item-card-head">
          <span class="item-card-title">${t('education')} ${idx + 1}</span>
          <div class="item-actions">
            <button class="icon-action" data-action="edu-up" data-id="${item.id}" title="${t('moveUp')}" ${idx===0?'disabled':''} style="${idx===0?'opacity:.35;pointer-events:none':''}">↑</button>
            <button class="icon-action" data-action="edu-down" data-id="${item.id}" title="${t('moveDown')}" ${idx===state.education.length-1?'disabled':''} style="${idx===state.education.length-1?'opacity:.35;pointer-events:none':''}">↓</button>
            <button class="icon-action danger" data-action="edu-del" data-id="${item.id}" title="${t('remove')}">✕</button>
          </div>
        </div>
        <div class="item-grid">
          <label class="field">
            <span>${t('degree')}</span>
            <input type="text" data-edu="${item.id}" data-key="degree" value="${esc(item.degree)}" placeholder="${esc(t('phDegree'))}" />
          </label>
          <label class="field">
            <span>${t('school')}</span>
            <input type="text" data-edu="${item.id}" data-key="school" value="${esc(item.school)}" placeholder="${esc(t('phSchool'))}" />
          </label>
          <label class="field">
            <span>${t('eduYear')}</span>
            <input type="text" data-edu="${item.id}" data-key="year" value="${esc(item.year)}" placeholder="${esc(t('phEduYear'))}" />
          </label>
          <label class="field">
            <span>${t('eduNotes')}</span>
            <input type="text" data-edu="${item.id}" data-key="notes" value="${esc(item.notes || '')}" placeholder="${esc(t('phEduNotes'))}" />
          </label>
        </div>
      </div>
    `).join('');
  }

  function renderLanguages() {
    const list = document.getElementById('languagesList');
    list.innerHTML = state.languages.map((item, idx) => `
      <div class="item-card" data-id="${item.id}">
        <div class="item-card-head">
          <span class="item-card-title">${t('language')} ${idx + 1}</span>
          <div class="item-actions">
            <button class="icon-action" data-action="lang-up" data-id="${item.id}" title="${t('moveUp')}" ${idx===0?'disabled':''} style="${idx===0?'opacity:.35;pointer-events:none':''}">↑</button>
            <button class="icon-action" data-action="lang-down" data-id="${item.id}" title="${t('moveDown')}" ${idx===state.languages.length-1?'disabled':''} style="${idx===state.languages.length-1?'opacity:.35;pointer-events:none':''}">↓</button>
            <button class="icon-action danger" data-action="lang-del" data-id="${item.id}" title="${t('remove')}">✕</button>
          </div>
        </div>
        <div class="item-grid">
          <label class="field">
            <span>${t('langName')}</span>
            <input type="text" data-lang="${item.id}" data-key="name" value="${esc(item.name)}" placeholder="${esc(t('phLang'))}" />
          </label>
          <label class="field">
            <span>${t('langLevel')}</span>
            <input type="text" data-lang="${item.id}" data-key="level" value="${esc(item.level)}" placeholder="${esc(t('phLangLevel'))}" />
          </label>
        </div>
      </div>
    `).join('');
  }

  function renderCustomSections() {
    const wrap = document.getElementById('customSectionsContainer');
    if (!wrap) return;
    wrap.innerHTML = (state.customSections || []).map((sec, sIdx) => {
      const sectionKey = 'custom:' + sec.id;
      return `
      <section class="form-section" data-section="${esc(sectionKey)}">
        <div class="section-head-row">
          <button class="section-head" type="button">
            <span class="section-head-left">
              <span class="section-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 6h14M5 12h14M5 18h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              </span>
              <span class="section-title">${esc(sec.title || t('customSection'))}</span>
            </span>
            <svg class="chevron" width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </button>
          <div class="section-reorder">
            <button class="icon-action" type="button" data-move-section="${esc(sectionKey)}" data-dir="up" title="${t('moveUp')}">↑</button>
            <button class="icon-action" type="button" data-move-section="${esc(sectionKey)}" data-dir="down" title="${t('moveDown')}">↓</button>
          </div>
        </div>
        <div class="section-body">
          <div class="custom-sec-top">
            <label class="field full" style="margin:0;">
              <span>${t('sectionTitle')}</span>
              <input type="text" data-custom-title="${sec.id}" value="${esc(sec.title || '')}" placeholder="${esc(t('customSection'))}" />
            </label>
            <button class="icon-action danger" type="button" data-action="custom-sec-del" data-id="${sec.id}" title="${t('remove')}" style="margin-top:22px;">✕</button>
          </div>
          <div class="items-list" style="margin-top:14px;">
            ${(sec.items || []).map((item, idx) => `
              <div class="item-card" data-id="${item.id}">
                <div class="item-card-head">
                  <span class="item-card-title">${t('customSection')} ${idx + 1}</span>
                  <div class="item-actions">
                    <button class="icon-action" data-action="custom-item-up" data-sec="${sec.id}" data-id="${item.id}" title="${t('moveUp')}" ${idx===0?'disabled':''} style="${idx===0?'opacity:.35;pointer-events:none':''}">↑</button>
                    <button class="icon-action" data-action="custom-item-down" data-sec="${sec.id}" data-id="${item.id}" title="${t('moveDown')}" ${idx===(sec.items.length-1)?'disabled':''} style="${idx===(sec.items.length-1)?'opacity:.35;pointer-events:none':''}">↓</button>
                    <button class="icon-action danger" data-action="custom-item-del" data-sec="${sec.id}" data-id="${item.id}" title="${t('remove')}">✕</button>
                  </div>
                </div>
                <div class="item-grid">
                  <label class="field">
                    <span>${t('itemTitle')}</span>
                    <input type="text" data-custom-item="${sec.id}" data-id="${item.id}" data-key="title" value="${esc(item.title||'')}" />
                  </label>
                  <label class="field">
                    <span>${t('itemSubtitle')}</span>
                    <input type="text" data-custom-item="${sec.id}" data-id="${item.id}" data-key="subtitle" value="${esc(item.subtitle||'')}" />
                  </label>
                  <label class="field">
                    <span>${t('itemDate')}</span>
                    <input type="text" data-custom-item="${sec.id}" data-id="${item.id}" data-key="date" value="${esc(item.date||'')}" />
                  </label>
                  <div></div>
                  <label class="field full">
                    <span>${t('itemDesc')}</span>
                    <textarea rows="3" data-custom-item="${sec.id}" data-id="${item.id}" data-key="desc">${esc(item.desc||'')}</textarea>
                  </label>
                </div>
              </div>
            `).join('')}
          </div>
          <button class="add-btn" type="button" data-action="custom-item-add" data-id="${sec.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
            <span>${t('addSectionItem')}</span>
          </button>
        </div>
      </section>`;
    }).join('');

    // restore open state (default closed)
    wrap.querySelectorAll('.section-head').forEach(head => {
      head.addEventListener('click', () => head.closest('.form-section').classList.toggle('open'));
    });
  }

  function renderSkills() {
    const wrap = document.getElementById('skillsList');
    const mode = state.settings.skillDisplay || 'tags';
    wrap.innerHTML = state.skills.map((skill, idx) => {
      const level = clamp(Number(skill.level ?? 80), 0, 100);
      return `
      <div class="skill-row" data-skill-id="${skill.id}">
        <div class="skill-row-top">
          <input type="text" class="skill-name-input" data-skill-name="${skill.id}" value="${esc(skill.name)}" placeholder="${esc(t('phSkill'))}" />
          <div class="skill-row-actions">
            <button class="icon-action" data-action="skill-up" data-id="${skill.id}" title="${t('moveUp')}" ${idx===0?'disabled':''} style="${idx===0?'opacity:.35;pointer-events:none':''}">↑</button>
            <button class="icon-action" data-action="skill-down" data-id="${skill.id}" title="${t('moveDown')}" ${idx===state.skills.length-1?'disabled':''} style="${idx===state.skills.length-1?'opacity:.35;pointer-events:none':''}">↓</button>
            <button class="icon-action danger" data-action="skill-del" data-id="${skill.id}" title="${t('remove')}">✕</button>
          </div>
        </div>
        <div class="skill-level-row ${mode === 'tags' ? 'muted-row' : ''}">
          <input type="range" class="skill-range" data-skill-level="${skill.id}" min="0" max="100" step="5" value="${level}" />
          <span class="skill-level-val">${level}%</span>
        </div>
      </div>`;
    }).join('');
  }

  // ---------- RENDER: CV PREVIEW ----------
  function contactItems(p) {
    const items = [];
    if (has(p.email)) items.push({ icon: 'mail', value: p.email });
    if (has(p.phone)) items.push({ icon: 'phone', value: p.phone });
    if (has(p.location)) items.push({ icon: 'pin', value: p.location });
    if (has(p.website)) items.push({ icon: 'link', value: p.website });
    return items;
  }
  function iconSvg(kind) {
    const common = 'width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"';
    if (kind === 'mail') return `<svg ${common}><path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/></svg>`;
    if (kind === 'phone') return `<svg ${common}><path d="M6 4h3l2 5-2 1a11 11 0 005 5l1.2-2L20 15v3a2 2 0 01-2 2A14 14 0 014 6a2 2 0 012-2z"/></svg>`;
    if (kind === 'pin') return `<svg ${common}><path d="M12 21s-6-5.4-6-10a6 6 0 1112 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2.5"/></svg>`;
    if (kind === 'link') return `<svg ${common}><path d="M10 13a5 5 0 007.1 0l2.8-2.8a5 5 0 00-7.1-7.1L11.2 4.7"/><path d="M14 11a5 5 0 00-7.1 0l-2.8 2.8a5 5 0 107.1 7.1l1.6-1.6"/></svg>`;
    return '';
  }

  function formatDesc(text) {
    const raw = String(text || '').trim();
    if (!raw) return '';
    const lines = raw.split('\n').map(l => l.trim()).filter(Boolean);
    const bulletLines = lines.filter(l => /^[-•*]\s+/.test(l));
    if (bulletLines.length >= 1 && bulletLines.length === lines.length) {
      return '<ul>' + lines.map(l => `<li>${esc(l.replace(/^[-•*]\s+/, ''))}</li>`).join('') + '</ul>';
    }
    return `<p class="cv-entry-desc">${nl2brSafe(raw)}</p>`;
  }

  function renderCV() {
    const root = document.getElementById('cvPage');
    const p = state.personal;
    const s = state.settings;
    const cvLang = s.cvLang || 'ar';
    const isAr = cvLang === 'ar';
    const L = I18N[cvLang] || I18N.ar;

    root.dir = isAr ? 'rtl' : 'ltr';
    root.lang = cvLang;
    root.style.setProperty('--cv-accent', s.accent || '#1f6f5c');
    root.style.setProperty('--cv-accent-soft', hexToSoft(s.accent || '#1f6f5c'));
    root.style.fontFamily = `'${s.font || 'Cairo'}', ${s.font === 'Inter' ? "'Cairo', " : "'Inter', "}system-ui, sans-serif`;
    const classes = [
      'cv-page',
      `template-${s.template || 'classic'}`,
      `size-${s.fontSize || 'm'}`,
      `lh-${s.lineHeight || 'normal'}`,
      `margin-${s.margin || 'normal'}`,
      `photo-${s.photoSize || 'm'}`,
      `photo-shape-${s.photoShape || 'circle'}`,
      s.headingCase === 'upper' ? 'heading-upper' : ''
    ].filter(Boolean);
    root.className = classes.join(' ');

    const contact = contactItems(p);
    const contactHtml = contact.map(c => `
      <span class="cv-contact-item">${iconSvg(c.icon)}<span>${esc(c.value)}</span></span>
    `).join('');

    const photoHtml = (s.showPhoto && has(p.photo))
      ? `<img class="cv-photo" src="${p.photo}" alt="" />`
      : '';

    const summarySection = has(p.summary) ? `
      <section class="cv-section">
        <h3 class="cv-section-title">${esc(L.secSummary)}</h3>
        <p class="cv-summary">${nl2brSafe(p.summary)}</p>
      </section>
    ` : '';

    const expItems = state.experience.filter(e => has(e.role) || has(e.company) || has(e.desc) || has(e.start) || has(e.end));
    const expSection = expItems.length ? `
      <section class="cv-section">
        <h3 class="cv-section-title">${esc(L.secExperience)}</h3>
        ${expItems.map(e => `
          <div class="cv-entry">
            <div class="cv-entry-head">
              <div class="cv-entry-role">${esc(e.role || '')}</div>
              <div class="cv-entry-date">${esc([e.start, e.end].filter(has).join(isAr ? ' - ' : ' – '))}</div>
            </div>
            ${has(e.company) ? `<div class="cv-entry-place">${esc(e.company)}</div>` : ''}
            ${has(e.desc) ? `<div class="cv-entry-desc">${formatDesc(e.desc).replace(/^<p class="cv-entry-desc">|<\/p>$/g, '')}</div>` : ''}
          </div>
        `).join('')}
      </section>
    ` : '';

    const eduItems = state.education.filter(e => has(e.degree) || has(e.school) || has(e.year) || has(e.notes));
    const eduSection = eduItems.length ? `
      <section class="cv-section">
        <h3 class="cv-section-title">${esc(L.secEducation)}</h3>
        ${eduItems.map(e => `
          <div class="cv-entry">
            <div class="cv-entry-head">
              <div class="cv-entry-role">${esc(e.degree || '')}</div>
              <div class="cv-entry-date">${esc(e.year || '')}</div>
            </div>
            ${has(e.school) ? `<div class="cv-entry-place">${esc(e.school)}</div>` : ''}
            ${has(e.notes) ? `<div class="cv-entry-desc">${esc(e.notes)}</div>` : ''}
          </div>
        `).join('')}
      </section>
    ` : '';

    const skillItems = state.skills.filter(sk => has(sk.name));
    const skillMode = s.skillDisplay || 'tags';
    const renderSkillVisual = (level) => {
      const pct = clamp(Number(level || 0), 0, 100);
      if (skillMode === 'bars') {
        return `<div class="cv-skill-meter"><div class="cv-skill-meter-fill" style="width:${pct}%"></div></div>`;
      }
      if (skillMode === 'percent') {
        return `<div class="cv-skill-meter"><div class="cv-skill-meter-fill" style="width:${pct}%"></div></div><span class="cv-skill-pct">${pct}%</span>`;
      }
      if (skillMode === 'stars') {
        const stars = Math.round(pct / 20);
        return `<div class="cv-skill-stars" aria-label="${pct}%">${[1,2,3,4,5].map(i => `<span class="${i<=stars?'on':''}">★</span>`).join('')}</div>`;
      }
      if (skillMode === 'dots') {
        const dots = Math.round(pct / 20);
        return `<div class="cv-skill-dots" aria-label="${pct}%">${[1,2,3,4,5].map(i => `<span class="${i<=dots?'on':''}"></span>`).join('')}</div>`;
      }
      return '';
    };
    const skillsSection = skillItems.length ? `
      <section class="cv-section">
        <h3 class="cv-section-title">${esc(L.secSkills)}</h3>
        ${skillMode === 'tags'
          ? `<div class="cv-skills">${skillItems.map(sk => `<span class="cv-skill">${esc(sk.name)}</span>`).join('')}</div>`
          : `<div class="cv-skill-list ${skillMode === 'percent' ? 'is-percent' : ''}">
              ${skillItems.map(sk => `
                <div class="cv-skill-item">
                  <div class="cv-skill-item-head">
                    <span class="cv-skill-name">${esc(sk.name)}</span>
                    ${skillMode === 'percent' ? '' : `<span class="cv-skill-level-label">${clamp(Number(sk.level||0),0,100)}%</span>`}
                  </div>
                  <div class="cv-skill-visual">${renderSkillVisual(sk.level)}</div>
                </div>`).join('')}
            </div>`}
      </section>
    ` : '';

    const langItems = state.languages.filter(l => has(l.name) || has(l.level));
    const langsSection = langItems.length ? `
      <section class="cv-section">
        <h3 class="cv-section-title">${esc(L.secLanguages)}</h3>
        <div class="cv-langs">
          ${langItems.map(l => `
            <div class="cv-lang-row">
              <span class="cv-lang-name">${esc(l.name || '')}</span>
              <span class="cv-lang-level">${esc(l.level || '')}</span>
            </div>
          `).join('')}
        </div>
      </section>
    ` : '';

    const name = esc(p.name || (isAr ? 'اسمك الكامل' : 'Your Name'));
    const title = esc(p.title || (isAr ? 'المسمى الوظيفي' : 'Job Title'));

    const customSectionHtml = (sec) => {
      const items = (sec.items || []).filter(it => has(it.title) || has(it.subtitle) || has(it.date) || has(it.desc));
      if (!items.length && !has(sec.title)) return '';
      const title = esc(sec.title || (uiLang === 'ar' ? 'قسم مخصص' : 'Custom Section'));
      return `
      <section class="cv-section">
        <h3 class="cv-section-title">${title}</h3>
        ${items.map(it => `
          <div class="cv-entry">
            <div class="cv-entry-head">
              <div class="cv-entry-role">${esc(it.title || '')}</div>
              <div class="cv-entry-date">${esc(it.date || '')}</div>
            </div>
            ${has(it.subtitle) ? `<div class="cv-entry-place">${esc(it.subtitle)}</div>` : ''}
            ${has(it.desc) ? `<div class="cv-entry-desc">${formatDesc(it.desc).replace(/^<p class="cv-entry-desc">|<\/p>$/g, '')}</div>` : ''}
          </div>
        `).join('')}
      </section>`;
    };
    const sectionMap = {
      summary: summarySection,
      experience: expSection,
      education: eduSection,
      skills: skillsSection,
      languages: langsSection
    };
    (state.customSections || []).forEach(sec => { sectionMap['custom:' + sec.id] = customSectionHtml(sec); });
    const order = getSectionOrder();
    const orderedMain = order.map(k => sectionMap[k] || '').join('');
    // modern keeps skills/languages in sidebar, others in main
    const sidebarKeys = new Set(['skills','languages']);
    const orderedMainModern = order.filter(k => !sidebarKeys.has(k)).map(k => sectionMap[k] || '').join('');
    const skillsInSidebar = order.includes('skills');
    const langsInSidebar = order.includes('languages');

    if (s.template === 'modern') {
      root.innerHTML = `
        <div class="cv-modern">
          <aside class="cv-sidebar">
            ${photoHtml}
            <h1 class="cv-name">${name}</h1>
            <p class="cv-title">${title}</p>
            ${contact.length ? `
              <div class="cv-side-section">
                <h3 class="cv-side-title">${isAr ? 'التواصل' : 'Contact'}</h3>
                <div class="cv-contact">${contactHtml}</div>
              </div>` : ''}
            ${skillsInSidebar && skillItems.length ? `
              <div class="cv-side-section">
                <h3 class="cv-side-title">${esc(L.secSkills)}</h3>
                ${skillMode === 'tags'
                  ? `<div class="cv-skills">${skillItems.map(sk => `<span class="cv-skill">${esc(sk.name)}</span>`).join('')}</div>`
                  : `<div class="cv-skill-list cv-skill-list-side ${skillMode === 'percent' ? 'is-percent' : ''}">
                      ${skillItems.map(sk => `
                        <div class="cv-skill-item">
                          <div class="cv-skill-item-head">
                            <span class="cv-skill-name">${esc(sk.name)}</span>
                            ${(skillMode === 'percent') ? '' : `<span class="cv-skill-level-label">${clamp(Number(sk.level||0),0,100)}%</span>`}
                          </div>
                          <div class="cv-skill-visual">${renderSkillVisual(sk.level)}</div>
                        </div>`).join('')}
                    </div>`}
              </div>` : ''}
            ${langsInSidebar && langItems.length ? `
              <div class="cv-side-section">
                <h3 class="cv-side-title">${esc(L.secLanguages)}</h3>
                <div class="cv-langs">
                  ${langItems.map(l => `<div class="cv-lang-row"><span class="cv-lang-name">${esc(l.name||'')}</span><span class="cv-lang-level">${esc(l.level||'')}</span></div>`).join('')}
                </div>
              </div>` : ''}
          </aside>
          <main class="cv-main">
            <div class="cv-body">
              ${orderedMainModern}
              ${!skillsInSidebar ? skillsSection : ''}
              ${!langsInSidebar ? langsSection : ''}
            </div>
          </main>
        </div>`;
    } else {
      // classic + minimal + elegant share structure
      const inner = `
        <header class="cv-header">
          ${photoHtml}
          <div class="cv-header-text">
            <h1 class="cv-name">${name}</h1>
            <p class="cv-title">${title}</p>
            ${contact.length ? `<div class="cv-contact">${contactHtml}</div>` : ''}
          </div>
        </header>
        <div class="cv-body">
          ${orderedMain}
        </div>`;
      const wrapClass = s.template === 'minimal' ? 'cv-minimal' : (s.template === 'elegant' ? 'cv-elegant' : 'cv-classic');
      root.innerHTML = `<div class="${wrapClass}">${inner}</div>`;
    }

    // sync mobile preview if open
    syncMobilePreview();
    schedulePreviewScale();
  }

  function hexToSoft(hex) {
    const h = (hex || '#1f6f5c').replace('#','');
    const full = h.length === 3 ? h.split('').map(c=>c+c).join('') : h;
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return '#e8f3f0';
    const r = (num >> 16) & 255, g = (num >> 8) & 255, b = num & 255;
    const mix = (c) => Math.round(c + (255 - c) * 0.88);
    return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
  }

  // ---------- AI SUGGESTIONS ----------
  function detectRoleKey() {
    const text = [
      state.personal.title, state.personal.summary,
      ...state.skills.map(s=>s.name),
      ...state.experience.map(e => `${e.role} ${e.desc}`)
    ].join(' ').toLowerCase();
    const has = (...words) => words.some(w => text.includes(w));
    if (has('software','developer','programmer','مهندس برمجيات','مطور','برمجة','frontend','backend','full stack','ويب')) return 'software';
    if (has('accountant','accounting','finance','محاسب','محاسبة','مالية')) return 'accounting';
    if (has('marketing','marketer','seo','تسويق','مسوق')) return 'marketing';
    if (has('designer','ui','ux','graphic','مصمم','تصميم')) return 'design';
    if (has('project manager','pmp','مدير مشاريع','إدارة مشاريع')) return 'pm';
    if (has('sales','مبيعات','مندوب')) return 'sales';
    if (has('teacher','instructor','معلم','مدرس','تدريس')) return 'teacher';
    return 'general';
  }

  const AI_LIBRARY = {
    software: {
      summary: {
        ar: 'محترف في مجال التقنية بخبرة في تطوير الحلول البرمجية وتحسين الأداء وتجربة المستخدم. أعمل على تحويل المتطلبات إلى منتجات عملية عالية الجودة، مع اهتمام بالتفاصيل والعمل ضمن فرق متعددة التخصصات لتحقيق أهداف العمل.',
        en: 'Technology professional with experience building software solutions, improving performance, and enhancing user experience. Skilled at turning requirements into high-quality products and collaborating with cross-functional teams to deliver business goals.'
      },
      skills: ['JavaScript','TypeScript','React','Node.js','REST APIs','SQL','Git','Problem Solving','Agile'],
      bullets: {
        ar: ['طوّرت ميزات جديدة حسّنت تجربة المستخدم ورفعت كفاءة الاستخدام.', 'حسّنت الأداء وقُلّلت زمن الاستجابة من خلال تحسين الكود والبنية.', 'تعاونت مع فريق متعدد التخصصات لتسليم المهام ضمن الوقت المحدد.'],
        en: ['Developed new features that improved user experience and product efficiency.', 'Optimized performance and reduced response time through code and architecture improvements.', 'Collaborated with a cross-functional team to deliver tasks on schedule.']
      },
      courses: ['AWS Cloud Practitioner','Google Project Management','Meta Front-End Developer','Clean Code / Software Architecture']
    },
    accounting: {
      summary: {
        ar: 'محاسب دقيق ومنظم بخبرة في إعداد التقارير المالية ومتابعة الحسابات والالتزام بالسياسات المحاسبية. أمتلك قدرة على تحليل البيانات المالية ودعم اتخاذ القرار وتحسين دقة السجلات.',
        en: 'Detail-oriented accounting professional experienced in financial reporting, account reconciliation, and compliance. Strong ability to analyze financial data, support decision-making, and improve record accuracy.'
      },
      skills: ['Financial Reporting','Excel','Budgeting','Accounts Payable/Receivable','Reconciliation','VAT','ERP'],
      bullets: {
        ar: ['أعددت تقارير مالية دورية ساعدت الإدارة على متابعة الأداء.', 'راجعت القيود والحسابات وقلّلت الأخطاء المحاسبية.', 'ساهمت في تنظيم عمليات الفوترة والتحصيل وتحسين التدفق النقدي.'],
        en: ['Prepared periodic financial reports to support management performance tracking.', 'Reviewed entries and reconciliations, reducing accounting errors.', 'Streamlined invoicing and collection processes to improve cash flow.']
      },
      courses: ['IFRS Fundamentals','Excel for Accounting','VAT / ZATCA Compliance','SAP / ERP Accounting Basics']
    },
    marketing: {
      summary: {
        ar: 'متخصص تسويق يركز على نمو العلامة التجارية وزيادة التفاعل والمبيعات من خلال حملات مدروسة وتحليل النتائج. أجيد صياغة الرسائل التسويقية والعمل على القنوات الرقمية لتحقيق أهداف measurable.',
        en: 'Marketing professional focused on brand growth, engagement, and sales through data-informed campaigns. Skilled in messaging, digital channels, and performance analysis to achieve measurable goals.'
      },
      skills: ['Digital Marketing','Social Media','SEO','Content Writing','Google Analytics','Campaign Management','Copywriting'],
      bullets: {
        ar: ['خططت ونفذت حملات تسويقية ساهمت في زيادة التفاعل.', 'حللت أداء الحملات وحسّنت النتائج بناءً على البيانات.', 'أنشأت محتوى تسويقيًا متوافقًا مع هوية العلامة التجارية.'],
        en: ['Planned and executed marketing campaigns that increased engagement.', 'Analyzed campaign performance and optimized results based on data.', 'Created brand-aligned marketing content across channels.']
      },
      courses: ['Google Digital Marketing','Meta Social Media Marketing','Google Analytics','SEO Fundamentals']
    },
    design: {
      summary: {
        ar: 'مصمم مبدع يهتم بتصميم تجارب وواجهات واضحة وجذابة تلبي احتياجات المستخدم وأهداف العمل. أمتلك خبرة في تحويل الأفكار إلى تصاميم عملية متناسقة.',
        en: 'Creative designer focused on clear, engaging interfaces and user-centered experiences. Experienced in turning ideas into practical, consistent designs aligned with business goals.'
      },
      skills: ['UI/UX','Figma','Adobe Photoshop','Illustrator','Prototyping','Design Systems','User Research'],
      bullets: {
        ar: ['صممت واجهات مستخدم حسّنت وضوح التجربة وسهولة الاستخدام.', 'أنشأت نماذج أولية وشاركت في اختبار الأفكار قبل التنفيذ.', 'حافظت على اتساق الهوية البصرية عبر المواد والتصاميم.'],
        en: ['Designed user interfaces that improved clarity and usability.', 'Built prototypes and supported idea validation before implementation.', 'Maintained visual consistency across brand materials and product designs.']
      },
      courses: ['Google UX Design','Figma UI Design','Design Systems','Adobe Creative Skills']
    },
    pm: {
      summary: {
        ar: 'مدير مشاريع قادر على التخطيط والتنفيذ والمتابعة لضمان تسليم المشاريع ضمن النطاق والوقت والجودة المطلوبة. أمتلك مهارة في تنسيق الفرق وإدارة المخاطر والتواصل مع أصحاب المصلحة.',
        en: 'Project manager skilled in planning, execution, and delivery within scope, time, and quality targets. Strong at team coordination, risk management, and stakeholder communication.'
      },
      skills: ['Project Planning','Stakeholder Management','Risk Management','Agile/Scrum','Budget Tracking','Reporting','Jira'],
      bullets: {
        ar: ['أدرت مشاريع متعددة وضمنّت التسليم وفق الجدول الزمني.', 'نسّقت بين الفرق وأصحاب المصلحة لتقليل العوائق.', 'تابعت المخاطر والميزانية وقدمت تقارير حالة واضحة.'],
        en: ['Managed multiple projects and ensured on-time delivery.', 'Coordinated teams and stakeholders to remove blockers.', 'Tracked risks and budgets and delivered clear status reporting.']
      },
      courses: ['PMP / CAPM Prep','Google Project Management','Agile Scrum Master','Risk Management Fundamentals']
    },
    sales: {
      summary: {
        ar: 'متخصص مبيعات يركز على بناء علاقات قوية مع العملاء وتحقيق الأهداف البيعية. أجيد فهم احتياج العميل وتقديم حلول مناسبة ترفع رضا العميل والإيرادات.',
        en: 'Sales professional focused on building strong client relationships and achieving revenue targets. Skilled at understanding customer needs and presenting solutions that improve satisfaction and sales.'
      },
      skills: ['Sales Negotiation','CRM','Lead Generation','Customer Relationship','Presentation','Closing'],
      bullets: {
        ar: ['حققت أهدافًا بيعية من خلال متابعة العملاء المحتملين.', 'قدمت عروضًا مخصصة بناءً على احتياج العميل.', 'حافظت على علاقات طويلة المدى مع العملاء لزيادة الاحتفاظ.'],
        en: ['Achieved sales targets through consistent lead follow-up.', 'Delivered tailored offers based on customer needs.', 'Built long-term client relationships to improve retention.']
      },
      courses: ['Sales Negotiation','CRM Fundamentals','Customer Success Basics','Business Communication']
    },
    teacher: {
      summary: {
        ar: 'معلم ملتزم بتقديم تجربة تعليمية واضحة ومحفزة، مع القدرة على تبسيط المفاهيم ومتابعة تقدم المتعلمين. أحرص على تهيئة بيئة تعليمية إيجابية وداعمة.',
        en: 'Dedicated educator committed to clear, engaging learning experiences. Skilled at simplifying concepts, tracking learner progress, and creating a positive learning environment.'
      },
      skills: ['Lesson Planning','Classroom Management','Communication','Assessment','Curriculum Support','Educational Technology'],
      bullets: {
        ar: ['خططت دروسًا تفاعلية ساعدت على تحسين فهم الطلاب.', 'قيّمت أداء الطلاب ووفرت تغذية راجعة داعمة.', 'استخدمت أدوات تعليمية رقمية لتعزيز التفاعل.'],
        en: ['Planned interactive lessons that improved student understanding.', 'Assessed student performance and provided supportive feedback.', 'Used digital learning tools to increase engagement.']
      },
      courses: ['Classroom Management','Instructional Design Basics','Google for Education','Assessment Strategies']
    },
    general: {
      summary: {
        ar: 'محترف طموح يتمتع بقدرة على التعلم السريع والعمل ضمن فريق لتحقيق أهداف المؤسسة. أركز على تطوير مهاراتي وتقديم نتائج عملية عالية الجودة مع الالتزام والانضباط.',
        en: 'Motivated professional with strong learning ability and teamwork skills. Focused on delivering practical, high-quality results while continuously developing my capabilities.'
      },
      skills: ['Communication','Teamwork','Time Management','Problem Solving','Microsoft Office','Adaptability'],
      bullets: {
        ar: ['ساهمت في تنفيذ المهام اليومية بكفاءة وجودة عالية.', 'تعاونت مع الفريق لتحقيق الأهداف المطلوبة في الوقت المحدد.', 'طورت أساليب العمل لتحسين الإنتاجية وتقليل الأخطاء.'],
        en: ['Contributed to daily tasks with efficiency and high quality.', 'Collaborated with the team to meet goals on time.', 'Improved work processes to increase productivity and reduce errors.']
      },
      courses: ['Communication Skills','Time Management','Excel Basics','Customer Service / Professional Skills']
    }
  };

  function generateAiSuggestions() {
    const key = detectRoleKey();
    const lib = AI_LIBRARY[key] || AI_LIBRARY.general;
    const lang = state.settings.cvLang === 'en' ? 'en' : 'ar';
    const title = (state.personal.title || '').trim();
    const hasData = title || state.skills.length || state.experience.length || state.personal.summary;
    const summary = lib.summary[lang] + (title ? (lang === 'ar' ? ` أستهدف فرص ${title} حيث يمكنني إضافة قيمة واضحة.` : ` Seeking opportunities as ${title} where I can add clear value.`) : '');
    const skillSuggestions = lib.skills.filter(s => !state.skills.some(x => x.name.toLowerCase() === s.toLowerCase())).slice(0, 8);
    const bullets = lib.bullets[lang];
    const courses = lib.courses;
    const roles = bullets; // reuse as role/responsibility suggestions

    const box = document.getElementById('aiSuggestions');
    box.innerHTML = `
      ${!hasData ? `<div class="ai-muted">${esc(t('aiNoData'))}</div>` : ''}
      <div class="ai-card">
        <div class="ai-card-head"><div class="ai-card-title">${esc(t('aiSummary'))}</div></div>
        <div class="ai-card-body">${esc(summary)}</div>
        <div class="ai-card-actions"><button class="ai-mini-btn" id="aiApplySummary" type="button">${esc(t('apply'))}</button></div>
      </div>
      <div class="ai-card">
        <div class="ai-card-head"><div class="ai-card-title">${esc(t('aiSkills'))}</div></div>
        <div class="ai-card-body"><div class="ai-chip-list">${skillSuggestions.map(s=>`<span class="ai-chip">${esc(s)}</span>`).join('') || `<span class="ai-muted">${lang==='ar'?'لا توجد مهارات جديدة مقترحة.':'No new skill suggestions.'}</span>`}</div></div>
        <div class="ai-card-actions"><button class="ai-mini-btn" id="aiApplySkills" type="button">${esc(t('add'))}</button></div>
      </div>
      <div class="ai-card">
        <div class="ai-card-head"><div class="ai-card-title">${esc(t('aiBullets'))}</div></div>
        <div class="ai-card-body"><ul>${bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></div>
        <div class="ai-card-actions"><button class="ai-mini-btn" id="aiApplyBullets" type="button">${esc(t('apply'))}</button></div>
      </div>
      <div class="ai-card">
        <div class="ai-card-head"><div class="ai-card-title">${esc(t('aiCourses'))}</div></div>
        <div class="ai-card-body"><ul>${courses.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>
        <div class="ai-card-actions"><button class="ai-mini-btn" id="aiApplyCourses" type="button">${esc(t('add'))}</button></div>
      </div>
    `;

    document.getElementById('aiApplySummary').onclick = () => {
      state.personal.summary = summary;
      bindPersonalInputs(); persist(); renderCV();
    };
    document.getElementById('aiApplySkills').onclick = () => {
      skillSuggestions.forEach(name => {
        if (!state.skills.some(x => x.name.toLowerCase() === name.toLowerCase())) state.skills.push({ id: uid(), name, level: 75 });
      });
      renderSkills(); persist(); renderCV();
    };
    document.getElementById('aiApplyBullets').onclick = () => {
      if (!state.experience.length) state.experience.push({ id: uid(), role: title || (lang==='ar'?'المسمى الوظيفي':'Job Title'), company: '', start: '', end: '', desc: '' });
      const target = state.experience[0];
      const existing = (target.desc || '').trim();
      const toAdd = bullets.map(b => (lang==='ar' ? `• ${b}` : `• ${b}`)).join('\n');
      target.desc = existing ? (existing + '\n' + toAdd) : toAdd;
      renderExperience(); persist(); renderCV();
    };
    document.getElementById('aiApplyCourses').onclick = () => {
      const secTitle = lang === 'ar' ? 'الشهادات والدورات' : 'Certifications & Courses';
      let sec = state.customSections.find(s => (s.title || '').trim().toLowerCase() === secTitle.toLowerCase());
      if (!sec) {
        sec = { id: uid(), title: secTitle, items: [] };
        state.customSections.push(sec);
        const key = 'custom:' + sec.id;
        if (!state.sectionOrder.includes(key)) state.sectionOrder.push(key);
      }
      courses.forEach(c => {
        if (!(sec.items || []).some(it => (it.title||'').toLowerCase() === c.toLowerCase())) {
          sec.items.push({ id: uid(), title: c, subtitle: '', date: '', desc: '' });
        }
      });
      renderCustomSections(); applySectionOrder(); persist(); renderCV();
    };
  }

  // ---------- TRANSLATION ----------
  async function translateTextMyMemory(text, source, target) {
    const q = String(text || '');
    if (!q.trim()) return q;
    const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q.slice(0, 450)) + '&langpair=' + encodeURIComponent(source + '|' + target);
    const res = await fetch(url);
    if (!res.ok) throw new Error('translate http');
    const data = await res.json();
    const out = data?.responseData?.translatedText;
    if (typeof out === 'string' && out.trim()) return out;
    throw new Error('translate empty');
  }

  async function translateMaybe(text, source, target, cache) {
    const raw = String(text || '');
    if (!raw.trim()) return raw;
    const key = source + '|' + target + '|' + raw;
    if (cache.has(key)) return cache.get(key);
    // keep short tokens/emails/urls/phones as-is mostly
    if (/^[\s\d+().@:/-]+$/.test(raw) || raw.includes('@') || raw.startsWith('http')) {
      cache.set(key, raw); return raw;
    }
    try {
      // split long text into chunks
      const chunks = raw.match(/[\s\S]{1,420}(\n|$)/g) || [raw];
      const out = [];
      for (const chunk of chunks) {
        out.push(await translateTextMyMemory(chunk, source, target));
      }
      const joined = out.join('');
      cache.set(key, joined);
      return joined;
    } catch {
      cache.set(key, raw);
      return raw;
    }
  }

  async function translateResumeToEnglish() {
    const btn = document.getElementById('translateEnBtn');
    const status = document.getElementById('translateStatus');
    const setStatus = (msg, err) => { if (status) { status.textContent = msg || ''; status.classList.toggle('error', !!err); } };
    btn.disabled = true;
    setStatus(t('translating'));

    const cache = new Map();
    const src = (state.settings.cvLang === 'en') ? 'en' : 'ar';
    const dst = 'en';
    let changed = 0;

    try {
      // personal
      for (const k of ['name','title','location','summary']) {
        const before = state.personal[k] || '';
        const after = await translateMaybe(before, src, dst, cache);
        if (after !== before) { state.personal[k] = after; changed++; }
      }
      // experience
      for (const item of state.experience) {
        for (const k of ['role','company','desc']) {
          const before = item[k] || '';
          const after = await translateMaybe(before, src, dst, cache);
          if (after !== before) { item[k] = after; changed++; }
        }
        if (/حتى الآن/.test(item.end || '')) { item.end = 'Present'; changed++; }
      }
      // education
      for (const item of state.education) {
        for (const k of ['degree','school','notes']) {
          const before = item[k] || '';
          const after = await translateMaybe(before, src, dst, cache);
          if (after !== before) { item[k] = after; changed++; }
        }
      }
      // skills
      for (const item of state.skills) {
        const before = item.name || '';
        const after = await translateMaybe(before, src, dst, cache);
        if (after !== before) { item.name = after; changed++; }
      }
      // languages
      for (const item of state.languages) {
        for (const k of ['name','level']) {
          const before = item[k] || '';
          const after = await translateMaybe(before, src, dst, cache);
          if (after !== before) { item[k] = after; changed++; }
        }
      }
      // custom sections
      for (const sec of state.customSections || []) {
        const bt = sec.title || '';
        const at = await translateMaybe(bt, src, dst, cache);
        if (at !== bt) { sec.title = at; changed++; }
        for (const item of (sec.items || [])) {
          for (const k of ['title','subtitle','date','desc']) {
            const before = item[k] || '';
            const after = await translateMaybe(before, src, dst, cache);
            if (after !== before) { item[k] = after; changed++; }
          }
        }
      }

      state.settings.cvLang = 'en';
      if (state.settings.font === 'Cairo' || state.settings.font === 'Tajawal' || state.settings.font === 'IBM Plex Sans Arabic') {
        state.settings.font = 'Inter';
      }
      persist();
      renderAll();
      setStatus(changed ? t('translated') : t('translateNoText'));
    } catch (err) {
      console.error(err);
      state.settings.cvLang = 'en';
      state.settings.font = 'Inter';
      persist();
      renderAll();
      setStatus(t('translateError'), true);
    } finally {
      btn.disabled = false;
    }
  }

  // ---------- PREVIEW SCALING ----------
  function schedulePreviewScale() {
    requestAnimationFrame(applyPreviewScale);
  }
  function applyPreviewScale() {
    const viewport = document.getElementById('previewViewport');
    const wrap = document.getElementById('previewScaleWrap');
    const page = document.getElementById('cvPage');
    if (!viewport || !wrap || !page) return;
    if (window.matchMedia('print').matches) { wrap.style.transform = 'none'; wrap.style.width = ''; wrap.style.height = ''; return; }
    const available = viewport.clientWidth - 32;
    const pageW = page.offsetWidth;
    const fit = Math.min(1, available / pageW);
    const scale = fit * zoom;
    wrap.style.transform = `scale(${scale})`;
    const h = page.offsetHeight * scale;
    wrap.style.width = (pageW * scale) + 'px';
    wrap.style.height = h + 'px';
  }

  function syncMobilePreview() {
    const overlay = document.getElementById('mobilePreviewOverlay');
    if (!overlay || !overlay.classList.contains('show')) return;
    const body = document.getElementById('mobilePreviewBody');
    const page = document.getElementById('cvPage');
    body.innerHTML = `<div class="preview-scale-wrap" id="mobileScaleWrap">${page.outerHTML}</div>`;
    const clone = body.querySelector('#cvPage');
    if (clone) clone.id = 'cvPageClone';
    requestAnimationFrame(() => {
      const wrap = document.getElementById('mobileScaleWrap');
      const p = body.querySelector('.cv-page');
      if (!wrap || !p) return;
      const available = body.clientWidth - 16;
      const scale = Math.min(1, available / p.offsetWidth);
      wrap.style.transform = `scale(${scale})`;
      wrap.style.width = (p.offsetWidth * scale) + 'px';
      wrap.style.height = (p.offsetHeight * scale) + 'px';
    });
  }

  // ---------- EVENTS ----------
  function wire() {
    // landing
    document.getElementById('startNewBtn').addEventListener('click', () => {
      showApp();
    });
    document.getElementById('importJsonBtn').addEventListener('click', () => {
      document.getElementById('importFileInput').click();
    });
    document.getElementById('importFileInput').addEventListener('change', handleImport);
    document.getElementById('langToggleLanding').addEventListener('click', toggleUiLang);
    document.getElementById('langToggleApp').addEventListener('click', toggleUiLang);

    // topbar
    document.getElementById('backHomeBtn').addEventListener('click', () => {
      persistNow();
      showLanding();
    });
    document.getElementById('downloadPdfBtn').addEventListener('click', downloadPdf);
    document.getElementById('exportJsonBtn').addEventListener('click', exportJson);

    // tabs
    document.querySelectorAll('.panel-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.panel-tab').forEach(b => b.classList.toggle('active', b === btn));
        const target = btn.getAttribute('data-panel');
        document.getElementById('panelContent').classList.toggle('hidden', target !== 'content');
        document.getElementById('panelDesign').classList.toggle('hidden', target !== 'design');
      });
    });

    // section accordions
    document.querySelectorAll('.section-head').forEach(head => {
      head.addEventListener('click', () => {
        const section = head.closest('.form-section');
        section.classList.toggle('open');
      });
    });

    // section reorder
    document.getElementById('panelContent').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-move-section]');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      const key = btn.getAttribute('data-move-section');
      const dir = btn.getAttribute('data-dir');
      const order = getSectionOrder();
      const idx = order.indexOf(key);
      if (idx < 0) return;
      if (dir === 'up' && idx > 0) [order[idx - 1], order[idx]] = [order[idx], order[idx - 1]];
      if (dir === 'down' && idx < order.length - 1) [order[idx + 1], order[idx]] = [order[idx], order[idx + 1]];
      state.sectionOrder = order;
      applySectionOrder();
      persist();
      renderCV();
    });

    // personal inputs
    ['f_name','f_title','f_email','f_phone','f_location','f_website','f_summary'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', (e) => {
        const key = e.target.getAttribute('data-bind').split('.')[1];
        state.personal[key] = e.target.value;
        persist();
        renderCV();
      });
    });

    // photo
    document.getElementById('photoInput').addEventListener('change', handlePhoto);
    document.getElementById('editPhotoBtn').addEventListener('click', openPhotoEditor);
    document.getElementById('removePhotoBtn').addEventListener('click', () => {
      state.personal.photo = '';
      state.personal.photoOriginal = '';
      state.personal.photoSettings = defaultPhotoSettings();
      renderPhoto();
      persist();
      renderCV();
    });

    // photo modal
    document.getElementById('closePhotoModal').addEventListener('click', closePhotoEditor);
    document.getElementById('cancelPhotoModal').addEventListener('click', closePhotoEditor);
    document.getElementById('savePhotoModal').addEventListener('click', savePhotoEdits);
    document.getElementById('resetPhotoEdits').addEventListener('click', resetPhotoEdits);
    document.getElementById('aiEnhanceBtn').addEventListener('click', applyAiEnhance);
    document.getElementById('photoModal').addEventListener('click', (e) => {
      if (e.target.id === 'photoModal') closePhotoEditor();
    });
    ['photoZoom','photoX','photoY','photoRotate','photoBrightness','photoContrast','photoSaturate','photoWarmth','photoGrayscale'].forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener('input', onPhotoControlInput);
    });
    document.getElementById('photoShapeSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-shape]');
      if (!btn) return;
      photoEditor.settings.shape = btn.getAttribute('data-shape');
      syncPhotoEditorControls();
      drawPhotoEditor();
    });
    wirePhotoDrag();

    // add buttons
    document.getElementById('addExperienceBtn').addEventListener('click', () => {
      state.experience.push({ id: uid(), role: '', company: '', start: '', end: '', desc: '' });
      renderExperience();
      persist();
      renderCV();
      focusLast('#experienceList input');
    });
    document.getElementById('addEducationBtn').addEventListener('click', () => {
      state.education.push({ id: uid(), degree: '', school: '', year: '', notes: '' });
      renderEducation();
      persist();
      renderCV();
      focusLast('#educationList input');
    });
    document.getElementById('addLanguageBtn').addEventListener('click', () => {
      state.languages.push({ id: uid(), name: '', level: '' });
      renderLanguages();
      persist();
      renderCV();
      focusLast('#languagesList input');
    });

    document.getElementById('addCustomSectionBtn').addEventListener('click', () => {
      const sec = { id: uid(), title: t('customSection'), items: [{ id: uid(), title: '', subtitle: '', date: '', desc: '' }] };
      state.customSections.push(sec);
      state.sectionOrder = getSectionOrder();
      state.sectionOrder.push('custom:' + sec.id);
      renderCustomSections();
      applySectionOrder();
      persist();
      renderCV();
    });

    document.getElementById('customSectionsContainer').addEventListener('input', onCustomSectionInput);
    document.getElementById('customSectionsContainer').addEventListener('click', onCustomSectionClick);

    document.getElementById('aiSuggestBtn').addEventListener('click', generateAiSuggestions);
    document.getElementById('aiClearBtn').addEventListener('click', () => { document.getElementById('aiSuggestions').innerHTML = ''; });
    document.getElementById('translateEnBtn').addEventListener('click', translateResumeToEnglish);

    // delegated list events
    document.getElementById('experienceList').addEventListener('input', onExpInput);
    document.getElementById('experienceList').addEventListener('click', onExpClick);
    document.getElementById('educationList').addEventListener('input', onEduInput);
    document.getElementById('educationList').addEventListener('click', onEduClick);
    document.getElementById('languagesList').addEventListener('input', onLangInput);
    document.getElementById('languagesList').addEventListener('click', onLangClick);

    // skills
    const skillInput = document.getElementById('skillInput');
    const addSkill = () => {
      const val = skillInput.value.trim().replace(/,$/, '');
      if (!val) return;
      if (!state.skills.some(s => s.name.toLowerCase() === val.toLowerCase())) {
        state.skills.push({ id: uid(), name: val, level: 80 });
      }
      skillInput.value = '';
      renderSkills();
      persist();
      renderCV();
    };
    document.getElementById('addSkillBtn').addEventListener('click', addSkill);
    skillInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault();
        addSkill();
      }
    });
    document.getElementById('skillsList').addEventListener('input', (e) => {
      const nameEl = e.target.closest('[data-skill-name]');
      if (nameEl) {
        const item = state.skills.find(x => x.id === nameEl.getAttribute('data-skill-name'));
        if (!item) return;
        item.name = nameEl.value;
        persist();
        renderCV();
        return;
      }
      const lvlEl = e.target.closest('[data-skill-level]');
      if (lvlEl) {
        const item = state.skills.find(x => x.id === lvlEl.getAttribute('data-skill-level'));
        if (!item) return;
        item.level = clamp(Number(lvlEl.value), 0, 100);
        const val = lvlEl.parentElement.querySelector('.skill-level-val');
        if (val) val.textContent = item.level + '%';
        persist();
        renderCV();
      }
    });
    document.getElementById('skillsList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const id = btn.getAttribute('data-id');
      const action = btn.getAttribute('data-action');
      const idx = state.skills.findIndex(x => x.id === id);
      if (idx < 0) return;
      if (action === 'skill-del') state.skills.splice(idx, 1);
      if (action === 'skill-up' && idx > 0) state.skills.splice(idx - 1, 0, state.skills.splice(idx, 1)[0]);
      if (action === 'skill-down' && idx < state.skills.length - 1) state.skills.splice(idx + 1, 0, state.skills.splice(idx, 1)[0]);
      renderSkills();
      persist();
      renderCV();
    });

    // design controls
    document.getElementById('templateGrid').addEventListener('click', (e) => {
      const card = e.target.closest('[data-template]');
      if (!card) return;
      state.settings.template = card.getAttribute('data-template');
      syncDesignControls();
      persist();
      renderCV();
    });
    document.getElementById('colorSwatches').addEventListener('click', (e) => {
      const sw = e.target.closest('[data-color]');
      if (!sw) return;
      state.settings.accent = sw.getAttribute('data-color');
      syncDesignControls();
      persist();
      renderCV();
    });
    document.getElementById('customAccent').addEventListener('input', (e) => {
      state.settings.accent = e.target.value;
      syncDesignControls();
      persist();
      renderCV();
    });
    document.getElementById('cvLangSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cvlang]');
      if (!btn) return;
      state.settings.cvLang = btn.getAttribute('data-cvlang');
      if (state.settings.cvLang === 'en' && (state.settings.font === 'Cairo' || state.settings.font === 'Tajawal' || state.settings.font === 'IBM Plex Sans Arabic')) state.settings.font = 'Inter';
      if (state.settings.cvLang === 'ar' && state.settings.font === 'Inter') state.settings.font = 'Cairo';
      syncDesignControls();
      persist();
      renderCV();
    });
    document.getElementById('fontSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-font]');
      if (!btn) return;
      state.settings.font = btn.getAttribute('data-font');
      syncDesignControls();
      persist();
      renderCV();
    });
    const bindSeg = (id, key, attr) => {
      document.getElementById(id).addEventListener('click', (e) => {
        const btn = e.target.closest(`[${attr}]`);
        if (!btn) return;
        state.settings[key] = btn.getAttribute(attr);
        syncDesignControls();
        persist();
        renderCV();
      });
    };
    bindSeg('fontSizeSwitch', 'fontSize', 'data-fontsize');
    bindSeg('lineHeightSwitch', 'lineHeight', 'data-lineheight');
    bindSeg('marginSwitch', 'margin', 'data-margin');
    bindSeg('photoSizeSwitch', 'photoSize', 'data-photosize');
    bindSeg('photoShapeSetting', 'photoShape', 'data-photoshape');
    bindSeg('skillDisplaySwitch', 'skillDisplay', 'data-skilldisplay');
    document.getElementById('showPhotoToggle').addEventListener('change', (e) => {
      state.settings.showPhoto = e.target.checked;
      persist();
      renderCV();
    });
    document.getElementById('headingUppercaseToggle').addEventListener('change', (e) => {
      state.settings.headingCase = e.target.checked ? 'upper' : 'normal';
      persist();
      renderCV();
    });
    document.getElementById('resetBtn').addEventListener('click', () => {
      if (!confirm(t('confirmReset'))) return;
      state = defaultData();
      persistNow();
      renderAll();
    });

    // zoom
    document.getElementById('zoomOut').addEventListener('click', () => { zoom = Math.max(0.5, Math.round((zoom - 0.1) * 10) / 10); updateZoom(); });
    document.getElementById('zoomIn').addEventListener('click', () => { zoom = Math.min(1.6, Math.round((zoom + 0.1) * 10) / 10); updateZoom(); });
    window.addEventListener('resize', () => { applyPreviewScale(); syncMobilePreview(); });

    // mobile preview
    document.getElementById('mobilePreviewFab').addEventListener('click', openMobilePreview);
    document.getElementById('closeMobilePreview').addEventListener('click', closeMobilePreview);
    document.getElementById('mobilePreviewOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'mobilePreviewOverlay') closeMobilePreview();
    });
  }

  function focusLast(selector) {
    const list = document.querySelectorAll(selector);
    if (list.length) list[list.length - 1].focus();
  }

  function onExpInput(e) {
    const target = e.target.closest('[data-exp]');
    if (!target) return;
    const id = target.getAttribute('data-exp');
    const key = target.getAttribute('data-key');
    const item = state.experience.find(x => x.id === id);
    if (!item) return;
    item[key] = target.value;
    persist();
    renderCV();
  }
  function onExpClick(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.getAttribute('data-id');
    const action = btn.getAttribute('data-action');
    const idx = state.experience.findIndex(x => x.id === id);
    if (idx < 0) return;
    if (action === 'exp-del') state.experience.splice(idx, 1);
    if (action === 'exp-up' && idx > 0) state.experience.splice(idx - 1, 0, state.experience.splice(idx, 1)[0]);
    if (action === 'exp-down' && idx < state.experience.length - 1) state.experience.splice(idx + 1, 0, state.experience.splice(idx, 1)[0]);
    renderExperience();
    persist();
    renderCV();
  }
  function onEduInput(e) {
    const target = e.target.closest('[data-edu]');
    if (!target) return;
    const item = state.education.find(x => x.id === target.getAttribute('data-edu'));
    if (!item) return;
    item[target.getAttribute('data-key')] = target.value;
    persist();
    renderCV();
  }
  function onEduClick(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.getAttribute('data-id');
    const action = btn.getAttribute('data-action');
    const idx = state.education.findIndex(x => x.id === id);
    if (idx < 0) return;
    if (action === 'edu-del') state.education.splice(idx, 1);
    if (action === 'edu-up' && idx > 0) state.education.splice(idx - 1, 0, state.education.splice(idx, 1)[0]);
    if (action === 'edu-down' && idx < state.education.length - 1) state.education.splice(idx + 1, 0, state.education.splice(idx, 1)[0]);
    renderEducation();
    persist();
    renderCV();
  }
  function onLangInput(e) {
    const target = e.target.closest('[data-lang]');
    if (!target) return;
    const item = state.languages.find(x => x.id === target.getAttribute('data-lang'));
    if (!item) return;
    item[target.getAttribute('data-key')] = target.value;
    persist();
    renderCV();
  }
  function onLangClick(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.getAttribute('data-id');
    const action = btn.getAttribute('data-action');
    const idx = state.languages.findIndex(x => x.id === id);
    if (idx < 0) return;
    if (action === 'lang-del') state.languages.splice(idx, 1);
    if (action === 'lang-up' && idx > 0) state.languages.splice(idx - 1, 0, state.languages.splice(idx, 1)[0]);
    if (action === 'lang-down' && idx < state.languages.length - 1) state.languages.splice(idx + 1, 0, state.languages.splice(idx, 1)[0]);
    renderLanguages();
    persist();
    renderCV();
  }

  function onCustomSectionInput(e) {
    const titleEl = e.target.closest('[data-custom-title]');
    if (titleEl) {
      const sec = state.customSections.find(s => s.id === titleEl.getAttribute('data-custom-title'));
      if (!sec) return;
      sec.title = titleEl.value;
      const headTitle = titleEl.closest('.form-section')?.querySelector('.section-title');
      if (headTitle) headTitle.textContent = sec.title || t('customSection');
      persist();
      renderCV();
      return;
    }
    const itemEl = e.target.closest('[data-custom-item]');
    if (!itemEl) return;
    const sec = state.customSections.find(s => s.id === itemEl.getAttribute('data-custom-item'));
    if (!sec) return;
    const item = (sec.items || []).find(i => i.id === itemEl.getAttribute('data-id'));
    if (!item) return;
    item[itemEl.getAttribute('data-key')] = itemEl.value;
    persist();
    renderCV();
  }

  function onCustomSectionClick(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const secId = btn.getAttribute('data-id') || btn.getAttribute('data-sec');
    const secIdx = state.customSections.findIndex(s => s.id === (btn.getAttribute('data-sec') || btn.getAttribute('data-id')));
    if (secIdx < 0) return;
    const sec = state.customSections[secIdx];

    if (action === 'custom-sec-del') {
      state.customSections.splice(secIdx, 1);
      state.sectionOrder = (state.sectionOrder || []).filter(k => k !== 'custom:' + secId);
      renderCustomSections();
      applySectionOrder();
      persist();
      renderCV();
      return;
    }
    if (action === 'custom-item-add') {
      sec.items.push({ id: uid(), title: '', subtitle: '', date: '', desc: '' });
      renderCustomSections();
      applySectionOrder();
      persist();
      renderCV();
      return;
    }
    const itemId = btn.getAttribute('data-id');
    const idx = (sec.items || []).findIndex(i => i.id === itemId);
    if (idx < 0) return;
    if (action === 'custom-item-del') sec.items.splice(idx, 1);
    if (action === 'custom-item-up' && idx > 0) sec.items.splice(idx - 1, 0, sec.items.splice(idx, 1)[0]);
    if (action === 'custom-item-down' && idx < sec.items.length - 1) sec.items.splice(idx + 1, 0, sec.items.splice(idx, 1)[0]);
    renderCustomSections();
    applySectionOrder();
    persist();
    renderCV();
  }

  // ---------- PHOTO EDITOR ----------
  function getPhotoSettings() {
    const d = defaultPhotoSettings();
    const s = state.personal.photoSettings || {};
    return {
      zoom: clamp(Number(s.zoom ?? d.zoom), 0.5, 3),
      x: clamp(Number(s.x ?? d.x), -100, 100),
      y: clamp(Number(s.y ?? d.y), -100, 100),
      rotate: clamp(Number(s.rotate ?? d.rotate), -180, 180),
      brightness: clamp(Number(s.brightness ?? d.brightness), 50, 150),
      contrast: clamp(Number(s.contrast ?? d.contrast), 50, 150),
      saturate: clamp(Number(s.saturate ?? d.saturate), 0, 180),
      grayscale: clamp(Number(s.grayscale ?? d.grayscale), 0, 100),
      warmth: clamp(Number(s.warmth ?? d.warmth), -40, 40),
      shape: ['circle','rounded','square'].includes(s.shape) ? s.shape : 'circle'
    };
  }
  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function drawPhotoToCanvas(canvas, img, settings, size) {
    const S = size || 800;
    canvas.width = S;
    canvas.height = S;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, S, S);

    // clip shape
    ctx.save();
    ctx.beginPath();
    if (settings.shape === 'circle') {
      ctx.arc(S/2, S/2, S/2, 0, Math.PI * 2);
    } else if (settings.shape === 'rounded') {
      const r = Math.round(S * 0.14);
      roundRect(ctx, 0, 0, S, S, r);
    } else {
      ctx.rect(0, 0, S, S);
    }
    ctx.closePath();
    ctx.clip();

    // background
    ctx.fillStyle = '#f3f6f5';
    ctx.fillRect(0, 0, S, S);

    // image transform
    const baseScale = Math.max(S / img.width, S / img.height);
    const scale = baseScale * (settings.zoom || 1);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const offsetX = (settings.x / 100) * (S * 0.45);
    const offsetY = (settings.y / 100) * (S * 0.45);
    const cx = S / 2 + offsetX;
    const cy = S / 2 + offsetY;

    const warmth = settings.warmth || 0;
    // sepia trick for warmth: combine sepia + saturate/hue via filter string
    const filter = [
      `brightness(${settings.brightness}%)`,
      `contrast(${settings.contrast}%)`,
      `saturate(${settings.saturate}%)`,
      `grayscale(${settings.grayscale}%)`,
      warmth !== 0 ? `sepia(${Math.abs(warmth) * 0.6}%)` : '',
      warmth !== 0 ? `hue-rotate(${warmth * -0.6}deg)` : ''
    ].filter(Boolean).join(' ');
    ctx.filter = filter;

    ctx.translate(cx, cy);
    ctx.rotate((settings.rotate || 0) * Math.PI / 180);
    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.setTransform(1,0,0,1,0,0);
    ctx.filter = 'none';
    ctx.restore();

    // subtle border for non-rect
    ctx.save();
    ctx.beginPath();
    if (settings.shape === 'circle') {
      ctx.arc(S/2, S/2, S/2 - 1, 0, Math.PI * 2);
    } else if (settings.shape === 'rounded') {
      const r = Math.round(S * 0.14);
      roundRect(ctx, 1, 1, S-2, S-2, r);
    } else {
      ctx.rect(1, 1, S-2, S-2);
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w/2, h/2);
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
  }

  async function openPhotoEditor() {
    const src = state.personal.photoOriginal || state.personal.photo;
    if (!src) {
      // no photo yet: trigger upload
      document.getElementById('photoInput').click();
      return;
    }
    try {
      photoEditor.img = await loadImage(src);
    } catch {
      // fallback to current photo
      if (state.personal.photo) photoEditor.img = await loadImage(state.personal.photo);
      else { document.getElementById('photoInput').click(); return; }
    }
    photoEditor.originalSrc = src;
    photoEditor.settings = getPhotoSettings();
    photoEditor.open = true;
    const modal = document.getElementById('photoModal');
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    syncPhotoEditorControls();
    drawPhotoEditor();
    setAiStatus('');
  }

  function closePhotoEditor() {
    const modal = document.getElementById('photoModal');
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    photoEditor.open = false;
    photoEditor.dragging = false;
  }

  function syncPhotoEditorControls() {
    const s = photoEditor.settings;
    const set = (id, val, label) => {
      const el = document.getElementById(id);
      if (el) el.value = String(val);
      const lab = document.getElementById(id + 'Val');
      if (lab) lab.textContent = label;
    };
    set('photoZoom', Math.round(s.zoom * 100), Math.round(s.zoom * 100) + '%');
    set('photoX', Math.round(s.x), String(Math.round(s.x)));
    set('photoY', Math.round(s.y), String(Math.round(s.y)));
    set('photoRotate', Math.round(s.rotate), Math.round(s.rotate) + '°');
    set('photoBrightness', Math.round(s.brightness), Math.round(s.brightness) + '%');
    set('photoContrast', Math.round(s.contrast), Math.round(s.contrast) + '%');
    set('photoSaturate', Math.round(s.saturate), Math.round(s.saturate) + '%');
    set('photoWarmth', Math.round(s.warmth), String(Math.round(s.warmth)));
    set('photoGrayscale', Math.round(s.grayscale), Math.round(s.grayscale) + '%');
    document.querySelectorAll('#photoShapeSwitch .seg').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-shape') === s.shape);
    });
  }

  function drawPhotoEditor() {
    const canvas = document.getElementById('photoCanvas');
    if (!canvas || !photoEditor.img) return;
    drawPhotoToCanvas(canvas, photoEditor.img, photoEditor.settings, 800);
  }

  function onPhotoControlInput(e) {
    const id = e.target.id;
    const v = Number(e.target.value);
    const s = photoEditor.settings;
    switch (id) {
      case 'photoZoom': s.zoom = v / 100; break;
      case 'photoX': s.x = v; break;
      case 'photoY': s.y = v; break;
      case 'photoRotate': s.rotate = v; break;
      case 'photoBrightness': s.brightness = v; break;
      case 'photoContrast': s.contrast = v; break;
      case 'photoSaturate': s.saturate = v; break;
      case 'photoWarmth': s.warmth = v; break;
      case 'photoGrayscale': s.grayscale = v; break;
    }
    syncPhotoEditorControls();
    drawPhotoEditor();
  }

  function resetPhotoEdits() {
    const shape = photoEditor.settings.shape || 'circle';
    photoEditor.settings = defaultPhotoSettings();
    photoEditor.settings.shape = shape;
    syncPhotoEditorControls();
    drawPhotoEditor();
    setAiStatus('');
  }

  async function savePhotoEdits() {
    if (!photoEditor.img) { closePhotoEditor(); return; }
    const out = document.createElement('canvas');
    drawPhotoToCanvas(out, photoEditor.img, photoEditor.settings, 800);
    state.personal.photo = out.toDataURL('image/jpeg', 0.9);
    state.personal.photoOriginal = photoEditor.originalSrc || state.personal.photoOriginal || state.personal.photo;
    state.personal.photoSettings = { ...photoEditor.settings };
    // keep resume photo shape in sync with editor choice
    state.settings.photoShape = photoEditor.settings.shape || state.settings.photoShape || 'circle';
    syncDesignControls();
    renderPhoto();
    persist();
    renderCV();
    closePhotoEditor();
  }

  function setAiStatus(msg, isError) {
    const el = document.getElementById('aiStatus');
    if (!el) return;
    el.textContent = msg || '';
    el.classList.toggle('error', !!isError);
  }

  async function applyAiEnhance() {
    if (!photoEditor.img) { setAiStatus(t('aiNoPhoto'), true); return; }
    const btn = document.getElementById('aiEnhanceBtn');
    btn.disabled = true;
    setAiStatus(t('aiEnhancing'));
    await new Promise(r => setTimeout(r, 200));

    try {
      // Analyze image luminance from a small sample canvas
      const sample = document.createElement('canvas');
      const sw = 160, sh = 160;
      sample.width = sw; sample.height = sh;
      const sctx = sample.getContext('2d');
      sctx.drawImage(photoEditor.img, 0, 0, sw, sh);
      const data = sctx.getImageData(0, 0, sw, sh).data;
      let sum = 0, sum2 = 0, count = sw * sh;
      let dark = 0, bright = 0;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i+1], b = data[i+2];
        const y = 0.299*r + 0.587*g + 0.114*b;
        sum += y;
        sum2 += y * y;
        if (y < 50) dark++;
        if (y > 205) bright++;
      }
      const mean = sum / count;
      const variance = sum2 / count - mean * mean;
      const std = Math.sqrt(Math.max(0, variance));
      const darkRatio = dark / count;
      const brightRatio = bright / count;

      // Smart recommendations (non-destructive: adjust sliders only)
      const s = { ...photoEditor.settings };
      const brightnessTarget = clamp(100 + (128 - mean) * 0.28, 88, 122);
      s.brightness = Math.round(brightnessTarget);

      let contrastTarget = 100;
      if (std < 45) contrastTarget = 100 + (45 - std) * 0.6;
      else if (std < 60) contrastTarget = 100 + (60 - std) * 0.2;
      else if (std > 85) contrastTarget = 100 - (std - 85) * 0.25;
      if (darkRatio > 0.25) contrastTarget += 4;
      s.contrast = Math.round(clamp(contrastTarget, 85, 125));

      if (s.grayscale === 0) {
        s.saturate = Math.round(clamp(106 + (50 - std) * 0.08, 95, 118));
      }
      if (s.warmth === 0) s.warmth = 4;

      if (brightRatio > 0.25 && mean > 160) {
        s.brightness = Math.round(clamp(s.brightness - 6, 85, 120));
        s.contrast = Math.round(clamp(s.contrast + 4, 85, 125));
      }

      // gentle zoom/center suggestion for portrait if no manual edits
      if (s.zoom === 1 && s.x === 0 && s.y === 0) {
        s.zoom = 1.04;
      }

      photoEditor.settings = s;
      syncPhotoEditorControls();
      drawPhotoEditor();
      setAiStatus(t('aiEnhanced'));
    } catch (err) {
      console.error(err);
      setAiStatus((uiLang === 'ar' ? 'تعذر تحسين الصورة.' : 'Could not enhance photo.'), true);
    } finally {
      btn.disabled = false;
    }
  }

  function wirePhotoDrag() {
    const wrap = document.getElementById('photoCanvasWrap');
    if (!wrap) return;
    const getPoint = (e) => {
      if (e.touches && e.touches[0]) return { x: e.touches[0].clientX, y: e.touches[0].clientY };
      return { x: e.clientX, y: e.clientY };
    };
    const start = (e) => {
      if (!photoEditor.open || !photoEditor.img) return;
      photoEditor.dragging = true;
      photoEditor.dragStart = { ...getPoint(e), ox: photoEditor.settings.x, oy: photoEditor.settings.y };
      wrap.classList.add('dragging');
      e.preventDefault();
    };
    const move = (e) => {
      if (!photoEditor.dragging || !photoEditor.dragStart) return;
      const p = getPoint(e);
      const rect = wrap.getBoundingClientRect();
      const dx = ((p.x - photoEditor.dragStart.x) / rect.width) * 140;
      const dy = ((p.y - photoEditor.dragStart.y) / rect.height) * 140;
      photoEditor.settings.x = clamp(photoEditor.dragStart.ox + dx, -100, 100);
      photoEditor.settings.y = clamp(photoEditor.dragStart.oy + dy, -100, 100);
      syncPhotoEditorControls();
      drawPhotoEditor();
      e.preventDefault();
    };
    const end = () => { photoEditor.dragging = false; wrap.classList.remove('dragging'); };
    wrap.addEventListener('mousedown', start);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);
    wrap.addEventListener('touchstart', start, { passive: false });
    window.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', end);
  }

  function handlePhoto(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const img = await loadImage(reader.result);
        // store a reasonably sized original for re-editing
        const max = 1200;
        let w = img.width, h = img.height;
        if (w > max || h > max) {
          const ratio = Math.min(max / w, max / h);
          w = Math.round(w * ratio); h = Math.round(h * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0,0,w,h);
        ctx.drawImage(img, 0, 0, w, h);
        const original = canvas.toDataURL('image/jpeg', 0.9);
        state.personal.photoOriginal = original;
        state.personal.photoSettings = defaultPhotoSettings();

        // render initial cropped photo
        const out = document.createElement('canvas');
        drawPhotoToCanvas(out, img, state.personal.photoSettings, 800);
        state.personal.photo = out.toDataURL('image/jpeg', 0.9);

        renderPhoto();
        persist();
        renderCV();
        // open editor so user can adjust
        await openPhotoEditor();
      } catch (err) {
        console.error(err);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function downloadPdf() {
    // Use browser print; print styles isolate the CV page.
    persistNow();
    // ensure preview is up to date
    renderCV();
    // small delay to let layout settle
    setTimeout(() => window.print(), 80);
  }

  function exportJson() {
    persistNow();
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    const name = (state.personal.name || 'cv').trim().replace(/\s+/g, '-').slice(0, 40) || 'cv';
    a.download = `${name}-data.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 500);
  }

  function handleImport(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        let data = JSON.parse(reader.result);
        if (!data || typeof data !== 'object') throw new Error('Invalid');
        // unwrap common wrappers
        if (!data.personal && data.data && typeof data.data === 'object') data = data.data;
        if (!data.personal && data.resume && typeof data.resume === 'object') data = data.resume;
        if (!data.personal && data.cv && typeof data.cv === 'object') data = data.cv;
        state = normalize(data);
        persistNow();
        showApp();
        renderAll();
      } catch {
        alert(uiLang === 'ar' ? 'تعذر قراءة الملف. تأكد أنه ملف JSON صادر من المنصة.' : 'Could not read the file. Make sure it is a JSON file exported from this app.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function pickArray(...candidates) {
    for (const c of candidates) if (Array.isArray(c)) return c;
    return null;
  }
  function normalizeSkillLevel(v) {
    if (typeof v === 'string') {
      const t = v.trim().toLowerCase();
      const map = {
        'expert': 95, 'advanced': 85, 'proficient': 80, 'intermediate': 65, 'beginner': 40, 'basic': 35, 'native': 100, 'fluent': 90,
        'متقدم': 85, 'خبير': 95, 'متوسط': 65, 'مبتدئ': 40, 'أساسي': 35, 'ممتاز': 90, 'جيد جداً': 80, 'جيد جدا': 80, 'جيد': 65
      };
      if (map[t] !== undefined) return map[t];
      const n = Number(t.replace('%',''));
      if (!Number.isNaN(n)) return normalizeSkillLevel(n);
      return 80;
    }
    const n = Number(v);
    if (Number.isNaN(n)) return 80;
    if (n > 0 && n <= 5) return Math.round(n * 20);
    if (n > 5 && n <= 10) return Math.round(n * 10);
    return clamp(Math.round(n), 0, 100);
  }
  function normalizeSkillItem(x) {
    if (typeof x === 'string') {
      const name = x.trim();
      return name ? { id: uid(), name, level: 80 } : null;
    }
    if (x && typeof x === 'object') {
      const name = String(x.name ?? x.title ?? x.label ?? x.skill ?? x.skillName ?? x.text ?? x.technology ?? x.tool ?? '').trim();
      if (!name) {
        // maybe category wrapper
        const nested = pickArray(x.items, x.skills, x.values, x.children);
        return null;
      }
      const rawLevel = x.level ?? x.value ?? x.percent ?? x.percentage ?? x.rating ?? x.score ?? x.proficiency ?? 80;
      return { id: x.id || uid(), name, level: normalizeSkillLevel(rawLevel) };
    }
    return null;
  }
  function flattenSkillArray(arr) {
    const out = [];
    arr.forEach(x => {
      if (x && typeof x === 'object' && !x.name && !x.title && !x.label && !x.skill && !x.skillName && !x.text && !x.technology && !x.tool) {
        const nested = pickArray(x.items, x.skills, x.values, x.children, x.keywords);
        if (nested) { out.push(...flattenSkillArray(nested)); return; }
      }
      if (x && typeof x === 'object') {
        const nested = pickArray(x.items, x.skills, x.values, x.children, x.keywords);
        const selfName = String(x.name ?? x.title ?? x.label ?? x.skill ?? x.skillName ?? x.text ?? x.technology ?? x.tool ?? '').trim();
        if (nested && !selfName) { out.push(...flattenSkillArray(nested)); return; }
        // if has name and also nested, keep name
      }
      const item = normalizeSkillItem(x);
      if (item) out.push(item);
    });
    return out;
  }
  function normalizeSkills(raw, fallback) {
    if (raw == null) return fallback;
    if (typeof raw === 'string') {
      const parts = raw.split(/[,;\n•|]/).map(s => s.trim()).filter(Boolean);
      if (parts.length) return parts.map(name => ({ id: uid(), name, level: 80 }));
      return fallback;
    }
    const arr = pickArray(raw);
    if (arr) {
      const out = flattenSkillArray(arr);
      return out.length ? out : fallback;
    }
    if (raw && typeof raw === 'object') {
      // maybe { items: [...] }
      const nested = pickArray(raw.items, raw.skills, raw.values, raw.children, raw.list);
      if (nested) {
        const out = flattenSkillArray(nested);
        return out.length ? out : fallback;
      }
      // object map like { "JS": 90, "React": 80 }
      const entries = Object.entries(raw);
      if (entries.length) {
        const out = entries.map(([k, v]) => {
          const name = String(k).trim();
          if (!name) return null;
          if (typeof v === 'number' || typeof v === 'string') return { id: uid(), name, level: normalizeSkillLevel(v) };
          if (v && typeof v === 'object') return normalizeSkillItem({ name, ...v });
          return { id: uid(), name, level: 80 };
        }).filter(Boolean);
        if (out.length) return out;
      }
    }
    return fallback;
  }

  function normalize(data) {
    const d = defaultData();
    const s = data.settings || data.style || data.design || {};
    const p = data.personal || data.personalInfo || data.profile || data.contact || data.basics || {};
    const ps = p.photoSettings || data.photoSettings || {};
    const experienceRaw = pickArray(data.experience, data.experiences, data.work, data.workExperience, data.employment);
    const educationRaw = pickArray(data.education, data.educations, data.studies, data.academics);
    const skillsRaw = data.skills ?? data.skill ?? data.Skills ?? data.technicalSkills ?? data.coreSkills ?? data.competencies ?? data.competences ?? data.expertise ?? p.skills ?? data.sections?.skills;
    const languagesRaw = pickArray(data.languages, data.language, data.langs, p.languages);

    return {
      personal: {
        name: String(p.name ?? p.fullName ?? p.full_name ?? [p.firstName, p.lastName].filter(Boolean).join(' ') ?? data.name ?? '').trim(),
        title: String(p.title ?? p.jobTitle ?? p.headline ?? p.role ?? data.title ?? '').trim(),
        email: String(p.email ?? p.mail ?? data.email ?? '').trim(),
        phone: String(p.phone ?? p.mobile ?? p.phoneNumber ?? data.phone ?? '').trim(),
        location: String(p.location ?? p.address ?? p.city ?? p.country ?? data.location ?? '').trim(),
        website: String(p.website ?? p.linkedin ?? p.link ?? p.url ?? data.website ?? '').trim(),
        summary: String(p.summary ?? p.about ?? p.profile ?? p.objective ?? data.summary ?? '').trim(),
        photo: String(p.photo ?? p.photoUrl ?? p.image ?? p.avatar ?? data.photo ?? '').trim(),
        photoOriginal: String(p.photoOriginal ?? p.originalPhoto ?? p.photo ?? p.photoUrl ?? p.image ?? p.avatar ?? data.photo ?? '').trim(),
        photoSettings: { ...defaultPhotoSettings(), ...ps }
      },
      experience: experienceRaw ? experienceRaw.map(x => ({
        id: x?.id || uid(),
        role: String(x?.role ?? x?.title ?? x?.position ?? x?.jobTitle ?? '').trim(),
        company: String(x?.company ?? x?.employer ?? x?.organization ?? x?.name ?? '').trim(),
        start: String(x?.start ?? x?.startDate ?? x?.from ?? x?.dateStart ?? '').trim(),
        end: String(x?.end ?? x?.endDate ?? x?.to ?? x?.dateEnd ?? (x?.current ? (uiLang === 'ar' ? 'حتى الآن' : 'Present') : '') ?? '').trim(),
        desc: String(x?.desc ?? x?.description ?? x?.summary ?? x?.details ?? (Array.isArray(x?.bullets) ? x.bullets.map(b=>`• ${b}`).join('\n') : '') ?? '').trim()
      })) : d.experience,
      education: educationRaw ? educationRaw.map(x => ({
        id: x?.id || uid(),
        degree: String(x?.degree ?? x?.title ?? x?.field ?? x?.study ?? '').trim(),
        school: String(x?.school ?? x?.institution ?? x?.university ?? x?.academy ?? '').trim(),
        year: String(x?.year ?? x?.date ?? x?.graduation ?? x?.endDate ?? x?.end ?? '').trim(),
        notes: String(x?.notes ?? x?.note ?? x?.description ?? x?.grade ?? '').trim()
      })) : d.education,
      skills: (skillsRaw !== undefined && skillsRaw !== null) ? normalizeSkills(skillsRaw, []) : d.skills,
      languages: languagesRaw ? languagesRaw.map(x => ({
        id: x?.id || uid(),
        name: String((typeof x === 'string' ? x : (x?.name ?? x?.language ?? x?.label ?? ''))).trim(),
        level: String((typeof x === 'string' ? '' : (x?.level ?? x?.proficiency ?? x?.fluency ?? x?.value ?? ''))).trim()
      })).filter(x => x.name || x.level) : (data.languages !== undefined ? [] : d.languages),
      customSections: Array.isArray(data.customSections) ? data.customSections.map(sec => ({
        id: sec?.id || uid(),
        title: String(sec?.title ?? sec?.name ?? sec?.heading ?? (uiLang === 'ar' ? 'قسم مخصص' : 'Custom Section')).trim(),
        items: Array.isArray(sec?.items) ? sec.items.map(it => ({
          id: it?.id || uid(),
          title: String(it?.title ?? it?.name ?? it?.label ?? it?.role ?? '').trim(),
          subtitle: String(it?.subtitle ?? it?.place ?? it?.company ?? it?.issuer ?? '').trim(),
          date: String(it?.date ?? it?.year ?? it?.period ?? '').trim(),
          desc: String(it?.desc ?? it?.description ?? it?.summary ?? it?.text ?? '').trim()
        })) : (typeof sec?.content === 'string' ? [{id:uid(), title:'', subtitle:'', date:'', desc:String(sec.content)}] : [])
      })) : (Array.isArray(d.customSections) ? d.customSections : []),
      sectionOrder: (() => {
        const def = ['summary','experience','education','skills','languages'];
        const raw = data.sectionOrder ?? data.order ?? s.sectionOrder;
        let arr = Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : [];
        // keep known keys only (customs resolved after object built)
        arr = arr.filter(x => def.includes(x) || x.startsWith('custom:'));
        def.forEach(k => { if (!arr.includes(k)) arr.push(k); });
        return arr;
      })(),
      settings: {
        template: ['classic','modern','minimal','elegant'].includes(s.template) ? s.template : 'classic',
        accent: typeof s.accent === 'string' ? s.accent : (typeof s.accentColor === 'string' ? s.accentColor : '#1f6f5c'),
        cvLang: (s.cvLang === 'en' || s.lang === 'en' || s.language === 'en') ? 'en' : 'ar',
        font: ['Cairo','Inter','Tajawal','IBM Plex Sans Arabic'].includes(s.font) ? s.font : 'Cairo',
        showPhoto: s.showPhoto !== false,
        fontSize: ['s','m','l'].includes(s.fontSize) ? s.fontSize : 'm',
        lineHeight: ['compact','normal','relaxed'].includes(s.lineHeight) ? s.lineHeight : 'normal',
        margin: ['narrow','normal','wide'].includes(s.margin) ? s.margin : 'normal',
        photoSize: ['s','m','l'].includes(s.photoSize) ? s.photoSize : 'm',
        photoShape: ['circle','rounded','square'].includes(s.photoShape) ? s.photoShape : (ps.shape || 'circle'),
        headingCase: ['normal','upper'].includes(s.headingCase) ? s.headingCase : 'normal',
        skillDisplay: ['tags','bars','percent','stars','dots'].includes(s.skillDisplay) ? s.skillDisplay : 'tags'
      }
    };
  }

  function syncDesignControls() {
    document.querySelectorAll('.template-card').forEach(c => {
      c.classList.toggle('selected', c.getAttribute('data-template') === state.settings.template);
    });
    document.querySelectorAll('.swatch').forEach(sw => {
      sw.classList.toggle('selected', sw.getAttribute('data-color').toLowerCase() === (state.settings.accent || '').toLowerCase());
    });
    const custom = document.getElementById('customAccent');
    if (custom) custom.value = state.settings.accent || '#1f6f5c';
    document.querySelectorAll('#cvLangSwitch .seg').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-cvlang') === state.settings.cvLang);
    });
    document.querySelectorAll('#fontSwitch .seg').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-font') === state.settings.font);
    });
    document.querySelectorAll('#fontSizeSwitch .seg').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-fontsize') === (state.settings.fontSize || 'm'));
    });
    document.querySelectorAll('#lineHeightSwitch .seg').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lineheight') === (state.settings.lineHeight || 'normal'));
    });
    document.querySelectorAll('#marginSwitch .seg').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-margin') === (state.settings.margin || 'normal'));
    });
    document.querySelectorAll('#photoSizeSwitch .seg').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-photosize') === (state.settings.photoSize || 'm'));
    });
    document.querySelectorAll('#photoShapeSetting .seg').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-photoshape') === (state.settings.photoShape || 'circle'));
    });
    document.querySelectorAll('#skillDisplaySwitch .seg').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-skilldisplay') === (state.settings.skillDisplay || 'tags'));
    });
    document.getElementById('showPhotoToggle').checked = !!state.settings.showPhoto;
    const upper = document.getElementById('headingUppercaseToggle');
    if (upper) upper.checked = state.settings.headingCase === 'upper';
  }

  function updateZoom() {
    document.getElementById('zoomLevel').textContent = Math.round(zoom * 100) + '%';
    applyPreviewScale();
  }

  function openMobilePreview() {
    const overlay = document.getElementById('mobilePreviewOverlay');
    overlay.classList.remove('hidden');
    overlay.classList.add('show');
    syncMobilePreview();
  }
  function closeMobilePreview() {
    const overlay = document.getElementById('mobilePreviewOverlay');
    overlay.classList.remove('show');
    overlay.classList.add('hidden');
  }

  function showApp() {
    document.getElementById('landing').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    document.getElementById('mobilePreviewFab').classList.remove('hidden');
    renderAll();
    window.scrollTo({ top: 0 });
  }
  function showLanding() {
    document.getElementById('app').classList.add('hidden');
    document.getElementById('landing').classList.remove('hidden');
    document.getElementById('mobilePreviewFab').classList.add('hidden');
    closeMobilePreview();
    window.scrollTo({ top: 0 });
  }

  function toggleUiLang() {
    uiLang = uiLang === 'ar' ? 'en' : 'ar';
    applyUiLang();
  }

  function getSectionOrder() {
    const def = ['summary','experience','education','skills','languages'];
    const customKeys = (state.customSections || []).map(s => 'custom:' + s.id);
    let arr = Array.isArray(state.sectionOrder) ? state.sectionOrder.filter(x => typeof x === 'string') : [];
    arr = arr.filter(x => def.includes(x) || customKeys.includes(x));
    def.forEach(k => { if (!arr.includes(k)) arr.push(k); });
    customKeys.forEach(k => { if (!arr.includes(k)) arr.push(k); });
    state.sectionOrder = arr;
    return arr;
  }

  function applySectionOrder() {
    const container = document.getElementById('panelContent');
    const anchor = document.getElementById('customSectionsContainer');
    const order = getSectionOrder();
    order.forEach(key => {
      const el = container.querySelector(`[data-section="${CSS.escape(key)}"]`);
      if (el && anchor) container.insertBefore(el, anchor);
      else if (el) container.appendChild(el);
    });
    order.forEach((key, idx) => {
      const up = container.querySelector(`[data-move-section="${CSS.escape(key)}"][data-dir="up"]`);
      const down = container.querySelector(`[data-move-section="${CSS.escape(key)}"][data-dir="down"]`);
      if (up) { up.style.opacity = idx === 0 ? '.35' : ''; up.style.pointerEvents = idx === 0 ? 'none' : ''; }
      if (down) { down.style.opacity = idx === order.length - 1 ? '.35' : ''; down.style.pointerEvents = idx === order.length - 1 ? 'none' : ''; }
    });
  }

  function renderAll() {
    bindPersonalInputs();
    renderPhoto();
    renderExperience();
    renderEducation();
    renderSkills();
    renderLanguages();
    renderCustomSections();
    syncDesignControls();
    applySectionOrder();
    renderCV();
    updateZoom();
  }

  // ---------- INIT ----------
  function init() {
    wire();
    applyUiLang(); // also calls renderAll
    // if user has data already saved, keep them on landing but ready
    // (no auto-jump; landing is the start point)
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
