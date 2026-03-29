export const translations = {
    ar: {
        langSwitch: "English",
        introBtnText: "افتح الدعوة",
        subtitle: "يتشرفان بدعوتكم لحضور حفل زفافهما ومشاركتهما فرحة العمر.",
        sectionEvents: "تفاصيل الحفل",
        date: "الإثنين، 23 مارس 2026",
        time: "السابعة مساءً",
        venue: "EL MASA OPEN AIR",
        mapBtn: "خريطة الموقع",
        sectionCountdown: "العد التنازلي",
        days: "أيام",
        hours: "ساعات",
        minutes: "دقائق",
        seconds: "ثواني",
        sectionRsvp: "تأكيد الحضور",
        rsvpNote: "حضوركم شرف لنا. نرجو منكم تأكيد الحضور.",
        guestNamePlaceholder: "الاسم الكريم",
        messagePlaceholder: "كلمة للعروسين",
        attendanceDefault: "هل ستحضر؟",
        accept: "بكل سرور سأحضر",
        decline: "أعتذر عن الحضور",
        sendBtn: "إرسال",
        successMsg: "شكراً لك! ننتظرك بكل حب.",
        outroText: "نتطلع بشوق لمشاركتكم هذا اليوم الخاص."
    },
    en: {
        langSwitch: "العربية",
        introBtnText: "Open Invitation",
        subtitle: "Together with their families, invite you to celebrate their marriage.",
        sectionEvents: "The Celebration",
        date: "Monday, 23 March 2026",
        time: "7:00 PM onwards",
        venue: "EL MASA OPEN AIR",
        mapBtn: "Google Maps Direction",
        sectionCountdown: "The Big Day",
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
        sectionRsvp: "RSVP",
        rsvpNote: "We would be honored by your presence. Please let us know if you can make it.",
        guestNamePlaceholder: "Full Name",
        messagePlaceholder: "Leave a message for the couple",
        attendanceDefault: "Will you attend?",
        accept: "Joyfully Accept",
        decline: "Regretfully Decline",
        sendBtn: "Send RSVP",
        successMsg: "Thank you! We can't wait to see you!",
        outroText: "We look forward to celebrating this special day with you."
    }
};

export let currentLang = 'ar';

export function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    updateLanguageUI();
}

export function updateLanguageUI() {
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.innerText = translations[currentLang].langSwitch;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            if (key === 'venue') {
                el.innerHTML = `<span class="venue-icon">🕊️</span> ${translations[currentLang][key]}`;
            } else {
                el.innerText = translations[currentLang][key];
            }
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) {
            el.placeholder = translations[currentLang][key];
        }
    });
}
