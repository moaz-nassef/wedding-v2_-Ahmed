import { updateLanguageUI, toggleLanguage } from './assets/js/translations.js';
import { initIntro } from './assets/js/intro.js';
import { initInvitation } from './assets/js/invitation.js';
import { initAdmin } from './assets/js/admin.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial UI Setup
    updateLanguageUI();

    // 2. Language Toggle
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            toggleLanguage();
        });
    }

    // 3. Component Initialization
    initIntro();
    initInvitation();
    initAdmin();
});
