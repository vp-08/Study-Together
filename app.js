// 1. تحديد اللغة المخزنة أو الافتراضية (عربي)
let currentLang = localStorage.getItem('st-lang') || 'ar';

function applyLang(lang) {
    const html = document.getElementById('htmlRoot');
    const btn = document.getElementById('langBtn');

    if (!html) return; // تأكد أن العنصر موجود

    if (lang === 'en') {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
        if (btn) btn.innerHTML = '<i class="fa-solid fa-globe"></i> العربية';
    } else {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
        if (btn) btn.innerHTML = '<i class="fa-solid fa-globe"></i> English';
    }

    // تغيير النصوص التي تحتوي على data-ar و data-en
    document.querySelectorAll('[data-ar][data-en]').forEach(el => {
        el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ar');
    });

    // تغيير الـ placeholder
    document.querySelectorAll('[data-ar-placeholder]').forEach(el => {
        el.placeholder = lang === 'en' ? el.getAttribute('data-en-placeholder') : el.getAttribute('data-ar-placeholder');
    });

    localStorage.setItem('st-lang', lang);
    currentLang = lang;
}

function toggleLang() {
    applyLang(currentLang === 'ar' ? 'en' : 'ar');
}

// تنفيذ اللغة فور تحميل الملف
document.addEventListener('DOMContentLoaded', () => {
    applyLang(currentLang);
});