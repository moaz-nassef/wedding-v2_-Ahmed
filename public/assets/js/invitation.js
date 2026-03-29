import { db } from './config.js';
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";
import { currentLang } from './translations.js';

export function initInvitation() {
    initCountdown();
    initScrollReveal();
    initRSVP();
}

function initCountdown() {
    const targetDate = new Date('March 23, 2026 19:00:00').getTime();
    const interval = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(interval);
            ['days', 'hours', 'minutes', 'seconds'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.innerText = "00";
            });
            return;
        }

        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        const ids = { days: d, hours: h, minutes: m, seconds: s };
        for (const [id, val] of Object.entries(ids)) {
            const el = document.getElementById(id);
            if (el) el.innerText = val.toString().padStart(2, '0');
        }
    }, 1000);
}

function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    revealElements.forEach(el => observer.observe(el));
}

function initRSVP() {
    const rsvpForm = document.getElementById('rsvp-form');
    if (!rsvpForm) return;

    rsvpForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = rsvpForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = currentLang === 'ar' ? "جاري الإرسال..." : "Sending...";
        btn.disabled = true;

        const guestName = document.getElementById('guest-name').value;
        const guestMessage = document.getElementById('guest-message').value;
        const attendance = document.getElementById('attendance').value;

        try {
            await addDoc(collection(db, "rsvps"), {
                name: guestName,
                message: guestMessage,
                attendance: attendance,
                timestamp: serverTimestamp()
            });

            rsvpForm.style.display = 'none';
            document.getElementById('rsvp-success').classList.remove('hidden');
        } catch (error) {
            console.error("Firebase Add Error: ", error);
            alert(currentLang === 'ar' ? "حدث خطأ أثناء الإرسال. يرجى المحاولة لاحقاً." : "An error occurred while sending your response.");
            btn.innerText = originalText;
            btn.disabled = false;
        }
    });
}
