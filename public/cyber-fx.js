(function() {
    // === 1. MATRIX DIGITAL RAIN SUBTLE BACKGROUND ===
    const bgCanvas = document.createElement('canvas');
    bgCanvas.style.cssText = 'position:fixed; inset:0; z-index:0; pointer-events:none; opacity:0.18;';
    document.querySelectorAll('nav, main, footer').forEach(el => { el.style.position = 'relative'; el.style.zIndex = '1'; });

    document.body.prepend(bgCanvas);
    const ctx = bgCanvas.getContext('2d');

    function resizeMatrix() {
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;
    }
    resizeMatrix();
    window.addEventListener('resize', resizeMatrix);

    const chars = '01ABCDEF#$%@<>/{}[]';
    const fontSize = 14;
    let drops = Array(Math.floor(window.innerWidth / fontSize)).fill(1);

    setInterval(() => {
        ctx.fillStyle = 'rgba(7, 13, 25, 0.12)';
        ctx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);
        ctx.fillStyle = '#22c55e';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > bgCanvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }, 65);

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
