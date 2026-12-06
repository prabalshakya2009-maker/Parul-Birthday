/**
 * ===================================================================
 * HAPPY BIRTHDAY CELEBRATION MASTER ENGINE
 * Next-Generation Interactive Celebration Web Application
 * Features:
 * 1. Procedural Web Audio Synth & SFX integration
 * 2. Real-Life Microphone Candle Blowing (Breath Detection)
 * 3. Dual Particle Engine: Confetti, Themed Emojis, Name Letter Flakes & Aerial Fireworks
 * 4. Realistic Floating Balloon Physics with Heart/Star/Classic Shapes & Tap-to-Pop
 * 5. Animated Golden Cake Knife & Detachable Cream Slice Cutting
 * 6. Heartfelt Parchment Card & Lucky Birthday Fortune Gift
 * 7. 3D Tilt Card Micro-Interactions & Fairy Dust Cursor Sparkle Trails
 * 8. Dynamic URL Sharing & High-Contrast Multi-Theme Engine
 * ===================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const entranceOverlay = document.getElementById('entranceOverlay');
    const entranceGiftIcon = document.getElementById('entranceGiftIcon');
    const entranceTag = document.getElementById('entranceTag');
    const btnOpenSurprise = document.getElementById('btnOpenSurprise');
    const starfieldCanvas = document.getElementById('starfieldCanvas');
    const celebrationCanvas = document.getElementById('celebrationCanvas');
    const balloonCanvas = document.getElementById('balloonCanvas');
    const btnMusicToggle = document.getElementById('btnMusicToggle');
    const equalizerBars = document.getElementById('equalizerBars');
    const musicIcon = document.getElementById('musicIcon');
    const musicStyleSelect = document.getElementById('musicStyleSelect');
    const volumeSlider = document.getElementById('volumeSlider');
    const btnMute = document.getElementById('btnMute');
    const btnThemeToggle = document.getElementById('btnThemeToggle');
    const cakeSection = document.getElementById('cakeSection');
    const cakeStage = document.querySelector('.cake-stage');
    const btnBlowCandles = document.getElementById('btnBlowCandles');
    const btnMicBlow = document.getElementById('btnMicBlow');
    const micMeterWrapper = document.getElementById('micMeterWrapper');
    const micMeterFill = document.getElementById('micMeterFill');
    const micMeterStatus = document.getElementById('micMeterStatus');
    const btnCutCake = document.getElementById('btnCutCake');
    const cakeFeedback = document.getElementById('cakeFeedback');
    const candles = document.querySelectorAll('.candle');
    const poppedCountEl = document.getElementById('poppedCount');
    const partyScoreEl = document.getElementById('partyScore');
    const toastMsg = document.getElementById('toastMsg');
    const trackerCountEl = document.getElementById('trackerCount');
    const trackerDots = document.querySelectorAll('.tracker-dot');
    const scratchTicketBox = document.getElementById('scratchTicketBox');

    // Wax-Sealed Letter & Keepsake Elements
    const parchmentLetter = document.getElementById('parchmentLetter');
    const letterSealOverlay = document.getElementById('letterSealOverlay');
    const btnBreakSeal = document.getElementById('btnBreakSeal');
    const btnSaveKeepsake = document.getElementById('btnSaveKeepsake');
    const footerName = document.getElementById('footerName');

    // Scratch-Off Ticket Elements
    const scratchCardContainer = document.getElementById('scratchCardContainer');
    const scratchCanvas = document.getElementById('scratchCanvas');
    const scratchRewardText = document.getElementById('scratchRewardText');
    const scratchStatusText = document.getElementById('scratchStatusText');
    const btnResetScratch = document.getElementById('btnResetScratch');

    // Flip Cards & Story Deck Gallery Elements
    const flipCards = document.querySelectorAll('.flip-card');
    const flipMsg1 = document.getElementById('flipMsg1');
    const flipMsg2 = document.getElementById('flipMsg2');
    const flipMsg3 = document.getElementById('flipMsg3');
    const storyDeckStage = document.getElementById('storyDeckStage');
    const storyCards = document.querySelectorAll('.story-card');
    const storySegs = document.querySelectorAll('.story-seg');
    const deckDots = document.querySelectorAll('.deck-dot');
    const btnDeckPrev = document.getElementById('btnDeckPrev');
    const btnDeckNext = document.getElementById('btnDeckNext');
    const btnDeckHeart = document.getElementById('btnDeckHeart');
    const locketUnlockedCountEl = document.getElementById('locketUnlockedCount');
    const tributeUnlockHint = document.getElementById('tributeUnlockHint');
    const tributeActions = document.getElementById('tributeActions');
    const btnPlayTribute = document.getElementById('btnPlayTribute');
    const btnSaveCollage = document.getElementById('btnSaveCollage');
    const photoLightbox = document.getElementById('photoLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxStoryBars = document.getElementById('lightboxStoryBars');
    const lbBars = document.querySelectorAll('.lb-bar');
    const lightboxTributeBar = document.getElementById('lightboxTributeBar');
    const lightboxStepCount = document.getElementById('lightboxStepCount');
    const btnCloseLightbox = document.getElementById('btnCloseLightbox');
    const btnLightboxPrev = document.getElementById('btnLightboxPrev');
    const btnLightboxNext = document.getElementById('btnLightboxNext');
    const btnLightboxHeart = document.getElementById('btnLightboxHeart');

    // Personalization Elements
    const recipientNameEl = document.getElementById('recipientName');
    const ageBadgeEl = document.getElementById('ageBadge');
    const letterToEl = document.getElementById('letterTo');
    const letterBodyEl = document.getElementById('letterBody');
    const letterSignatureEl = document.getElementById('letterSignature');

    // Controls & Elements
    const btnSparklerToggle = document.getElementById('btnSparklerToggle');
    const btnBlastConfetti = document.getElementById('btnBlastConfetti');
    const balloonComboBadge = document.getElementById('balloonComboBadge');
    const bestStreakEl = document.getElementById('bestStreak');

    // Default Content
    const DEFAULT_NAME = 'Parul';
    const DEFAULT_SENDER = 'With Love, Prabal';
    const DEFAULT_MSG = `I wanted to write you something real today, because a quick text just wouldn't be enough. It’s actually crazy to look back at 9th grade when we first met at coaching. I don't think either of us knew back then that we’d end up in such a good bond. Now we're halfway through 11th grade, and honestly, I can't imagine surviving the stress of school, exams, and everything else without you.\n\nYou stopped being just a "best friend" to me a long time ago. You're my sister. Thank you for always understanding me even when I don't know how to explain things, for putting up with me, and for all those random, endless conversations that only make sense to us. You have this way of making everything feel a little lighter and easier to deal with.\n\nI really want you to have the best day today. You care so deeply about the people in your life, so today it's your turn to just be happy, celebrated, and completely stress-free. Whatever happens this year, no matter how tough things get, just know I've always got your back.\n\nHave the happiest birthday. You deserve the absolute best.`;
    const DEFAULT_GIFT = '🎵 Your personal ad-free music gift — stream on LiMusic or download the Android app below! 💖';
    const DEFAULT_CARDS = [
        'Your smile effortlessly brightens every single room you walk into — never stop shining!',
        'Your kindness, warmth, and laughter make every ordinary moment feel like a cherished memory.',
        'May this new chapter bring bold adventures, dreams come true, and happiness beyond measure!'
    ];

    // State Variables
    let poppedBalloons = 0;
    let partyScore = 0;
    let areCandlesBlown = false;
    let activeLightboxIdx = 0;
    const themes = ['galaxy', 'rosegold', 'carnival'];
    let currentThemeIdx = 0;
    let toastTimer = null;
    let isMicListening = false;
    const unlockedSurprises = new Set();
    let grandFinaleTriggered = false;

    function unlockSurprise(step) {
        if (unlockedSurprises.has(step)) return;
        unlockedSurprises.add(step);
        if (trackerCountEl) trackerCountEl.textContent = `${unlockedSurprises.size} / 5`;
        trackerDots.forEach(dot => {
            if (dot.getAttribute('data-step') === step) {
                dot.classList.add('unlocked');
            }
        });
        if (unlockedSurprises.size === 5 && !grandFinaleTriggered) {
            grandFinaleTriggered = true;
            setTimeout(() => {
                if (window.birthdayAudio) window.birthdayAudio.playCelebrationFanfare();
                triggerMassiveConfetti();
                triggerFireworksDisplay(6);
                showToast(`👑 ALL 5 SURPRISES UNLOCKED, ${DEFAULT_NAME.toUpperCase()}! HAPPY BIRTHDAY! 🎉`);
            }, 650);
        }
    }

    // Smooth Scroll-Reveal Observer with mobile/scroll safety
    const revealSections = document.querySelectorAll('.reveal-section');
    if ('IntersectionObserver' in window) {
        const revealObs = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.01 });
        revealSections.forEach(sec => revealObs.observe(sec));
        setTimeout(() => {
            revealSections.forEach(sec => sec.classList.add('is-visible'));
        }, 1200);
    } else {
        revealSections.forEach(sec => sec.classList.add('is-visible'));
    }
    let micStream = null;
    let micAudioCtx = null;
    let micAnalyser = null;
    let micAnimId = null;

    // Advanced Celebratory Features State
    let isSparklerActive = false;
    let isMouseDown = false;
    let lastSparklerSoundTime = 0;
    let comboCount = 0;
    let lastPopTime = 0;
    let comboBadgeTimer = null;
    let bestStreak = parseInt(localStorage.getItem('birthday_best_streak') || '0', 10);

    // --- 1. PERSONALIZATION & URL PARSING ---
    function syncRecipientViews(name, age, from, msg, gift, c1, c2, c3) {
        recipientNameEl.textContent = name;
        if (entranceTag) entranceTag.textContent = `Special Delivery For ${name}`;
        if (footerName) footerName.textContent = name;
        letterToEl.textContent = 'My Dear Sister';
        letterBodyEl.textContent = msg;
        letterSignatureEl.textContent = from;
        if (scratchRewardText) scratchRewardText.textContent = gift;
        if (flipMsg1) flipMsg1.textContent = c1;
        if (flipMsg2) flipMsg2.textContent = c2;
        if (flipMsg3) flipMsg3.textContent = c3;

        document.title = `🎉 Happy Birthday, ${name}! 🎂✨`;

        if (age) {
            ageBadgeEl.textContent = `✨ ${age} Years Fabulous ✨`;
            ageBadgeEl.style.display = 'inline-block';
        } else {
            ageBadgeEl.style.display = 'none';
        }
    }

    function initPersonalization() {
        const params = new URLSearchParams(window.location.search);
        const name = DEFAULT_NAME;
        const age = params.get('age') || '';
        const from = params.get('from') || DEFAULT_SENDER;
        const theme = params.get('theme') || 'galaxy';
        const msg = params.get('msg') || DEFAULT_MSG;
        const gift = params.get('gift') || DEFAULT_GIFT;
        const c1 = params.get('c1') || DEFAULT_CARDS[0];
        const c2 = params.get('c2') || DEFAULT_CARDS[1];
        const c3 = params.get('c3') || DEFAULT_CARDS[2];

        syncRecipientViews(name, age, from, msg, gift, c1, c2, c3);

        if (themes.includes(theme)) {
            currentThemeIdx = themes.indexOf(theme);
            applyTheme(theme);
        }

        if (bestStreakEl) bestStreakEl.textContent = bestStreak;
    }

    function applyTheme(themeName) {
        if (themeName === 'galaxy') {
            document.documentElement.removeAttribute('data-theme');
        } else {
            document.documentElement.setAttribute('data-theme', themeName);
        }
    }

    function showToast(msg) {
        if (toastTimer) {
            clearTimeout(toastTimer);
            toastTimer = null;
        }
        toastMsg.textContent = msg;
        toastMsg.classList.add('show');
        toastTimer = setTimeout(() => {
            toastMsg.classList.remove('show');
            toastTimer = null;
        }, 2800);
    }

    // Theme Toggle Button (if present)
    if (btnThemeToggle) {
        btnThemeToggle.addEventListener('click', () => {
            currentThemeIdx = (currentThemeIdx + 1) % themes.length;
            const nextTheme = themes[currentThemeIdx];
            applyTheme(nextTheme);
            showToast(`Theme: ${nextTheme.toUpperCase()} ✨`);
        });
    }

    // --- 2. ENTRANCE & AUDIO START ---
    async function openBirthdaySurprise() {
        if (entranceOverlay.classList.contains('hidden')) return;
        entranceOverlay.classList.add('hidden');

        // Start Happy Birthday Music
        if (window.birthdayAudio) {
            await window.birthdayAudio.initContext();
            window.birthdayAudio.playBirthdaySong();
            window.birthdayAudio.playPartyPopperSound();
        }

        triggerMassiveConfetti();
        triggerFireworksDisplay(3);
        cakeFeedback.textContent = "🎉 Make a wish and blow out the candles! 🎂";
    }

    btnOpenSurprise.addEventListener('click', openBirthdaySurprise);
    if (entranceGiftIcon) {
        entranceGiftIcon.addEventListener('click', openBirthdaySurprise);
        entranceGiftIcon.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openBirthdaySurprise();
            }
        });
    }

    // Audio Controls UI Binding
    if (window.birthdayAudio) {
        window.birthdayAudio.onPlayStateChange = (isPlaying) => {
            if (equalizerBars) equalizerBars.classList.toggle('playing', isPlaying);
            if (musicIcon) musicIcon.textContent = isPlaying ? '⏸️' : '▶️';
        };

        if (btnMusicToggle) {
            btnMusicToggle.addEventListener('click', () => {
                window.birthdayAudio.togglePlay();
            });
        }

        if (musicStyleSelect) {
            musicStyleSelect.addEventListener('change', (e) => {
                window.birthdayAudio.setStyle(e.target.value);
                showToast(`Music style: ${e.target.selectedOptions[0].text}`);
            });
        }

        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => {
                const vol = parseFloat(e.target.value);
                window.birthdayAudio.setVolume(vol);
            });
        }

        if (btnMute) {
            btnMute.addEventListener('click', () => {
                const muted = window.birthdayAudio.toggleMute();
                btnMute.textContent = muted ? '🔇' : '🔊';
                showToast(muted ? 'Audio muted' : 'Audio unmuted');
            });
        }
    }

    // --- 3. CAKE & CANDLE INTERACTIONS ---
    function extinguishAllCandles() {
        if (!areCandlesBlown) {
            areCandlesBlown = true;
            // Theatrical room dimming for authentic candlelight atmosphere
            document.body.classList.add('room-dimmed');
            candles.forEach(candle => candle.classList.add('blown'));

            if (window.birthdayAudio) window.birthdayAudio.playCandleBlowSound();
            cakeFeedback.textContent = "🌬️ Making a wish in the candlelight...";

            // Suspense pause in dimmed candlelight...
            setTimeout(() => {
                document.body.classList.remove('room-dimmed');
                if (window.birthdayAudio) window.birthdayAudio.playCelebrationFanfare();
                triggerMassiveConfetti();
                triggerFireworksDisplay(5);
                cakeFeedback.textContent = "✨ WHOOSH! Your wish has been granted! Happy Birthday! 🌟💖";
                btnBlowCandles.innerHTML = "<span>🔥</span> Relight Candles";
                btnBlowCandles.classList.remove('blow-btn');
                unlockSurprise('candles');
                showToast("🌟 All candles out! Happy Birthday! ✨");
            }, 850);

            if (isMicListening) stopMicListening();
        } else {
            // Relight
            areCandlesBlown = false;
            document.body.classList.remove('room-dimmed');
            candles.forEach(candle => candle.classList.remove('blown'));
            if (window.birthdayAudio) window.birthdayAudio.playCelebrationFanfare();
            cakeFeedback.textContent = "🔥 The candles are glowing brightly! Make another wish! ✨";
            btnBlowCandles.innerHTML = "<span>🕯️</span> Make a Wish & Blow Candles";
            btnBlowCandles.classList.add('blow-btn');
            showToast("🔥 Candles relit with warm wishes!");
        }
    }

    btnBlowCandles.addEventListener('click', extinguishAllCandles);

    // Click & Keyboard on individual candle
    candles.forEach(candle => {
        function handleCandleToggle() {
            if (!candle.classList.contains('blown')) {
                candle.classList.add('blown');
                if (window.birthdayAudio) window.birthdayAudio.playCandleBlowSound();

                const remaining = document.querySelectorAll('.candle:not(.blown)').length;
                if (remaining === 0) {
                    areCandlesBlown = true;
                    btnBlowCandles.innerHTML = "<span>✨</span> Relight Candles";
                    btnBlowCandles.classList.remove('blow-btn');
                    setTimeout(() => {
                        if (window.birthdayAudio) window.birthdayAudio.playCelebrationFanfare();
                        triggerMassiveConfetti();
                        triggerFireworksDisplay(3);
                        unlockSurprise('candles');
                        cakeFeedback.textContent = "🌟 All candles are out! May your year ahead be pure magic! 🌟";
                    }, 300);
                } else {
                    cakeFeedback.textContent = `🌬️ ${remaining} candle${remaining > 1 ? 's' : ''} left! Keep blowing!`;
                }
            } else {
                candle.classList.remove('blown');
                areCandlesBlown = false;
                btnBlowCandles.innerHTML = "<span>🕯️</span> Make a Wish & Blow Candles";
                btnBlowCandles.classList.add('blow-btn');
            }
        }

        candle.addEventListener('click', handleCandleToggle);
        candle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCandleToggle();
            }
        });
    });

    // --- REAL-LIFE MICROPHONE BLOW DETECTION ---
    if (btnMicBlow) {
        btnMicBlow.addEventListener('click', () => {
            if (isMicListening) {
                stopMicListening();
            } else {
                startMicListening();
            }
        });
    }

    async function startMicListening() {
        try {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                showToast("🎤 Microphone access not supported in this browser.");
                return;
            }
            micStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            micAudioCtx = new AudioCtx();
            const source = micAudioCtx.createMediaStreamSource(micStream);
            micAnalyser = micAudioCtx.createAnalyser();
            micAnalyser.fftSize = 256;
            source.connect(micAnalyser);

            isMicListening = true;
            if (window.birthdayAudio) window.birthdayAudio.duckMusic(true);
            btnMicBlow.classList.add('listening');
            btnMicBlow.innerHTML = "<span>🛑</span> Stop Listening";
            if (micMeterWrapper) micMeterWrapper.hidden = false;
            if (micMeterFill) micMeterFill.style.width = '0%';
            if (micMeterStatus) micMeterStatus.textContent = 'Blow steadily toward your mic!';
            cakeFeedback.textContent = "🎤 Listening... Blow into your microphone to extinguish candles!";
            showToast("🎤 Microphone active: Blow gently on your mic!");

            const dataArray = new Uint8Array(micAnalyser.frequencyBinCount);
            let sustainedFrames = 0;

            function checkBreath() {
                if (!isMicListening) return;
                micAnalyser.getByteFrequencyData(dataArray);

                // Focus on low-mid frequency wind/breath bins (bins 1..40)
                let sum = 0;
                const binCount = Math.min(40, dataArray.length);
                for (let i = 1; i < binCount; i++) {
                    sum += dataArray[i];
                }
                const average = sum / Math.max(1, binCount - 1);
                const levelPct = Math.min(100, Math.round((average / 85) * 100));

                if (micMeterFill) micMeterFill.style.width = `${levelPct}%`;
                if (micMeterStatus) {
                    micMeterStatus.textContent = levelPct > 65 ? 'Almost there — keep blowing! 🌬️' : 'Blow steadily toward your mic!';
                }

                if (average > 58) {
                    sustainedFrames++;
                } else {
                    sustainedFrames = Math.max(0, sustainedFrames - 1);
                }

                if ((sustainedFrames >= 4 || average > 88) && !areCandlesBlown) {
                    if (micMeterFill) micMeterFill.style.width = '100%';
                    extinguishAllCandles();
                    stopMicListening();
                    return;
                }

                micAnimId = requestAnimationFrame(checkBreath);
            }

            checkBreath();
        } catch (err) {
            console.warn("Microphone access declined or failed:", err);
            showToast("🎤 Microphone permission was denied or unavailable.");
            stopMicListening();
        }
    }

    function stopMicListening() {
        isMicListening = false;
        if (window.birthdayAudio) window.birthdayAudio.duckMusic(false);
        if (btnMicBlow) {
            btnMicBlow.classList.remove('listening');
            btnMicBlow.innerHTML = "<span>🎤</span> Blow With Mic";
        }
        if (micMeterWrapper) micMeterWrapper.hidden = true;
        if (micMeterFill) micMeterFill.style.width = '0%';
        if (micAnimId) {
            cancelAnimationFrame(micAnimId);
            micAnimId = null;
        }
        if (micStream) {
            micStream.getTracks().forEach(track => track.stop());
            micStream = null;
        }
        if (micAudioCtx) {
            micAudioCtx.close().catch(() => {});
            micAudioCtx = null;
        }
        micAnalyser = null;
    }

    // Cut cake slice with animated knife slice & detachable cream piece
    btnCutCake.addEventListener('click', () => {
        if (cakeStage) cakeStage.classList.add('is-cutting');
        if (window.birthdayAudio) window.birthdayAudio.playSliceSound();

        setTimeout(() => {
            if (cakeStage) cakeStage.classList.remove('is-cutting');
            if (cakeSection) cakeSection.classList.add('is-cut');

            if (window.birthdayAudio) window.birthdayAudio.playPartyPopperSound();
            triggerConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.45, 70);
            triggerFireworksDisplay(2);

            cakeFeedback.textContent = "🍰 A delicious strawberry cream slice is served with love!";
            btnCutCake.innerHTML = "<span>🍰</span> Slice Again!";
            showToast("🍰 Fresh cake slice served! Enjoy!");
        }, 500);
    });

    // Sparkler Wand & Confetti Cannon Buttons in Navbar
    if (btnSparklerToggle) {
        btnSparklerToggle.addEventListener('click', () => {
            isSparklerActive = !isSparklerActive;
            btnSparklerToggle.classList.toggle('active', isSparklerActive);
            document.body.classList.toggle('sparkler-active', isSparklerActive);
            if (window.birthdayAudio) window.birthdayAudio.playBubbleSound();
            showToast(isSparklerActive ? "✨ Sparkler Wand ON: Drag cursor or finger anywhere to paint sparks!" : "Sparkler Wand OFF");
        });
    }

    if (btnBlastConfetti) {
        btnBlastConfetti.addEventListener('click', () => {
            if (window.birthdayAudio) window.birthdayAudio.playPartyPopperSound();
            triggerMassiveConfetti();
            triggerFireworksDisplay(3);
            showToast("🎉 KABOOM! Confetti Cannon Fired! 🥳");
        });
    }

    // --- 5. WAX-SEALED LETTER, SCRATCH TICKET, FLIP CARDS, LANTERNS & KEEPSAKE ---
    function breakLetterSeal() {
        if (!parchmentLetter || !parchmentLetter.classList.contains('is-sealed')) return;
        parchmentLetter.classList.remove('is-sealed');
        if (window.birthdayAudio) window.birthdayAudio.playSealBreakSound();
        const rect = parchmentLetter.getBoundingClientRect();
        triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 55);
        unlockSurprise('letter');
        showToast('💌 Seal broken! Enjoy your heartfelt birthday letter! ✨');
    }

    if (btnBreakSeal) btnBreakSeal.addEventListener('click', breakLetterSeal);
    if (letterSealOverlay) {
        letterSealOverlay.addEventListener('click', (e) => {
            if (e.target !== btnBreakSeal) breakLetterSeal();
        });
    }

    // Downloadable Keepsake Card PNG
    function downloadKeepsakeCard() {
        const name = recipientNameEl.textContent.trim() || DEFAULT_NAME;
        const msg = letterBodyEl.textContent.trim() || DEFAULT_MSG;
        const sender = letterSignatureEl.textContent.trim() || DEFAULT_SENDER;
        const age = ageBadgeEl.style.display !== 'none' ? ageBadgeEl.textContent.trim() : '';
        const theme = themes[currentThemeIdx] || 'galaxy';

        const cardCanvas = document.createElement('canvas');
        cardCanvas.width = 1080;
        cardCanvas.height = 1350;
        const ctx = cardCanvas.getContext('2d');

        // Background gradient by active theme
        const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1350);
        if (theme === 'rosegold') {
            bgGrad.addColorStop(0, '#fff1f2');
            bgGrad.addColorStop(0.5, '#fecdd3');
            bgGrad.addColorStop(1, '#fda4af');
        } else if (theme === 'carnival') {
            bgGrad.addColorStop(0, '#0369a1');
            bgGrad.addColorStop(0.55, '#0f172a');
            bgGrad.addColorStop(1, '#020617');
        } else {
            bgGrad.addColorStop(0, '#1e1b4b');
            bgGrad.addColorStop(0.55, '#0f172a');
            bgGrad.addColorStop(1, '#030712');
        }
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 1080, 1350);

        const isLight = theme === 'rosegold';
        const mainText = isLight ? '#4c0519' : '#f8fafc';
        const mutedText = isLight ? '#881337' : '#cbd5e1';
        const accentGold = isLight ? '#b45309' : '#fbbf24';
        const accentPink = isLight ? '#e11d48' : '#ec4899';

        // Double decorative frame & scattered stars
        ctx.strokeStyle = accentGold;
        ctx.lineWidth = 4;
        ctx.strokeRect(44, 44, 992, 1262);
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.55;
        ctx.strokeRect(58, 58, 964, 1234);
        ctx.globalAlpha = 1;

        for (let i = 0; i < 45; i++) {
            ctx.fillStyle = i % 2 === 0 ? accentGold : accentPink;
            ctx.globalAlpha = 0.25 + (i % 4) * 0.15;
            const sx = 80 + ((i * 197) % 920);
            const sy = 80 + ((i * 313) % 1190);
            ctx.beginPath();
            ctx.arc(sx, sy, (i % 3) + 2, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;

        ctx.textAlign = 'center';
        ctx.font = '80px sans-serif';
        ctx.fillText('🎂', 540, 190);

        ctx.fillStyle = accentGold;
        ctx.font = 'bold 30px Outfit, sans-serif';
        ctx.fillText('✨ BIRTHDAY KEEPSAKE ✨', 540, 260);

        ctx.fillStyle = mainText;
        ctx.font = '900 72px Outfit, sans-serif';
        ctx.fillText(`Happy Birthday,`, 540, 365);

        ctx.fillStyle = accentPink;
        ctx.font = '900 84px Outfit, sans-serif';
        ctx.fillText(`${name}!`, 540, 460);

        if (age) {
            ctx.fillStyle = accentGold;
            ctx.font = 'bold 30px Outfit, sans-serif';
            ctx.fillText(age, 540, 520);
        }

        // Glass card panel for message
        const panelTop = age ? 550 : 500;
        const panelHeight = age ? 565 : 615;
        ctx.fillStyle = isLight ? 'rgba(255,255,255,0.68)' : 'rgba(255,255,255,0.07)';
        ctx.fillRect(96, panelTop, 888, panelHeight);
        ctx.strokeStyle = isLight ? 'rgba(225,29,72,0.28)' : 'rgba(251,191,36,0.35)';
        ctx.lineWidth = 2;
        ctx.strokeRect(96, panelTop, 888, panelHeight);

        // Word-wrap message across paragraphs and fit font size cleanly inside panel
        const paragraphs = msg.split(/\n+/).map(p => p.trim()).filter(Boolean);
        const maxTextWidth = 808;
        const maxTextHeight = panelHeight - 64;
        let fontSize = 32;

        const layoutParagraphs = (size) => {
            ctx.font = `italic ${size}px Outfit, sans-serif`;
            const lineH = Math.round(size * 1.38);
            const paraGap = Math.round(size * 0.55);
            const blocks = [];
            let totalH = 0;

            paragraphs.forEach((para, pIdx) => {
                const words = para.split(/\s+/);
                const lines = [];
                let line = '';
                for (const w of words) {
                    const test = line ? `${line} ${w}` : w;
                    if (ctx.measureText(test).width > maxTextWidth && line) {
                        lines.push(line);
                        line = w;
                    } else {
                        line = test;
                    }
                }
                if (line) lines.push(line);
                blocks.push(lines);
                totalH += lines.length * lineH + (pIdx < paragraphs.length - 1 ? paraGap : 0);
            });

            return { blocks, lineH, paraGap, totalH };
        };

        let layout = layoutParagraphs(fontSize);
        while (layout.totalH > maxTextHeight && fontSize > 18) {
            fontSize -= 1;
            layout = layoutParagraphs(fontSize);
        }

        ctx.fillStyle = mainText;
        ctx.font = `italic ${fontSize}px Outfit, sans-serif`;
        ctx.textAlign = 'center';
        let cursorY = panelTop + Math.max(46, (panelHeight - layout.totalH) / 2 + fontSize * 0.85);
        const panelBottom = panelTop + panelHeight - 24;

        for (let pIdx = 0; pIdx < layout.blocks.length; pIdx++) {
            for (const l of layout.blocks[pIdx]) {
                if (cursorY <= panelBottom) {
                    ctx.fillText(l, 540, cursorY);
                }
                cursorY += layout.lineH;
            }
            cursorY += layout.paraGap;
        }

        ctx.fillStyle = mutedText;
        ctx.font = 'bold 26px Outfit, sans-serif';
        ctx.fillText('Warmest Wishes,', 540, 1155);

        ctx.fillStyle = accentGold;
        ctx.font = 'bold 54px Caveat, cursive, sans-serif';
        ctx.fillText(sender, 540, 1205);

        const dateLabel = new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
        ctx.fillStyle = mutedText;
        ctx.font = '600 20px Outfit, sans-serif';
        ctx.fillText(`Celebrated on ${dateLabel}`, 540, 1255);

        const safeName = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'birthday';
        saveCanvasPng(cardCanvas, `happy-birthday-${safeName}.png`, `📸 Saved keepsake card for ${name}! 💖`);
    }

    function saveCanvasPng(canvasEl, filename, successMsg) {
        const triggerDownload = (href, revokeAfter = false) => {
            const link = document.createElement('a');
            link.download = filename;
            link.href = href;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            if (revokeAfter) {
                setTimeout(() => URL.revokeObjectURL(href), 10000);
            }
            if (window.birthdayAudio) window.birthdayAudio.playBubbleSound();
            showToast(successMsg);
        };

        try {
            if (canvasEl.toBlob) {
                canvasEl.toBlob((blob) => {
                    if (blob) {
                        triggerDownload(URL.createObjectURL(blob), true);
                    } else {
                        triggerDownload(canvasEl.toDataURL('image/png'));
                    }
                }, 'image/png');
            } else {
                triggerDownload(canvasEl.toDataURL('image/png'));
            }
        } catch (err) {
            console.warn('PNG export blocked on local file:// origin:', err);
            showToast('📸 Open via your shared https:// link to download the collage!');
        }
    }

    if (btnSaveKeepsake) {
        btnSaveKeepsake.addEventListener('click', downloadKeepsakeCard);
    }

    // Golden Scratch-Off VIP Ticket
    let scratchCtx = scratchCanvas ? scratchCanvas.getContext('2d') : null;
    let isScratching = false;
    let isScratchRevealed = false;
    let lastScratchPos = null;
    let scratchStrokeCount = 0;
    let lastScratchSoundAt = 0;
    let lastScratchWidth = 0;

    function initScratchCanvas() {
        if (!scratchCanvas || !scratchCardContainer || !scratchCtx) return;
        const rect = scratchCardContainer.getBoundingClientRect();
        const w = Math.max(220, Math.floor(rect.width));
        const h = Math.max(118, Math.floor(rect.height));
        lastScratchWidth = w;
        const scale = Math.min(window.devicePixelRatio || 1, 2);

        scratchCanvas.width = w * scale;
        scratchCanvas.height = h * scale;
        scratchCtx.setTransform(scale, 0, 0, scale, 0, 0);
        scratchCtx.globalCompositeOperation = 'source-over';

        // Metallic brushed gold foil gradient
        const grad = scratchCtx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#d97706');
        grad.addColorStop(0.28, '#fde68a');
        grad.addColorStop(0.55, '#f59e0b');
        grad.addColorStop(0.8, '#fef3c7');
        grad.addColorStop(1, '#b45309');
        scratchCtx.fillStyle = grad;
        scratchCtx.fillRect(0, 0, w, h);

        // Diagonal subtle foil shimmer stripes
        scratchCtx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
        scratchCtx.lineWidth = 8;
        for (let x = -h; x < w + h; x += 28) {
            scratchCtx.beginPath();
            scratchCtx.moveTo(x, 0);
            scratchCtx.lineTo(x + h, h);
            scratchCtx.stroke();
        }

        // Prompt label on foil
        scratchCtx.fillStyle = '#78350f';
        scratchCtx.font = '800 16px Outfit, sans-serif';
        scratchCtx.textAlign = 'center';
        scratchCtx.textBaseline = 'middle';
        scratchCtx.fillText('✨ SCRATCH TO REVEAL ✨', w / 2, h / 2 - 8);
        scratchCtx.font = '600 12px Outfit, sans-serif';
        scratchCtx.fillText('Your Secret Birthday Surprise', w / 2, h / 2 + 16);

        isScratchRevealed = false;
        scratchStrokeCount = 0;
        scratchCanvas.classList.remove('revealed');
        if (scratchStatusText) scratchStatusText.textContent = 'Rub the gold foil to reveal! ✨';
    }

    function getScratchCoords(e) {
        const rect = scratchCanvas.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }

    function checkScratchPercent() {
        if (!scratchCtx || isScratchRevealed) return;
        const w = scratchCanvas.width;
        const h = scratchCanvas.height;
        const pixels = scratchCtx.getImageData(0, 0, w, h).data;
        let cleared = 0;
        const step = 16; // sample every 16th pixel for speed
        const totalSamples = Math.floor(pixels.length / (4 * step));
        for (let i = 3; i < pixels.length; i += 4 * step) {
            if (pixels[i] < 60) cleared++;
        }
        if (totalSamples > 0 && cleared / totalSamples >= 0.48) {
            isScratchRevealed = true;
            scratchCanvas.classList.add('revealed');
            if (scratchTicketBox) scratchTicketBox.classList.add('is-unlocked');
            if (scratchStatusText) scratchStatusText.textContent = '🎉 Secret Surprise Unlocked!';
            if (window.birthdayAudio) window.birthdayAudio.playCelebrationFanfare();
            const rect = scratchCardContainer.getBoundingClientRect();
            triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 65);
            triggerFireworksDisplay(2);
            unlockSurprise('scratch');
            showToast('🎟️ Secret Birthday VIP Surprise Unlocked! ✨');
        }
    }

    function drawScratchStroke(pos) {
        if (!scratchCtx || isScratchRevealed) return;
        scratchCtx.save();
        scratchCtx.globalCompositeOperation = 'destination-out';
        scratchCtx.lineCap = 'round';
        scratchCtx.lineJoin = 'round';
        scratchCtx.lineWidth = 30;
        scratchCtx.beginPath();
        if (lastScratchPos) {
            scratchCtx.moveTo(lastScratchPos.x, lastScratchPos.y);
            scratchCtx.lineTo(pos.x, pos.y);
        } else {
            scratchCtx.arc(pos.x, pos.y, 15, 0, Math.PI * 2);
        }
        scratchCtx.stroke();
        scratchCtx.restore();
        lastScratchPos = pos;

        const now = Date.now();
        if (now - lastScratchSoundAt > 95) {
            lastScratchSoundAt = now;
            if (window.birthdayAudio) window.birthdayAudio.playScratchSound();
        }

        scratchStrokeCount++;
        if (scratchStrokeCount % 8 === 0) {
            checkScratchPercent();
        }
    }

    if (scratchCanvas) {
        scratchCanvas.addEventListener('pointerdown', (e) => {
            if (isScratchRevealed) return;
            isScratching = true;
            lastScratchPos = null;
            if (scratchCanvas.setPointerCapture) {
                try { scratchCanvas.setPointerCapture(e.pointerId); } catch (err) {}
            }
            drawScratchStroke(getScratchCoords(e));
        });

        scratchCanvas.addEventListener('pointermove', (e) => {
            if (!isScratching || isScratchRevealed) return;
            drawScratchStroke(getScratchCoords(e));
        });

        ['pointerup', 'pointercancel'].forEach(evt => {
            scratchCanvas.addEventListener(evt, () => {
                if (isScratching) {
                    isScratching = false;
                    lastScratchPos = null;
                    checkScratchPercent();
                }
            });
        });
    }

    if (btnResetScratch) {
        btnResetScratch.addEventListener('click', () => {
            if (scratchTicketBox) scratchTicketBox.classList.remove('is-unlocked');
            initScratchCanvas();
            if (window.birthdayAudio) window.birthdayAudio.playBubbleSound();
        });
    }

    // 3D Flip Compliment Cards
    flipCards.forEach(card => {
        function toggleFlipCard() {
            const firstReveal = !card.dataset.seen;
            const flipped = card.classList.toggle('is-flipped');
            card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
            if (window.birthdayAudio) window.birthdayAudio.playCardFlipSound();

            if (flipped && firstReveal) {
                card.dataset.seen = 'true';
                const rect = card.getBoundingClientRect();
                triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
                const allFlipped = Array.from(flipCards).every(c => c.dataset.seen === 'true');
                if (allFlipped) {
                    unlockSurprise('cards');
                    showToast('💫 All 3 keepsake cards uncovered! 💖');
                }
            }
        }

        card.addEventListener('click', toggleFlipCard);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlipCard();
            }
        });
    });

    // Interactive Story Deck, Mobile Story Reel & 4-Photo Collage Export
    const storyImgEls = Array.from(storyCards).map(card => card.querySelector('.story-img'));
    const storySources = storyImgEls.map(img => (img ? img.getAttribute('src') : ''));

    storyImgEls.forEach((img, i) => {
        if (!img) return;
        const n = i + 1;
        const candidates = [
            `photos/Photo${n}.jpg`,
            `photos/photo${n}.JPG`,
            `photos/Photo${n}.JPG`,
            `photos/photo${n}.jpeg`,
            `photos/Photo${n}.jpeg`,
            `photos/photo${n}.png`,
            `Photos/photo${n}.jpg`,
            `Photos/Photo${n}.jpg`,
            `Photos/photo${n}.JPG`,
            `photo${n}.jpg`,
            `Photo${n}.jpg`,
            `photo${n}.JPG`,
            `photo${n}.jpeg`,
            `photo${n}.png`
        ];
        let attempt = 0;

        img.addEventListener('load', () => {
            const loadedSrc = img.getAttribute('src');
            if (loadedSrc) storySources[i] = loadedSrc;
            if (storyCards[i]) storyCards[i].classList.remove('is-img-error');
            const errEl = storyCards[i] && storyCards[i].querySelector('.story-error-msg');
            if (errEl) errEl.remove();
        });

        img.addEventListener('error', () => {
            if (attempt < candidates.length) {
                const nextSrc = candidates[attempt++];
                img.src = nextSrc;
                return;
            }
            const card = storyCards[i];
            if (!card) return;
            card.classList.add('is-img-error');
            const tapLabel = card.querySelector('.seal-tap');
            if (tapLabel) tapLabel.textContent = 'Photo Not Found';
            const wrap = card.querySelector('.story-photo-wrap');
            if (wrap && !wrap.querySelector('.story-error-msg')) {
                const errBox = document.createElement('div');
                errBox.className = 'story-error-msg';
                errBox.innerHTML = `<strong>📸 Photo ${n} missing</strong><span>Make sure the <code>photos/</code> folder is uploaded with this site.</span>`;
                wrap.appendChild(errBox);
            }
        });
    });
    let activeDeckIdx = 0;
    let deckTouchStartX = 0;
    let deckTouchStartY = 0;
    let tributeTimer = null;
    let touchStartX = 0;
    let touchStartY = 0;

    function renderDeckPositions() {
        const total = storyCards.length;
        if (!total) return;
        storyCards.forEach((card, idx) => {
            card.classList.remove('is-active', 'is-next', 'is-prev', 'is-back');
            const offset = (idx - activeDeckIdx + total) % total;
            if (offset === 0) card.classList.add('is-active');
            else if (offset === 1) card.classList.add('is-next');
            else if (offset === total - 1) card.classList.add('is-prev');
            else card.classList.add('is-back');
        });
        deckDots.forEach((dot, idx) => {
            dot.classList.toggle('is-active', idx === activeDeckIdx);
            const card = storyCards[idx];
            if (card) dot.classList.toggle('is-revealed', !card.classList.contains('is-locked'));
        });
        storySegs.forEach((seg, idx) => {
            seg.classList.toggle('is-active', idx === activeDeckIdx);
            const card = storyCards[idx];
            if (card) seg.classList.toggle('is-revealed', !card.classList.contains('is-locked'));
        });
    }

    function goToDeckCard(idx) {
        const total = storyCards.length;
        if (!total) return;
        activeDeckIdx = ((idx % total) + total) % total;
        renderDeckPositions();
    }

    function updateStoryProgressBars(activeStep, isTribute) {
        if (!lightboxStoryBars) return;
        lightboxStoryBars.hidden = !isTribute;
        lbBars.forEach((bar, i) => {
            bar.classList.remove('is-done', 'is-running');
            void bar.offsetWidth; // restart CSS progress animation cleanly
            if (!isTribute) return;
            if (i < activeStep) bar.classList.add('is-done');
            else if (i === activeStep) bar.classList.add('is-running');
        });
    }

    function stopTributeReel() {
        if (tributeTimer) {
            clearInterval(tributeTimer);
            tributeTimer = null;
        }
        if (lightboxTributeBar) lightboxTributeBar.hidden = true;
        if (lightboxStoryBars) lightboxStoryBars.hidden = true;
    }

    if (lightboxImg) {
        lightboxImg.addEventListener('load', () => {
            lightboxImg.style.opacity = '1';
            const frame = lightboxImg.parentElement;
            const errEl = frame && frame.querySelector('.story-error-msg');
            if (errEl) errEl.remove();
        });
        lightboxImg.addEventListener('error', () => {
            lightboxImg.style.opacity = '0';
            const frame = lightboxImg.parentElement;
            if (frame && !frame.querySelector('.story-error-msg')) {
                const errBox = document.createElement('div');
                errBox.className = 'story-error-msg';
                errBox.innerHTML = `<strong>📸 Photo not found</strong><span>Check that <code>${lightboxImg.getAttribute('src') || 'photos/photo1.jpg'}</code> is uploaded to your host.</span>`;
                frame.appendChild(errBox);
            }
        });
    }

    function openLightbox(idx, isTribute = false) {
        if (!photoLightbox || !lightboxImg || !storySources[idx]) return;
        activeLightboxIdx = idx;
        lightboxImg.style.opacity = '1';
        lightboxImg.src = storySources[idx];
        if (lightboxStepCount) lightboxStepCount.textContent = `${idx + 1} / ${storySources.length}`;
        if (lightboxTributeBar) lightboxTributeBar.hidden = !isTribute;
        updateStoryProgressBars(idx, isTribute);
        photoLightbox.classList.add('active');
        document.body.classList.add('modal-open');
    }

    function closeLightbox() {
        stopTributeReel();
        if (!photoLightbox) return;
        photoLightbox.classList.remove('active');
        document.body.classList.remove('modal-open');
    }

    function stepLightbox(dir) {
        const unlockedIndices = Array.from(storyCards)
            .filter(c => !c.classList.contains('is-locked'))
            .map(c => parseInt(c.getAttribute('data-index'), 10));
        if (unlockedIndices.length === 0) return;
        const curPos = unlockedIndices.indexOf(activeLightboxIdx);
        const nextPos = (curPos + dir + unlockedIndices.length) % unlockedIndices.length;
        openLightbox(unlockedIndices[nextPos], Boolean(tributeTimer));
    }

    function startTributeReel() {
        stopTributeReel();
        let step = 0;
        openLightbox(0, true);
        if (window.birthdayAudio) {
            window.birthdayAudio.playLocketChime(0);
            if (!window.birthdayAudio.isPlaying) {
                window.birthdayAudio.playBirthdaySong();
            }
        }
        triggerFireworksDisplay(2);

        tributeTimer = setInterval(() => {
            step++;
            if (step >= storySources.length) {
                stopTributeReel();
                if (window.birthdayAudio) window.birthdayAudio.playCelebrationFanfare();
                triggerMassiveConfetti();
                triggerFireworksDisplay(3);
                showToast(`👑 Happy Birthday, ${DEFAULT_NAME}! Always shine! ✨`);
                return;
            }
            openLightbox(step, true);
            if (window.birthdayAudio) window.birthdayAudio.playLocketChime(step);
        }, 2600);
    }

    function downloadCollagePoster() {
        const name = recipientNameEl.textContent.trim() || DEFAULT_NAME;
        const theme = themes[currentThemeIdx] || 'galaxy';
        const loadedImgs = storyImgEls.filter(img => img && img.complete && img.naturalWidth > 0);
        if (loadedImgs.length < 4) {
            showToast('⏳ Portraits are still loading, try again in a second!');
            return;
        }

        const c = document.createElement('canvas');
        c.width = 1080;
        c.height = 1440;
        const ctx = c.getContext('2d');

        const bg = ctx.createLinearGradient(0, 0, 1080, 1440);
        if (theme === 'rosegold') {
            bg.addColorStop(0, '#fff1f2');
            bg.addColorStop(0.5, '#fecdd3');
            bg.addColorStop(1, '#fda4af');
        } else if (theme === 'carnival') {
            bg.addColorStop(0, '#0369a1');
            bg.addColorStop(0.55, '#0f172a');
            bg.addColorStop(1, '#020617');
        } else {
            bg.addColorStop(0, '#1e1b4b');
            bg.addColorStop(0.55, '#0f172a');
            bg.addColorStop(1, '#030712');
        }
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 1080, 1440);

        const isLight = theme === 'rosegold';
        const mainText = isLight ? '#4c0519' : '#f8fafc';
        const mutedText = isLight ? '#881337' : '#cbd5e1';
        const gold = isLight ? '#b45309' : '#fbbf24';
        const pink = isLight ? '#e11d48' : '#ec4899';

        ctx.strokeStyle = gold;
        ctx.lineWidth = 4;
        ctx.strokeRect(44, 44, 992, 1352);
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.55;
        ctx.strokeRect(58, 58, 964, 1324);
        ctx.globalAlpha = 1;

        for (let i = 0; i < 55; i++) {
            ctx.fillStyle = i % 2 === 0 ? gold : pink;
            ctx.globalAlpha = 0.25 + (i % 4) * 0.15;
            ctx.beginPath();
            ctx.arc(80 + ((i * 211) % 920), 80 + ((i * 337) % 1280), (i % 3) + 2, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;

        ctx.textAlign = 'center';
        ctx.fillStyle = gold;
        ctx.font = 'bold 28px Outfit, sans-serif';
        ctx.fillText('✨ HAPPY BIRTHDAY ✨', 540, 130);

        ctx.fillStyle = mainText;
        ctx.font = '900 84px "Playfair Display", Georgia, serif';
        ctx.fillText(name, 540, 222);

        const centers = [
            { x: 325, y: 505 },
            { x: 755, y: 505 },
            { x: 325, y: 945 },
            { x: 755, y: 945 }
        ];
        const radius = 180;

        ctx.save();
        ctx.strokeStyle = gold;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(centers[0].x, centers[0].y);
        ctx.lineTo(centers[1].x, centers[1].y);
        ctx.lineTo(centers[3].x, centers[3].y);
        ctx.lineTo(centers[2].x, centers[2].y);
        ctx.closePath();
        ctx.moveTo(centers[0].x, centers[0].y);
        ctx.lineTo(centers[3].x, centers[3].y);
        ctx.moveTo(centers[1].x, centers[1].y);
        ctx.lineTo(centers[2].x, centers[2].y);
        ctx.stroke();
        ctx.restore();

        centers.forEach((pt, idx) => {
            const img = storyImgEls[idx];
            if (!img) return;
            ctx.save();
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();

            const scale = 1.13;
            const drawSize = radius * 2 * scale;
            ctx.drawImage(img, pt.x - drawSize / 2, pt.y - drawSize / 2, drawSize, drawSize);
            ctx.restore();

            const ringGrad = ctx.createLinearGradient(pt.x - radius, pt.y - radius, pt.x + radius, pt.y + radius);
            ringGrad.addColorStop(0, gold);
            ringGrad.addColorStop(0.5, pink);
            ringGrad.addColorStop(1, '#fde68a');
            ctx.strokeStyle = ringGrad;
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, radius + 3, 0, Math.PI * 2);
            ctx.stroke();
        });

        ctx.fillStyle = isLight ? '#fff1f2' : '#0f172a';
        ctx.beginPath();
        ctx.arc(540, 725, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = gold;
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.font = '40px sans-serif';
        ctx.textBaseline = 'middle';
        ctx.fillText('👑', 540, 727);
        ctx.textBaseline = 'alphabetic';

        ctx.fillStyle = pink;
        ctx.font = 'italic bold 48px Caveat, cursive, sans-serif';
        ctx.fillText('Always Shine Bright!', 540, 1255);

        const dateLabel = new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
        ctx.fillStyle = mutedText;
        ctx.font = '600 22px Outfit, sans-serif';
        ctx.fillText(dateLabel, 540, 1315);

        const safeName = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'birthday';
        saveCanvasPng(c, `${safeName}-birthday-collage.png`, `🖼️ Saved 4-photo birthday collage for ${name}! ✨`);
    }

    storyCards.forEach(card => {
        const idx = parseInt(card.getAttribute('data-index'), 10);

        function handleStoryCardActivate() {
            if (idx !== activeDeckIdx) {
                goToDeckCard(idx);
                return;
            }
            if (card.classList.contains('is-locked')) {
                card.classList.remove('is-locked');
                card.setAttribute('aria-label', `Open portrait ${idx + 1} full screen`);

                const remaining = document.querySelectorAll('.story-card.is-locked').length;
                const unlockedCount = storyCards.length - remaining;
                if (locketUnlockedCountEl) locketUnlockedCountEl.textContent = unlockedCount;
                if (window.birthdayAudio) window.birthdayAudio.playLocketChime(unlockedCount - 1);

                renderDeckPositions();

                const rect = card.getBoundingClientRect();
                triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 40);

                if (remaining === 0) {
                    if (storyDeckStage) storyDeckStage.classList.add('all-unlocked');
                    if (tributeUnlockHint) tributeUnlockHint.textContent = '✨ All 4 portraits unveiled — play your Story Reel or save your collage!';
                    if (tributeActions) tributeActions.hidden = false;
                    unlockSurprise('memories');
                    triggerFireworksDisplay(3);
                    showToast('✨ All 4 portraits unveiled! Story Reel ready! 💖');
                } else {
                    showToast(`✨ ${unlockedCount}/4 unveiled — swipe or tap next!`);
                }
            } else {
                if (window.birthdayAudio) window.birthdayAudio.playBubbleSound();
                openLightbox(idx, false);
            }
        }

        card.addEventListener('click', handleStoryCardActivate);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleStoryCardActivate();
            }
        });
    });

    if (btnDeckPrev) btnDeckPrev.addEventListener('click', () => goToDeckCard(activeDeckIdx - 1));
    if (btnDeckNext) btnDeckNext.addEventListener('click', () => goToDeckCard(activeDeckIdx + 1));
    deckDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const idx = parseInt(dot.getAttribute('data-dot'), 10);
            goToDeckCard(idx);
        });
    });

    if (btnDeckHeart) {
        btnDeckHeart.addEventListener('click', () => {
            if (window.birthdayAudio) window.birthdayAudio.playBubbleSound();
            const rect = btnDeckHeart.getBoundingClientRect();
            triggerEmojiBurst(rect.left + rect.width / 2, rect.top, ['💖', '💕', '✨', '👑', '🥰'], 16);
        });
    }

    if (storyDeckStage) {
        storyDeckStage.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length === 1) {
                deckTouchStartX = e.touches[0].clientX;
                deckTouchStartY = e.touches[0].clientY;
            }
        }, { passive: true });
        storyDeckStage.addEventListener('touchend', (e) => {
            if (!e.changedTouches || e.changedTouches.length === 0) return;
            const dx = e.changedTouches[0].clientX - deckTouchStartX;
            const dy = e.changedTouches[0].clientY - deckTouchStartY;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                goToDeckCard(activeDeckIdx + (dx < 0 ? 1 : -1));
            }
        }, { passive: true });
    }

    renderDeckPositions();

    if (btnPlayTribute) btnPlayTribute.addEventListener('click', startTributeReel);
    if (btnSaveCollage) btnSaveCollage.addEventListener('click', downloadCollagePoster);
    if (btnCloseLightbox) btnCloseLightbox.addEventListener('click', closeLightbox);
    if (btnLightboxPrev) {
        btnLightboxPrev.addEventListener('click', () => {
            stopTributeReel();
            stepLightbox(-1);
        });
    }
    if (btnLightboxNext) {
        btnLightboxNext.addEventListener('click', () => {
            stopTributeReel();
            stepLightbox(1);
        });
    }
    if (btnLightboxHeart) {
        btnLightboxHeart.addEventListener('click', () => {
            if (window.birthdayAudio) window.birthdayAudio.playBubbleSound();
            const rect = btnLightboxHeart.getBoundingClientRect();
            triggerEmojiBurst(rect.left + rect.width / 2, rect.top, ['💖', '💕', '✨', '👑', '🥰'], 18);
        });
    }

    if (photoLightbox) {
        photoLightbox.addEventListener('click', (e) => {
            if (e.target === photoLightbox) closeLightbox();
        });
        photoLightbox.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length === 1) {
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
            }
        }, { passive: true });
        photoLightbox.addEventListener('touchend', (e) => {
            if (!e.changedTouches || e.changedTouches.length === 0) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                stopTributeReel();
                stepLightbox(dx < 0 ? 1 : -1);
            }
        }, { passive: true });
    }

    window.addEventListener('keydown', (e) => {
        if (!photoLightbox || !photoLightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') {
            stopTributeReel();
            stepLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            stopTributeReel();
            stepLightbox(1);
        }
    });

    // --- 6. ADVANCED PARTICLE SYSTEM (Starfield, Confetti & Fireworks) ---
    const starfieldCtx = starfieldCanvas ? starfieldCanvas.getContext('2d') : null;
    const confettiCtx = celebrationCanvas.getContext('2d');
    let stars = [];
    let lastStarWidth = 0;
    let lastStarHeight = 0;
    let confettiParticles = [];
    let fireworks = [];
    let floatingTexts = [];
    const confettiColors = ['#f43f5e', '#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#fbbf24', '#f97316', '#ffffff'];
    let dpr = window.devicePixelRatio || 1;

    class TwinkleStar {
        constructor(w, h) {
            this.x = Math.random() * w;
            this.y = Math.random() * h;
            this.radius = Math.random() * 1.6 + 0.5;
            this.phase = Math.random() * Math.PI * 2;
            this.speed = Math.random() * 0.03 + 0.015;
        }
        update() {
            this.phase += this.speed;
        }
        draw(ctx) {
            const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(this.phase));
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = '#fef3c7';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    function initStars(w, h) {
        const count = w <= 640 ? 45 : 85;
        stars = Array.from({ length: count }, () => new TwinkleStar(w, h));
    }

    function resizeCanvases() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth;
        const h = window.innerHeight;

        if (starfieldCanvas && starfieldCtx) {
            starfieldCanvas.width = Math.floor(w * dpr);
            starfieldCanvas.height = Math.floor(h * dpr);
            starfieldCanvas.style.width = w + 'px';
            starfieldCanvas.style.height = h + 'px';
            starfieldCtx.setTransform(1, 0, 0, 1, 0, 0);
            starfieldCtx.scale(dpr, dpr);
            if (stars.length === 0 || w !== lastStarWidth || Math.abs(h - lastStarHeight) > 120) {
                initStars(w, h);
                lastStarWidth = w;
                lastStarHeight = h;
            }
        }

        celebrationCanvas.width = Math.floor(w * dpr);
        celebrationCanvas.height = Math.floor(h * dpr);
        celebrationCanvas.style.width = w + 'px';
        celebrationCanvas.style.height = h + 'px';

        balloonCanvas.width = Math.floor(w * dpr);
        balloonCanvas.height = Math.floor(h * dpr);
        balloonCanvas.style.width = w + 'px';
        balloonCanvas.style.height = h + 'px';

        confettiCtx.setTransform(1, 0, 0, 1, 0, 0);
        confettiCtx.scale(dpr, dpr);

        balloonCtx.setTransform(1, 0, 0, 1, 0, 0);
        balloonCtx.scale(dpr, dpr);

        if (typeof getDesiredBalloonCount === 'function' && Array.isArray(balloons)) {
            const targetBalloons = getDesiredBalloonCount();
            while (balloons.length < targetBalloons) {
                balloons.push(new Balloon());
            }
            while (balloons.length > targetBalloons) {
                balloons.pop();
            }
        }

        if (!isScratchRevealed && scratchCanvas && scratchCardContainer) {
            const curWidth = Math.floor(scratchCardContainer.getBoundingClientRect().width);
            if (Math.abs(curWidth - lastScratchWidth) > 2) {
                initScratchCanvas();
            }
        }
    }

    window.addEventListener('resize', resizeCanvases);
    window.addEventListener('orientationchange', () => {
        setTimeout(resizeCanvases, 150);
    });

    // Particle 1: Confetti with occasional Name Letter Flakes
    class ConfettiParticle {
        constructor(x, y, vx, vy, letter = '') {
            this.x = x;
            this.y = y;
            this.vx = vx || (Math.random() * 12 - 6);
            this.vy = vy || (Math.random() * -12 - 4);
            this.size = Math.random() * 8 + 6;
            this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 8 - 4;
            this.gravity = 0.22;
            this.friction = 0.985;
            this.opacity = 1;
            this.shape = Math.random() > 0.4 ? 'rect' : 'circle';
            this.letter = letter;
        }

        update() {
            this.vx *= this.friction;
            this.vy *= this.friction;
            this.vy += this.gravity;
            this.x += this.vx;
            this.y += this.vy;
            this.rotation += this.rotationSpeed;
            if (this.vy > 2) {
                this.opacity -= 0.007;
            }
        }

        draw(ctx) {
            if (this.opacity <= 0) return;
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.globalAlpha = Math.max(0, this.opacity);

            if (this.letter) {
                ctx.font = `bold ${this.size * 1.5}px sans-serif`;
                ctx.fillStyle = this.color;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(this.letter, 0, 0);
            } else if (this.shape === 'rect') {
                ctx.fillStyle = this.color;
                ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
            } else {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(0, 0, this.size / 2.5, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
    }

    // Particle 2: Themed Floating Emojis
    class EmojiParticle {
        constructor(x, y, emoji) {
            this.x = x;
            this.y = y;
            this.emoji = emoji;
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 8 + 3;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed - 4;
            this.fontSize = Math.random() * 14 + 18;
            this.gravity = 0.16;
            this.friction = 0.98;
            this.opacity = 1;
            this.rotation = Math.random() * 40 - 20;
        }

        update() {
            this.vx *= this.friction;
            this.vy *= this.friction;
            this.vy += this.gravity;
            this.x += this.vx;
            this.y += this.vy;
            this.opacity -= 0.012;
        }

        draw(ctx) {
            if (this.opacity <= 0) return;
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.globalAlpha = Math.max(0, this.opacity);
            ctx.font = `${this.fontSize}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.emoji, 0, 0);
            ctx.restore();
        }
    }

    // Particle 3: Fireworks Starburst
    class FireworkSpark {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 6 + 1.5;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;
            this.color = color;
            this.radius = Math.random() * 2.5 + 1.5;
            this.gravity = 0.08;
            this.friction = 0.96;
            this.opacity = 1;
            this.decay = Math.random() * 0.018 + 0.012;
        }

        update() {
            this.vx *= this.friction;
            this.vy *= this.friction;
            this.vy += this.gravity;
            this.x += this.vx;
            this.y += this.vy;
            this.opacity -= this.decay;
        }

        draw(ctx) {
            if (this.opacity <= 0) return;
            ctx.save();
            ctx.globalAlpha = Math.max(0, this.opacity);
            ctx.fillStyle = this.color;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    // Particle 4: Floating Score Text
    class FloatingScoreText {
        constructor(x, y, text) {
            this.x = x;
            this.y = y;
            this.text = text;
            this.vy = -1.8;
            this.opacity = 1;
        }

        update() {
            this.y += this.vy;
            this.opacity -= 0.02;
        }

        draw(ctx) {
            if (this.opacity <= 0) return;
            ctx.save();
            ctx.globalAlpha = Math.max(0, this.opacity);
            const isMobile = window.innerWidth <= 640;
            ctx.font = isMobile ? 'bold 0.88rem "Outfit", sans-serif' : 'bold 1.15rem "Outfit", sans-serif';
            ctx.fillStyle = '#fbbf24';
            ctx.shadowColor = 'rgba(0,0,0,0.6)';
            ctx.shadowBlur = 8;
            ctx.textAlign = 'center';
            ctx.fillText(this.text, this.x, this.y);
            ctx.restore();
        }
    }

    // Particle 5: Golden Sparkler Sizzling Sparks
    class SparklerSpark {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 7 + 2;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;
            const colors = ['#ffffff', '#fef08a', '#fbbf24', '#f59e0b', '#fb7185'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.size = Math.random() * 2.5 + 1.2;
            this.gravity = 0.12;
            this.friction = 0.94;
            this.opacity = 1;
            this.decay = Math.random() * 0.035 + 0.025;
        }

        update() {
            this.vx *= this.friction;
            this.vy *= this.friction;
            this.vy += this.gravity;
            this.x += this.vx;
            this.y += this.vy;
            this.opacity -= this.decay;
        }

        draw(ctx) {
            if (this.opacity <= 0) return;
            ctx.save();
            ctx.globalAlpha = Math.max(0, this.opacity);
            ctx.fillStyle = this.color;
            ctx.shadowColor = '#fbbf24';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    let sparklerSparks = [];

    function addSparklerPoint(x, y) {
        for (let i = 0; i < 6; i++) {
            sparklerSparks.push(new SparklerSpark(x, y));
        }
        const now = Date.now();
        if (now - lastSparklerSoundTime > 160) {
            lastSparklerSoundTime = now;
            if (window.birthdayAudio) window.birthdayAudio.playSparklerSound();
        }
    }

    function triggerConfettiBurst(x, y, count = 60) {
        const name = (recipientNameEl.textContent.trim() || DEFAULT_NAME).toUpperCase();
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 14 + 3;
            // 1 out of 8 particles carries a letter of the birthday person's name!
            const letter = (Math.random() < 0.12 && name.length > 0)
                ? name[Math.floor(Math.random() * name.length)]
                : '';
            confettiParticles.push(
                new ConfettiParticle(
                    x,
                    y,
                    Math.cos(angle) * speed,
                    Math.sin(angle) * speed - 5,
                    letter
                )
            );
        }
    }

    function triggerEmojiBurst(x, y, emojiList, count = 22) {
        for (let i = 0; i < count; i++) {
            const em = emojiList[Math.floor(Math.random() * emojiList.length)];
            confettiParticles.push(new EmojiParticle(x, y, em));
        }
    }

    function triggerFirework(x, y) {
        if (window.birthdayAudio) window.birthdayAudio.playFireworkSound();
        const colors = ['#f43f5e', '#fbbf24', '#38bdf8', '#a855f7', '#34d399', '#ffffff'];
        const burstColor = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 48; i++) {
            fireworks.push(new FireworkSpark(x, y, burstColor));
        }
    }

    function triggerFireworksDisplay(count = 3) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const fx = Math.random() * (window.innerWidth * 0.7) + (window.innerWidth * 0.15);
                const fy = Math.random() * (window.innerHeight * 0.4) + (window.innerHeight * 0.15);
                triggerFirework(fx, fy);
            }, i * 350);
        }
    }

    function triggerMassiveConfetti() {
        for (let i = 0; i < 80; i++) {
            confettiParticles.push(new ConfettiParticle(
                window.innerWidth * 0.1,
                window.innerHeight * 0.95,
                Math.random() * 10 + 4,
                Math.random() * -18 - 8
            ));
            confettiParticles.push(new ConfettiParticle(
                window.innerWidth * 0.9,
                window.innerHeight * 0.95,
                Math.random() * -10 - 4,
                Math.random() * -18 - 8
            ));
        }
    }

    // Soft star-dust cursor sparkle & Sparkler Wand drawing
    class StarDustParticle {
        constructor(x, y) {
            this.x = x + (Math.random() - 0.5) * 10;
            this.y = y + (Math.random() - 0.5) * 10;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8 - 0.4;
            this.size = Math.random() * 2 + 1;
            this.opacity = 0.85;
            this.color = Math.random() > 0.4 ? '#fef08a' : '#f9a8d4';
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.opacity -= 0.03;
        }
        draw(ctx) {
            if (this.opacity <= 0) return;
            ctx.save();
            ctx.globalAlpha = Math.max(0, this.opacity);
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    window.addEventListener('pointerdown', (e) => {
        if (isSparklerActive && !e.target.closest('button, select, input, textarea, a, .candle, .entrance-card, .cake-stage, #scratchCanvas, .flip-card, .story-card, .lightbox-overlay')) {
            isMouseDown = true;
            addSparklerPoint(e.clientX, e.clientY);
        }
    });

    window.addEventListener('pointermove', (e) => {
        if (isSparklerActive && isMouseDown) {
            addSparklerPoint(e.clientX, e.clientY);
        } else if (e.pointerType !== 'touch' && Math.random() < 0.22 && !e.target.closest('.entrance-overlay')) {
            confettiParticles.push(new StarDustParticle(e.clientX, e.clientY));
        }
    });

    ['pointerup', 'pointercancel'].forEach(evt => {
        window.addEventListener(evt, () => {
            isMouseDown = false;
        });
    });

    window.addEventListener('click', (e) => {
        if (!e.target.closest('.entrance-overlay') && !e.target.closest('.lightbox-overlay') && !e.target.closest('#scratchCanvas')) {
            for (let i = 0; i < 6; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 4 + 1;
                confettiParticles.push(
                    new ConfettiParticle(e.clientX, e.clientY, Math.cos(angle) * speed, Math.sin(angle) * speed)
                );
            }
        }
    });

    // --- 7. RISING BALLOON PHYSICS WITH SHAPES & TAP-TO-POP ---
    const balloonCtx = balloonCanvas.getContext('2d');
    let balloons = [];
    const balloonPalette = [
        { main: '#f43f5e', dark: '#be123c', shine: '#fda4af' },
        { main: '#ec4899', dark: '#9d174d', shine: '#fbcfe8' },
        { main: '#8b5cf6', dark: '#5b21b6', shine: '#ddd6fe' },
        { main: '#38bdf8', dark: '#0284c7', shine: '#bae6fd' },
        { main: '#fbbf24', dark: '#b45309', shine: '#fef08a' },
        { main: '#10b981', dark: '#047857', shine: '#a7f3d0' }
    ];

    function getDesiredBalloonCount() {
        return window.innerWidth <= 640 ? 5 : (window.innerWidth <= 960 ? 8 : 12);
    }

    class Balloon {
        constructor() {
            this.reset(true);
        }

        reset(initial = false) {
            const screenW = window.innerWidth;
            const screenH = window.innerHeight;
            const isMobile = screenW <= 640;

            // Gracefully scaled: dainty & miniature on mobile so screen feels wide, open & uncluttered!
            this.radiusX = isMobile
                ? (Math.random() * 5 + 13) // Mobile: 13-18px radius (26-36px diameter, half of desktop!)
                : (Math.random() * 12 + 26); // Desktop: 26-38px radius (52-76px diameter)
            this.radiusY = this.radiusX * 1.25;

            this.x = Math.random() * Math.max(60, screenW - (isMobile ? 50 : 80)) + (isMobile ? 25 : 40);
            this.y = initial
                ? Math.random() * screenH
                : screenH + this.radiusY + 40;
            this.speedY = isMobile
                ? (Math.random() * 0.7 + 0.6) // Gentler float speed on mobile
                : (Math.random() * 0.9 + 0.8);
            this.colorObj = balloonPalette[Math.floor(Math.random() * balloonPalette.length)];
            this.swingOffset = Math.random() * Math.PI * 2;
            this.swingSpeed = Math.random() * 0.02 + 0.015;
            this.stringLength = isMobile ? this.radiusY * 1.3 : this.radiusY * 1.8;
            // 20% of balloons are special Heart or Star balloons!
            this.type = Math.random() < 0.2 ? (Math.random() < 0.5 ? 'heart' : 'star') : 'oval';
            // 12% of balloons are Golden Jackpot Balloons!
            this.isGolden = Math.random() < 0.12;
        }

        update() {
            const isMobile = window.innerWidth <= 640;
            this.y -= this.speedY;
            this.x += Math.sin(this.swingOffset) * (isMobile ? 0.35 : 0.6);
            this.swingOffset += this.swingSpeed;

            // Recycle balloon if it floats off top
            if (this.y < -this.radiusY - this.stringLength - 10) {
                this.reset(false);
            }
        }

        draw(ctx) {
            ctx.save();
            const isMobile = window.innerWidth <= 640;
            if (isMobile) {
                // Soft translucent floating effect on mobile so text & cards remain readable underneath
                ctx.globalAlpha = 0.82;
            }

            // Balloon Body
            if (this.type === 'heart') {
                // Heart Shaped Balloon
                ctx.save();
                ctx.translate(this.x, this.y);
                const s = this.radiusX / 28;
                ctx.scale(s, s);
                ctx.beginPath();
                ctx.moveTo(0, -10);
                ctx.bezierCurveTo(-25, -35, -50, 0, 0, 35);
                ctx.bezierCurveTo(50, 0, 25, -35, 0, -10);
                ctx.fillStyle = this.colorObj.main;
                ctx.shadowColor = 'rgba(0,0,0,0.2)';
                ctx.shadowBlur = isMobile ? 5 : 10;
                ctx.fill();
                ctx.restore();
            } else if (this.type === 'star') {
                // Star Shaped Balloon
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.beginPath();
                const spikes = 5;
                const outer = this.radiusX * 1.1;
                const inner = this.radiusX * 0.55;
                for (let i = 0; i < spikes * 2; i++) {
                    const r = (i % 2 === 0) ? outer : inner;
                    const a = (i * Math.PI) / spikes - Math.PI / 2;
                    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
                }
                ctx.closePath();
                ctx.fillStyle = this.colorObj.main;
                ctx.shadowColor = 'rgba(0,0,0,0.2)';
                ctx.shadowBlur = isMobile ? 5 : 10;
                ctx.fill();
                ctx.restore();
            } else if (this.isGolden) {
                // Golden Jackpot Balloon
                ctx.beginPath();
                ctx.ellipse(this.x, this.y, this.radiusX, this.radiusY, 0, 0, Math.PI * 2);
                const grad = ctx.createRadialGradient(
                    this.x - this.radiusX * 0.35,
                    this.y - this.radiusY * 0.35,
                    this.radiusX * 0.1,
                    this.x,
                    this.y,
                    this.radiusY
                );
                grad.addColorStop(0, '#ffffff');
                grad.addColorStop(0.4, '#fbbf24');
                grad.addColorStop(0.8, '#f59e0b');
                grad.addColorStop(1, '#78350f');
                ctx.fillStyle = grad;
                ctx.shadowColor = '#fbbf24';
                ctx.shadowBlur = isMobile ? 8 : 18;
                ctx.fill();

                // Sparkle indicator on balloon
                ctx.fillStyle = '#ffffff';
                ctx.font = `${this.radiusX * 0.75}px sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('✨', this.x, this.y);
            } else {
                // 3D Shaded Oval Balloon
                ctx.beginPath();
                ctx.ellipse(this.x, this.y, this.radiusX, this.radiusY, 0, 0, Math.PI * 2);

                const grad = ctx.createRadialGradient(
                    this.x - this.radiusX * 0.35,
                    this.y - this.radiusY * 0.35,
                    this.radiusX * 0.1,
                    this.x,
                    this.y,
                    this.radiusY
                );
                grad.addColorStop(0, this.colorObj.shine);
                grad.addColorStop(0.4, this.colorObj.main);
                grad.addColorStop(1, this.colorObj.dark);

                ctx.fillStyle = grad;
                ctx.shadowColor = 'rgba(0,0,0,0.2)';
                ctx.shadowBlur = isMobile ? 5 : 10;
                ctx.fill();
            }

            // Balloon Knot
            ctx.shadowBlur = 0;
            ctx.beginPath();
            const kw = isMobile ? 2.5 : 4;
            const kh = isMobile ? 4 : 6;
            ctx.moveTo(this.x - kw, this.y + this.radiusY);
            ctx.lineTo(this.x + kw, this.y + this.radiusY);
            ctx.lineTo(this.x, this.y + this.radiusY + kh);
            ctx.closePath();
            ctx.fillStyle = this.colorObj.dark;
            ctx.fill();

            // Balloon String
            ctx.beginPath();
            ctx.moveTo(this.x, this.y + this.radiusY + kh);
            const wave = Math.sin(this.swingOffset) * (isMobile ? 6 : 12);
            ctx.bezierCurveTo(
                this.x + wave,
                this.y + this.radiusY + (isMobile ? 14 : 25),
                this.x - wave,
                this.y + this.radiusY + (isMobile ? 26 : 45),
                this.x,
                this.y + this.radiusY + this.stringLength
            );
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.lineWidth = isMobile ? 0.9 : 1.2;
            ctx.stroke();

            ctx.restore();
        }

        isHit(px, py) {
            const isMobile = window.innerWidth <= 640;
            const dx = (px - this.x) / this.radiusX;
            const dy = (py - this.y) / this.radiusY;
            const hitThreshold = isMobile ? 1.8 : 1.25;
            return (dx * dx + dy * dy) <= hitThreshold;
        }
    }

    // Initialize floating balloons dynamically scaled for mobile vs desktop
    const desiredBalloons = getDesiredBalloonCount();
    for (let i = 0; i < desiredBalloons; i++) {
        balloons.push(new Balloon());
    }

    // Global tap/click to pop balloon (non-blocking for interactive controls)
    window.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, select, input, textarea, a, .candle, .entrance-card, .cake-stage, .cheer-pill, #scratchCanvas, .flip-card, .wax-seal-btn, .letter-seal-overlay, .story-card, .lightbox-overlay')) {
            return;
        }

        const px = e.clientX;
        const py = e.clientY;

        for (let i = balloons.length - 1; i >= 0; i--) {
            const b = balloons[i];
            if (b.isHit(px, py)) {
                const now = Date.now();
                if (now - lastPopTime < 2400) {
                    comboCount++;
                } else {
                    comboCount = 1;
                }
                lastPopTime = now;

                if (comboCount > bestStreak) {
                    bestStreak = comboCount;
                    try { localStorage.setItem('birthday_best_streak', bestStreak); } catch(e){}
                    if (bestStreakEl) bestStreakEl.textContent = bestStreak;
                }

                if (balloonComboBadge) {
                    balloonComboBadge.textContent = `🔥 COMBO x${comboCount}!`;
                    balloonComboBadge.classList.add('show');
                    clearTimeout(comboBadgeTimer);
                    comboBadgeTimer = setTimeout(() => {
                        balloonComboBadge.classList.remove('show');
                    }, 2200);
                }

                if (window.birthdayAudio) {
                    window.birthdayAudio.playComboSound(comboCount);
                }

                poppedBalloons++;
                if (poppedCountEl) poppedCountEl.textContent = poppedBalloons;

                if (b.isGolden) {
                    // Golden Jackpot Balloon!
                    partyScore += 50;
                    if (partyScoreEl) partyScoreEl.textContent = partyScore;
                    floatingTexts.push(new FloatingScoreText(b.x, b.y, '+50 ⭐ GOLDEN JACKPOT!'));
                    triggerConfettiBurst(b.x, b.y, 75);
                    triggerFirework(b.x, b.y);
                    if (window.birthdayAudio) window.birthdayAudio.playCelebrationFanfare();
                    showToast("🌟 GOLDEN JACKPOT BALLOON POPPED! (+50 pts) 👑");
                } else {
                    if (window.birthdayAudio) window.birthdayAudio.playPopSound();
                    triggerConfettiBurst(b.x, b.y, 40);

                    const pts = b.type === 'heart' ? 15 : (b.type === 'star' ? 20 : 10);
                    partyScore += pts;
                    if (partyScoreEl) partyScoreEl.textContent = partyScore;

                    // Floating score animation
                    const scoreText = b.type === 'heart' ? '+15 💖 POP!' : (b.type === 'star' ? '+20 ⭐ POP!' : '+10 🎈 POP!');
                    floatingTexts.push(new FloatingScoreText(b.x, b.y, scoreText));

                    const popCheers = ["POP! 🎈", "Awesome! ✨", "Sparkle! 💫", "Yass! 🎉", "Boom! 🥳"];
                    const cheer = popCheers[Math.floor(Math.random() * popCheers.length)];
                    showToast(`${cheer} (+${pts} pts)`);
                }

                if (navigator.vibrate) {
                    try { navigator.vibrate(25); } catch (e) {}
                }

                if (comboCount === 5) {
                    showToast("🎈 5 IN A ROW! Combo Master! 🔥");
                    triggerFireworksDisplay(1);
                } else if (comboCount === 10) {
                    showToast("🏆 10 IN A ROW! CELEBRATION LEGEND! 👑");
                    triggerFireworksDisplay(3);
                }

                b.reset(false);
                break;
            }
        }
    });

    // --- 8. MAIN ANIMATION LOOP ---
    function animationLoop() {
        const w = window.innerWidth;
        const h = window.innerHeight;

        // Clear canvases in CSS pixel space
        if (starfieldCtx) {
            starfieldCtx.clearRect(0, 0, w, h);
            stars.forEach(star => {
                star.update();
                star.draw(starfieldCtx);
            });
        }
        confettiCtx.clearRect(0, 0, w, h);
        balloonCtx.clearRect(0, 0, w, h);

        // Render & update balloons
        balloons.forEach(b => {
            b.update();
            b.draw(balloonCtx);
        });

        // Render & update confetti / emojis
        for (let i = confettiParticles.length - 1; i >= 0; i--) {
            const p = confettiParticles[i];
            p.update();
            p.draw(confettiCtx);
            if (p.opacity <= 0 || p.y > h + 50) {
                confettiParticles.splice(i, 1);
            }
        }

        // Render & update fireworks sparks
        for (let i = fireworks.length - 1; i >= 0; i--) {
            const f = fireworks[i];
            f.update();
            f.draw(confettiCtx);
            if (f.opacity <= 0) {
                fireworks.splice(i, 1);
            }
        }

        // Render & update sparkler wand sparks
        for (let i = sparklerSparks.length - 1; i >= 0; i--) {
            const s = sparklerSparks[i];
            s.update();
            s.draw(confettiCtx);
            if (s.opacity <= 0) {
                sparklerSparks.splice(i, 1);
            }
        }

        // Render & update floating score texts
        for (let i = floatingTexts.length - 1; i >= 0; i--) {
            const st = floatingTexts[i];
            st.update();
            st.draw(confettiCtx);
            if (st.opacity <= 0) {
                floatingTexts.splice(i, 1);
            }
        }

        // Ambient gentle confetti flutter
        if (Math.random() < 0.05 && entranceOverlay.classList.contains('hidden')) {
            confettiParticles.push(new ConfettiParticle(
                Math.random() * w,
                -20,
                (Math.random() - 0.5) * 2,
                Math.random() * 2 + 1
            ));
        }

        requestAnimationFrame(animationLoop);
    }

    // Initialize and run
    initPersonalization();
    resizeCanvases();
    initScratchCanvas();
    animationLoop();
});
