import { initPetals } from './petals.js';

export function initIntro() {
    const untieBtn = document.getElementById('untie-btn');
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');
    const ribbonSound = document.getElementById('ribbon-sound');
    const bgMusic = document.getElementById('bg-music');
    const ribbonText = document.querySelector('.ribbon-text');
    const ribbonBow = document.querySelector('.ribbon-bow');

    if (!untieBtn) return;

    untieBtn.addEventListener('click', () => {
        if (bgMusic) {
            bgMusic.volume = 0;
            bgMusic.play().catch(e => console.log("Audio unlock failed"));
        }

        if (ribbonSound) {
            ribbonSound.volume = 0.8;
            ribbonSound.currentTime = 0;
            ribbonSound.play().catch(e => console.log("Audio play blocked"));
        }

        if (ribbonText) ribbonText.classList.add('hidden');
        if (ribbonBow) {
            ribbonBow.style.transform = "scale(1.2) rotate(10deg)";
            ribbonBow.style.opacity = "0";
        }

        setTimeout(() => {
            introScreen.classList.add('open');

            setTimeout(() => {
                introScreen.classList.add('hidden');
                mainContent.classList.remove('hidden');

                if (bgMusic) {
                    let vol = 0;
                    let fadeAudio = setInterval(() => {
                        if (vol < 0.3) {
                            vol += 0.02;
                            bgMusic.volume = vol;
                        } else {
                            clearInterval(fadeAudio);
                        }
                    }, 200);
                }

                initPetals();
            }, 2000);
        }, 800);
    });
}
