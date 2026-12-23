(function() {
    const avatars = ['🥷', '👾', '🦊', '🐉', '🤖', '💀', '🦅', '🐺'];

    // Data pemain bot/komunitas simulasi untuk bersaing di Leaderboard
    const rivalPlayers = [
        { name: "ZeroDay_Rina", avatar: "🦊", xp: 1350, badge: "Elite Hacker" },
        { name: "KaitoSec", avatar: "🐉", xp: 1050, badge: "Senior Pentester" },
        { name: "Nadia_Root", avatar: "🥷", xp: 850, badge: "Bug Hunter" },
        { name: "BimaCyber", avatar: "🤖", xp: 550, badge: "Security Analyst" },
        { name: "Dika_Exploit", avatar: "🐺", xp: 300, badge: "Apprentice" },
        { name: "Sari_Packet", avatar: "🦅", xp: 150, badge: "Script Kiddie" }
    ];

    function getPlayerProfile() {
        return JSON.parse(localStorage.getItem('cyberpath_profile') || '{"name":"CyberCadet","avatar":"🥷"}');
    }

    function savePlayerProfile(name, avatar) {
        localStorage.setItem('cyberpath_profile', JSON.stringify({ name, avatar }));
        updateNavbarProfile();
        renderLeaderboardList();
    }

    function updateNavbarProfile() {
        const prof = getPlayerProfile();
        const badgeEl = document.getElementById('navProfileBadge');
        if (badgeEl) {
            badgeEl.innerText = `${prof.avatar} ${prof.name}`;
        }
    }

    const modalHTML = `
    <div id="leaderboardModal" class="thm-modal hidden">
        <div class="thm-modal-box">
            <div class="thm-modal-header">
                <h3>🏆 Profil Pemain &amp; Global Leaderboard</h3>
                <button class="thm-modal-close" onclick="closeLeaderboardModal()">&times;</button>
            </div>

            <!-- Pengaturan Profil Pemain -->
            <div class="profile-editor-box">
                <div style="font-size:0.78rem; color:#94a3b8; font-weight:bold; letter-spacing:0.5px; margin-bottom:10px;">EDIT PROFIL HACKER ANDA</div>
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;" id="avatarPickerRow"></div>
                
                <!-- Baris Input Nama & Tombol Simpan -->
                <div style="display:flex; gap:8px; margin-bottom:12px;">
                    <input type="text" id="playerNameInput" maxlength="18" placeholder="Masukkan Username..." style="flex:1; padding:10px 12px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-weight:bold; font-size:0.9rem;">
                    <button id="saveProfileBtn" style="background:linear-gradient(135deg, #22c55e, #16a34a); color:#052e16; border:none; padding:10px 18px; border-radius:8px; font-weight:bold; cursor:pointer; white-space:nowrap;">💾 Simpan</button>
                </div>

                <!-- Baris Reset Progres Terpisah Rapi -->
                <div style="padding-top:10px; border-top:1px solid #1e293b; display:flex; justify-content:space-between; align-items:center; gap:10px;">
                    <span style="font-size:0.8rem; color:#94a3b8;">Ulangi semua Room &amp; XP dari awal?</span>
                    <button type="button" onclick="if(confirm('Reset semua XP, Badges, dan progres Room ke 0?')){ localStorage.removeItem('cyberpath_completed'); location.reload(); }" style="background:rgba(239,68,68,0.12); color:#f87171; border:1px solid rgba(239,68,68,0.4); padding:6px 12px; border-radius:6px; font-size:0.78rem; font-weight:bold; cursor:pointer; white-space:nowrap;">🔄 Reset Progres</button>
                </div>
            </div>


            <!-- Papan Peringkat XP -->
            <div style="font-size:0.85rem; font-weight:bold; color:#38bdf8; margin:14px 0 8px 0;">PERINGKAT XP GLOBAL (TOP HACKERS)</div>
            <div id="leaderboardList" class="leaderboard-list"></div>
        </div>
    </div>
    `;

    document.addEventListener('DOMContentLoaded', function() {
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        const prof = getPlayerProfile();
        let selectedAvatar = prof.avatar;

        // Render pilihan avatar
        const pickerRow = document.getElementById('avatarPickerRow');
        avatars.forEach(av => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.innerText = av;
            btn.className = 'avatar-opt-btn' + (av === selectedAvatar ? ' selected' : '');
            btn.onclick = function() {
                selectedAvatar = av;
                document.querySelectorAll('.avatar-opt-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
            };
            pickerRow.appendChild(btn);
        });

        document.getElementById('playerNameInput').value = prof.name;
        document.getElementById('saveProfileBtn').onclick = function() {
            const newName = document.getElementById('playerNameInput').value.trim() || 'CyberCadet';
            savePlayerProfile(newName, selectedAvatar);
        };

        updateNavbarProfile();
    });

    window.openLeaderboardModal = function() {
        document.getElementById('leaderboardModal').classList.remove('hidden');
        renderLeaderboardList();
    };

    window.closeLeaderboardModal = function() {
        document.getElementById('leaderboardModal').classList.add('hidden');
    };

    function renderLeaderboardList() {
        const prof = getPlayerProfile();
        const currentXp = parseInt(document.getElementById('userXp')?.innerText || '0', 10);

        // Gabungkan pemain asli dengan daftar rival, lalu urutkan dari XP tertinggi
        const allPlayers = [
            ...rivalPlayers,
            { name: prof.name + " (Anda)", avatar: prof.avatar, xp: currentXp, isMe: true }
        ].sort((a, b) => b.xp - a.xp);

        const listEl = document.getElementById('leaderboardList');
        listEl.innerHTML = allPlayers.map((p, idx) => {
            const rankNum = idx + 1;
            const medal = rankNum === 1 ? '🥇' : rankNum === 2 ? '🥈' : rankNum === 3 ? '🥉' : `#${rankNum}`;
            return `
                <div class="lb-row ${p.isMe ? 'lb-me' : ''}">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span style="width:28px; font-weight:bold; color:#facc15;">${medal}</span>
                        <span style="font-size:1.3rem;">${p.avatar}</span>
                        <span style="font-weight:${p.isMe ? 'bold' : '600'}; color:${p.isMe ? '#4ade80' : '#f8fafc'};">${p.name}</span>
                    </div>
                    <div style="font-family:monospace; font-weight:bold; color:#38bdf8;">${p.xp} XP</div>
                </div>
            `;
        }).join('');
    }
})();
