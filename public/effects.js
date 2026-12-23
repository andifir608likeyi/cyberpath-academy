(function() {
    // 1. Tambahkan CSS Animasi Toast, Confetti & Glow
    const styleEl = document.createElement('style');
    styleEl.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(120%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
            to { opacity: 0; transform: translateY(10px); }
        }
        .cyber-toast {
            position: fixed;
            bottom: 24px;
            right: 24px;
            background: rgba(15, 23, 42, 0.95);
            border: 1px solid #22c55e;
            border-left: 5px solid #22c55e;
            color: #f8fafc;
            padding: 14px 20px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(34, 197, 94, 0.3);
            z-index: 99999;
            font-family: 'Segoe UI', sans-serif;
            animation: slideInRight 0.35s ease forwards;
            display: flex;
            align-items: center;
            gap: 12px;
        }
        .telemetry-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
            margin-top: 16px;
            width: 100%;
        }
        .telemetry-card {
            background: rgba(11, 17, 32, 0.75);
            border: 1px solid rgba(56, 189, 248, 0.25);
            border-radius: 8px;
            padding: 12px 14px;
            text-align: center;
        }
        .telemetry-val {
            font-size: 1.35rem;
            font-weight: bold;
            color: #4ade80;
            font-family: 'Courier New', monospace;
        }
        .telemetry-lbl {
            font-size: 0.75rem;
            color: #94a3b8;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .cursor-blink {
            color: #22c55e;
            animation: blinkAnim 1s infinite;
        }
        @keyframes blinkAnim {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
        }
    `;
    document.head.appendChild(styleEl);

    // 2. Fungsi Notifikasi Toast Keren
    window.showCyberToast = function(icon, title, subtitle) {
        const toast = document.createElement('div');
        toast.className = 'cyber-toast';
        toast.innerHTML = `
            <span style="font-size:1.8rem;">${icon}</span>
            <div>
                <div style="font-weight:bold; color:#4ade80; font-size:0.95rem;">${title}</div>
                <div style="font-size:0.82rem; color:#cbd5e1;">${subtitle}</div>
            </div>
        `;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.4s ease forwards';
            setTimeout(() => toast.remove(), 400);
        }, 3200);
    };

    // 3. Fungsi Efek Confetti Perayaan
    window.triggerCyberConfetti = function() {
        const colors = ['#22c55e', '#38bdf8', '#facc15', '#f472b6'];
        for (let i = 0; i < 45; i++) {
            const p = document.createElement('div');
            p.style.cssText = `
                position: fixed;
                top: -10px;
                left: ${Math.random() * 100}vw;
                width: 8px;
                height: 8px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 2px;
                z-index: 99998;
                pointer-events: none;
                transition: transform ${1.5 + Math.random()}s linear, top ${1.5 + Math.random()}s ease-in, opacity 1.8s;
            `;
            document.body.appendChild(p);
            requestAnimationFrame(() => {
                p.style.top = '105vh';
                p.style.transform = `rotate(${Math.random() * 720}deg) translateX(${(Math.random() - 0.5) * 150}px)`;
                p.style.opacity = '0';
            });
            setTimeout(() => p.remove(), 2600);
        }
    };

    // 4. Perbarui Hero Banner dengan Telemetry Dashboard & Kursor Berkedip
    document.addEventListener('DOMContentLoaded', function() {
        const heroH1 = document.querySelector('.hero-banner h1');
        if (heroH1) {
            heroH1.innerHTML = `Belajar Keamanan Siber Langkah demi Langkah<span class="cursor-blink">_</span>`;
        }

        const heroBanner = document.querySelector('#dashboardView .hero-banner');
        if (heroBanner) {
            const telemetryHTML = `
                <div class="telemetry-grid">
                    <div class="telemetry-card">
                        <div class="telemetry-val" id="telRoomsDone">0 / 8</div>
                        <div class="telemetry-lbl">Rooms Selesai</div>
                    </div>
                    <div class="telemetry-card">
                        <div class="telemetry-val" id="telCompletion">0%</div>
                        <div class="telemetry-lbl">Total Penguasaan</div>
                    </div>
                    <div class="telemetry-card">
                        <div class="telemetry-val" id="telBadges">0 / 8</div>
                        <div class="telemetry-lbl">Badges Terbuka</div>
                    </div>
                </div>
            `;
            heroBanner.insertAdjacentHTML('beforeend', telemetryHTML);
        }

                // Pantau perubahan XP & Badge baru untuk memicu Toast + Confetti
        let lastXp = null;
        let knownCompletedRooms = new Set();
        let isFirstLoad = true;

        setInterval(() => {
            const xpEl = document.getElementById('userXp');
            if (!xpEl || typeof cyberRooms === 'undefined' || !cyberRooms.length) return;

            const completedSet = new Set(JSON.parse(localStorage.getItem('cyberpath_completed') || '[]'));
            let roomsDone = 0;
            let totalTasks = 0;
            let doneTasks = 0;

            cyberRooms.forEach(r => {
                totalTasks += r.tasks.length;
                const rDone = r.tasks.filter(t => completedSet.has(r.id + '_' + t.id)).length;
                doneTasks += rDone;

                if (rDone === r.tasks.length) {
                    roomsDone++;
                    // Jika Room ini baru saja selesai (bukan saat pertama kali buka halaman)
                    if (!isFirstLoad && !knownCompletedRooms.has(r.id)) {
                        showCyberToast(r.icon, `🏅 Badge Unlocked: ${r.badgeName}!`, `Room "${r.title}" selesai 100%!`);
                        triggerCyberConfetti();
                    }
                    knownCompletedRooms.add(r.id);
                }
            });

            const currentXp = parseInt(xpEl.innerText || '0', 10);
            if (!isFirstLoad && lastXp !== null && currentXp > lastXp && (currentXp - lastXp) < 100) {
                showCyberToast('⚡', `+${currentXp - lastXp} XP Diperoleh!`, 'Task berhasil diselesaikan.');
            }
            lastXp = currentXp;
            isFirstLoad = false;

            const pct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
            const elRooms = document.getElementById('telRoomsDone');
            const elPct = document.getElementById('telCompletion');
            const elBadges = document.getElementById('telBadges');

            if (elRooms) elRooms.innerText = `${roomsDone} / ${cyberRooms.length}`;
            if (elPct) elPct.innerText = `${pct}%`;
            if (elBadges) elBadges.innerText = `${roomsDone} / ${cyberRooms.length}`;
        }, 600);
    });
})();
