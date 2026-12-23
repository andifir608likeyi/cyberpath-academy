(function() {
    // === 1. MATRIX DIGITAL RAIN CONTINUOUS LOOP (ANTI-STUCK) ===
    const bgCanvas = document.createElement('canvas');
    bgCanvas.style.cssText = 'position:fixed; inset:0; z-index:0; pointer-events:none; opacity:0.32;';
    document.querySelectorAll('nav, main, footer').forEach(el => {
        el.style.position = 'relative';
        el.style.zIndex = '1';
    });
    document.body.prepend(bgCanvas);
    const ctx = bgCanvas.getContext('2d');

    const chars = '01ABCDEF#$%@<>/{}[]XYZ98';
    const fontSize = 15;
    let columns = 0;
    let drops = [];

    function initMatrix() {
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;
        columns = Math.ceil(bgCanvas.width / fontSize);
        drops = [];
        for (let i = 0; i < columns; i++) {
            // Sebar posisi awal secara acak dari atas sampai bawah agar langsung penuh & terus mengalir
            drops[i] = Math.floor(Math.random() * (bgCanvas.height / fontSize));
        }
    }
    initMatrix();
    window.addEventListener('resize', initMatrix);

    let lastFrameTime = 0;
    const fpsInterval = 55; // Kecepatan jatuh halus & konstan

    function animateMatrix(timestamp) {
        requestAnimationFrame(animateMatrix);

        if (timestamp - lastFrameTime < fpsInterval) return;
        lastFrameTime = timestamp;

        // Lapisan pudar semi-transparan untuk efek jejak ekor
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(7, 13, 25, 0.14)';
        ctx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

        // Karakter hijau neon menyala
        ctx.fillStyle = '#4ade80';
        ctx.shadowColor = '#22c55e';
        ctx.shadowBlur = 6;
        ctx.font = 'bold ' + fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            const x = i * fontSize;
            const y = drops[i] * fontSize;

            ctx.fillText(text, x, y);

            // Begitu melewati batas bawah layar, langsung reset ke atas secara acak agar tidak pernah berhenti
            if (y > bgCanvas.height) {
                if (Math.random() > 0.85) {
                    drops[i] = 0;
                }
            } else {
                drops[i]++;
            }
        }
    }
    requestAnimationFrame(animateMatrix);

    // === 2. WEB AUDIO SYNTHESIZER (EFek Suara Terminal & Kemenangan) ===
    let soundEnabled = true;
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    function playTone(freq, type, duration, delay = 0) {
        if (!soundEnabled) return;
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + delay);
        osc.stop(audioCtx.currentTime + delay + duration);
    }

    // Suara klik/ketik halus & nada sukses saat XP bertambah
    document.addEventListener('click', e => {
        if (e.target.matches('button')) playTone(520, 'sine', 0.06);
    });

    let prevXpVal = null;
    setInterval(() => {
        const xpEl = document.getElementById('userXp');
        if (!xpEl) return;
        const cur = parseInt(xpEl.innerText || '0', 10);
        if (prevXpVal !== null && cur > prevXpVal) {
            playTone(587.33, 'triangle', 0.15, 0);    // D5
            playTone(880.00, 'triangle', 0.25, 0.12); // A5
        }
        prevXpVal = cur;
    }, 500);

    // Tambahkan tombol Toggle Suara (🔊/🔇) di Navbar
    document.addEventListener('DOMContentLoaded', () => {
        const navRight = document.querySelector('.nav-right');
        if (navRight) {
            const soundBtn = document.createElement('button');
            soundBtn.className = 'stat-pill';
            soundBtn.style.cursor = 'pointer';
            soundBtn.innerText = '🔊';
            soundBtn.title = 'Toggle Efek Suara';
            soundBtn.onclick = () => {
                soundEnabled = !soundEnabled;
                soundBtn.innerText = soundEnabled ? '🔊' : '🔇';
            };
            navRight.prepend(soundBtn);
        }

        // === 3. EFEK KARTU 3D TILT SAAT KURSOR DIARAHKAN ===
        document.addEventListener('mousemove', e => {
            const card = e.target.closest('.room-card, .path-card');
            if (!card) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = ((y - rect.height / 2) / rect.height) * -6;
            const rotateY = ((x - rect.width / 2) / rect.width) * 6;
            card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        document.addEventListener('mouseout', e => {
            const card = e.target.closest('.room-card, .path-card');
            if (card) card.style.transform = '';
        });
    });
})();
