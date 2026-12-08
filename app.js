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
      removePhoto: 'إزالة',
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
      skillsLabel: 'أضف مهارة واضغط Enter',
      skillsHint: 'افصل بين المهارات بالضغط على Enter بعد كل مهارة.',
      templateLabel: 'النموذج',
      tplClassic: 'كلاسيكي',
      tplModern: 'عصري',
      tplMinimal: 'بسيط',
      accentColor: 'لون التمييز',
      cvLang: 'لغة السيرة الذاتية',
      cvLangHint: 'يغيّر اتجاه وتنسيق ورقة السيرة الذاتية.',
      fontLabel: 'الخط',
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
      removePhoto: 'Remove',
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
      skillsLabel: 'Type a skill and press Enter',
      skillsHint: 'Press Enter after each skill to add it.',
      templateLabel: 'Template',
      tplClassic: 'Classic',
      tplModern: 'Modern',
      tplMinimal: 'Minimal',
      accentColor: 'Accent color',
      cvLang: 'Resume language',
      cvLangHint: 'Changes the direction and layout of the resume sheet.',
      fontLabel: 'Font',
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
        photo: ''
      },
      experience: [
        { id: uid(), role: 'مهندس برمجيات أول', company: 'شركة تقنية', start: '2022', end: 'حتى الآن', desc: '• تطوير وصيانة تطبيقات ويب تخدم أكثر من 50 ألف مستخدم.\n• تحسين أداء الواجهة وتقليل زمن التحميل بنسبة 35%.\n• التعاون مع فريق متعدد التخصصات لإطلاق ميزات جديدة.' },
        { id: uid(), role: 'مطور ويب', company: 'شركة حلول رقمية', start: '2019', end: '2022', desc: '• بناء واجهات مستخدم تفاعلية باستخدام JavaScript.\n• تطوير واجهات برمجة تطبيقات REST ودمجها مع الواجهة الأمامية.' }
      ],
      education: [
        { id: uid(), degree: 'بكالوريوس علوم الحاسب', school: 'جامعة الملك سعود', year: '2019', notes: 'تقدير جيد جدًا' }
      ],
      skills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'حل المشكلات'],
      languages: [
        { id: uid(), name: 'العربية', level: 'اللغة الأم' },
        { id: uid(), name: 'الإنجليزية', level: 'متقدم' }
      ],
      settings: { template: 'classic', accent: '#1f6f5c', cvLang: 'ar', font: 'Cairo', showPhoto: true }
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
        photo: ''
      },
      experience: [
        { id: uid(), role: 'Senior Software Engineer', company: 'Tech Company', start: '2022', end: 'Present', desc: '• Built and maintained web applications serving 50k+ users.\n• Improved frontend performance and reduced load time by 35%.\n• Collaborated with a cross-functional team to ship new features.' },
        { id: uid(), role: 'Web Developer', company: 'Digital Solutions', start: '2019', end: '2022', desc: '• Developed interactive user interfaces with JavaScript.\n• Built REST APIs and integrated them with frontend applications.' }
      ],
      education: [
        { id: uid(), degree: 'B.Sc. Computer Science', school: 'King Saud University', year: '2019', notes: 'Very Good' }
      ],
      skills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'Problem Solving'],
      languages: [
        { id: uid(), name: 'Arabic', level: 'Native' },
        { id: uid(), name: 'English', level: 'Professional' }
      ],
      settings: { template: 'classic', accent: '#1f6f5c', cvLang: 'en', font: 'Inter', showPhoto: true }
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

  let state = load() || defaultData();
  let uiLang = localStorage.getItem('cv_builder_ui_lang') || 'ar';
  let saveTimer = null;
  let zoom = 1;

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

  function renderSkills() {
    const wrap = document.getElementById('skillsChips');
    wrap.innerHTML = state.skills.map((skill, idx) => `
      <span class="chip">
        <span>${esc(skill)}</span>
        <button type="button" class="chip-remove" data-skill-del="${idx}" aria-label="Remove">×</button>
      </span>
    `).join('');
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
    root.className = `cv-page template-${s.template || 'classic'}`;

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

    const skillItems = state.skills.filter(has);
    const skillsSection = skillItems.length ? `
      <section class="cv-section">
        <h3 class="cv-section-title">${esc(L.secSkills)}</h3>
        <div class="cv-skills">
          ${skillItems.map(sk => `<span class="cv-skill">${esc(sk)}</span>`).join('')}
        </div>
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
            ${skillItems.length ? `
              <div class="cv-side-section">
                <h3 class="cv-side-title">${esc(L.secSkills)}</h3>
                <div class="cv-skills">${skillItems.map(sk => `<span class="cv-skill">${esc(sk)}</span>`).join('')}</div>
              </div>` : ''}
            ${langItems.length ? `
              <div class="cv-side-section">
                <h3 class="cv-side-title">${esc(L.secLanguages)}</h3>
                <div class="cv-langs">
                  ${langItems.map(l => `<div class="cv-lang-row"><span class="cv-lang-name">${esc(l.name||'')}</span><span class="cv-lang-level">${esc(l.level||'')}</span></div>`).join('')}
                </div>
              </div>` : ''}
          </aside>
          <main class="cv-main">
            <div class="cv-body">
              ${summarySection}
              ${expSection}
              ${eduSection}
            </div>
          </main>
        </div>`;
    } else {
      // classic + minimal share structure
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
          ${summarySection}
          ${expSection}
          ${eduSection}
          ${skillsSection}
          ${langsSection}
        </div>`;
      root.innerHTML = s.template === 'minimal'
        ? `<div class="cv-minimal">${inner}</div>`
        : `<div class="cv-classic">${inner}</div>`;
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
    document.getElementById('removePhotoBtn').addEventListener('click', () => {
      state.personal.photo = '';
      renderPhoto();
      persist();
      renderCV();
    });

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

    // delegated list events
    document.getElementById('experienceList').addEventListener('input', onExpInput);
    document.getElementById('experienceList').addEventListener('click', onExpClick);
    document.getElementById('educationList').addEventListener('input', onEduInput);
    document.getElementById('educationList').addEventListener('click', onEduClick);
    document.getElementById('languagesList').addEventListener('input', onLangInput);
    document.getElementById('languagesList').addEventListener('click', onLangClick);

    // skills
    const skillInput = document.getElementById('skillInput');
    skillInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault();
        const val = skillInput.value.trim().replace(/,$/, '');
        if (!val) return;
        if (!state.skills.includes(val)) state.skills.push(val);
        skillInput.value = '';
        renderSkills();
        persist();
        renderCV();
      }
      if (e.key === 'Backspace' && !skillInput.value && state.skills.length) {
        state.skills.pop();
        renderSkills();
        persist();
        renderCV();
      }
    });
    document.getElementById('skillsChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-skill-del]');
      if (!btn) return;
      const idx = Number(btn.getAttribute('data-skill-del'));
      state.skills.splice(idx, 1);
      renderSkills();
      persist();
      renderCV();
    });
    document.querySelector('.skills-input-wrap').addEventListener('click', (e) => {
      if (e.target.closest('.chip-remove')) return;
      skillInput.focus();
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
    document.getElementById('cvLangSwitch').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cvlang]');
      if (!btn) return;
      state.settings.cvLang = btn.getAttribute('data-cvlang');
      // also switch font default sensibly
      if (state.settings.cvLang === 'en' && state.settings.font === 'Cairo') state.settings.font = 'Inter';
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
    document.getElementById('showPhotoToggle').addEventListener('change', (e) => {
      state.settings.showPhoto = e.target.checked;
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
    if (btn.getAttribute('data-action') !== 'lang-del') return;
    const id = btn.getAttribute('data-id');
    state.languages = state.languages.filter(x => x.id !== id);
    renderLanguages();
    persist();
    renderCV();
  }

  function handlePhoto(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      // downscale large images for localStorage
      const img = new Image();
      img.onload = () => {
        const max = 600;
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
        state.personal.photo = canvas.toDataURL('image/jpeg', 0.86);
        renderPhoto();
        persist();
        renderCV();
      };
      img.src = reader.result;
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
        const data = JSON.parse(reader.result);
        if (!data || typeof data !== 'object' || !data.personal) throw new Error('Invalid');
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

  function normalize(data) {
    const d = defaultData();
    const s = data.settings || {};
    return {
      personal: {
        name: data.personal?.name || '',
        title: data.personal?.title || '',
        email: data.personal?.email || '',
        phone: data.personal?.phone || '',
        location: data.personal?.location || '',
        website: data.personal?.website || '',
        summary: data.personal?.summary || '',
        photo: data.personal?.photo || ''
      },
      experience: Array.isArray(data.experience) ? data.experience.map(x => ({
        id: x.id || uid(), role: x.role || '', company: x.company || '', start: x.start || '', end: x.end || '', desc: x.desc || ''
      })) : d.experience,
      education: Array.isArray(data.education) ? data.education.map(x => ({
        id: x.id || uid(), degree: x.degree || '', school: x.school || '', year: x.year || '', notes: x.notes || ''
      })) : d.education,
      skills: Array.isArray(data.skills) ? data.skills.filter(x => typeof x === 'string' && x.trim()) : d.skills,
      languages: Array.isArray(data.languages) ? data.languages.map(x => ({
        id: x.id || uid(), name: x.name || '', level: x.level || ''
      })) : d.languages,
      settings: {
        template: ['classic','modern','minimal'].includes(s.template) ? s.template : 'classic',
        accent: typeof s.accent === 'string' ? s.accent : '#1f6f5c',
        cvLang: s.cvLang === 'en' ? 'en' : 'ar',
        font: s.font === 'Inter' ? 'Inter' : 'Cairo',
        showPhoto: s.showPhoto !== false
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
    document.querySelectorAll('#cvLangSwitch .seg').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-cvlang') === state.settings.cvLang);
    });
    document.querySelectorAll('#fontSwitch .seg').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-font') === state.settings.font);
    });
    document.getElementById('showPhotoToggle').checked = !!state.settings.showPhoto;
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

  function renderAll() {
    bindPersonalInputs();
    renderPhoto();
    renderExperience();
    renderEducation();
    renderSkills();
    renderLanguages();
    syncDesignControls();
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
