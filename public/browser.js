function switchAttackTab(mode) {
    const termView = document.getElementById('attackTermView');
    const webView = document.getElementById('attackBrowserView');
    const btnTerm = document.getElementById('btnTabTerm');
    const btnWeb = document.getElementById('btnTabWeb');

    if (mode === 'term') {
        termView.classList.remove('hidden');
        webView.classList.add('hidden');
        btnTerm.classList.add('active');
        btnWeb.classList.remove('active');
    } else {
        termView.classList.add('hidden');
        webView.classList.remove('hidden');
        btnTerm.classList.remove('active');
        btnWeb.classList.add('active');

        // Otomatis isi URL bar dengan IP room aktif jika mesin menyala
        const urlInput = document.getElementById('miniBrowserUrl');
        if (activeRoom && urlInput && !urlInput.value) {
            urlInput.value = 'http://' + activeRoom.targetIp;
        }
    }
}

function loadMiniBrowserUrl() {
    const rawUrl = document.getElementById('miniBrowserUrl').value.trim();
    const screen = document.getElementById('miniBrowserScreen');

    if (!machineRunning) {
        screen.innerHTML = `
            <div style="text-align:center; padding:40px 20px; color:#f87171;">
                <h3>⚠️ ERR_CONNECTION_REFUSED</h3>
                <p style="font-size:0.88rem; color:#94a3b8;">Target Machine masih Offline. Klik tombol <b>▶ Start Machine</b> di panel kiri terlebih dahulu.</p>
            </div>
        `;
        return;
    }

    const targetIp = activeRoom ? activeRoom.targetIp : '';
    if (!rawUrl.includes(targetIp)) {
        screen.innerHTML = `
            <div style="text-align:center; padding:40px 20px; color:#facc15;">
                <h3>🔍 404 Host Not Found</h3>
                <p style="font-size:0.88rem; color:#94a3b8;">Alamat tidak ditemukan. Coba akses IP target aktif: <code>http://${targetIp}</code></p>
            </div>
        `;
        return;
    }

    // Tampilkan halaman web target sesuai jenis Room yang sedang dibuka
    if (activeRoom.id === 'web-vuln-sqli') {
        screen.innerHTML = `
            <div style="max-width:340px; margin:20px auto; background:#1e293b; padding:20px; border-radius:8px; border:1px solid #334155;">
                <h3 style="margin-bottom:6px; color:#38bdf8;">🔐 Portal Admin Corp</h3>
                <p style="font-size:0.8rem; color:#94a3b8; margin-bottom:14px;">Silakan login untuk mengakses database internal.</p>
                <input type="text" id="simLoginUser" placeholder="Username (coba payload SQLi)" style="width:100%; padding:8px; margin-bottom:10px; border-radius:5px; border:1px solid #475569; background:#0f172a; color:#fff;">
                <input type="password" id="simLoginPass" placeholder="Password" style="width:100%; padding:8px; margin-bottom:12px; border-radius:5px; border:1px solid #475569; background:#0f172a; color:#fff;">
                <button onclick="testSimLogin()" style="width:100%; background:#22c55e; color:#052e16; border:none; padding:9px; border-radius:5px; font-weight:bold; cursor:pointer;">Login</button>
                <div id="simLoginResult" style="margin-top:12px; font-size:0.82rem;"></div>
            </div>
        `;
    } else if (activeRoom.id === 'xss-fundamentals') {
        screen.innerHTML = `
            <div style="max-width:380px; margin:20px auto; background:#1e293b; padding:20px; border-radius:8px; border:1px solid #334155;">
                <h3 style="margin-bottom:6px; color:#f472b6;">🔎 Pencarian Artikel Internal</h3>
                <p style="font-size:0.8rem; color:#94a3b8; margin-bottom:14px;">Input pencarian ditampilkan langsung tanpa filter.</p>
                <div style="display:flex; gap:8px;">
                    <input type="text" id="simXssInput" placeholder="Ketik kata kunci atau <script>alert(1)<\/script>" style="flex:1; padding:8px; border-radius:5px; border:1px solid #475569; background:#0f172a; color:#fff;">
                    <button onclick="testSimXss()" style="background:#38bdf8; color:#082f49; border:none; padding:8px 14px; border-radius:5px; font-weight:bold; cursor:pointer;">Cari</button>
                </div>
                <div id="simXssResult" style="margin-top:14px; font-size:0.85rem; color:#e2e8f0;"></div>
            </div>
        `;
    } else {
        screen.innerHTML = `
            <div style="padding:20px;">
                <div style="background:#1e293b; padding:16px; border-radius:8px; border:1px solid #334155;">
                    <h3 style="color:#4ade80; margin-bottom:8px;">🌐 Target Web Server (${targetIp})</h3>
                    <p style="font-size:0.86rem; color:#cbd5e1; margin-bottom:10px;">Status: <b>200 OK</b> — Nginx/1.24.0</p>
                    <p style="font-size:0.82rem; color:#94a3b8;">Halaman indeks default terdeteksi. Gunakan tab <b>💻 Terminal</b> untuk pemindaian lanjutan (Nmap/Gobuster/Exploit) pada room ini.</p>
                </div>
            </div>
        `;
    }
}

function testSimLogin() {
    const user = document.getElementById('simLoginUser').value;
    const resBox = document.getElementById('simLoginResult');
    if (/'\s*or\s*'1'\s*=\s*'1/i.test(user) || /admin'\s*--/i.test(user)) {
        resBox.innerHTML = `<div style="background:rgba(34,197,94,0.15); border:1px solid #22c55e; color:#4ade80; padding:10px; border-radius:6px;">
            ✅ <b>Login Bypassed!</b><br>Selamat datang Admin!<br>Flag: <code>THM{sql_1nj3ct10n_byp4ss_d0n3}</code>
        </div>`;
    } else {
        resBox.innerHTML = `<div style="color:#f87171;">❌ Login gagal! Kueri: <code>SELECT * FROM users WHERE user='${user.replace(/</g, '&lt;')}'</code></div>`;
    }
}

function testSimXss() {
    const q = document.getElementById('simXssInput').value;
    const resBox = document.getElementById('simXssResult');
    if (/<(script|img|svg)[^>]*>/i.test(q)) {
        resBox.innerHTML = `<div style="background:rgba(244,114,182,0.15); border:1px solid #f472b6; color:#f9a8d4; padding:10px; border-radius:6px;">
            ⚡ <b>XSS Alert Triggered!</b><br>Cookie Sesi Admin berhasil dicuri:<br><code>THM{xss_c00k1e_st34l3r_2026}</code>
        </div>`;
    } else {
        resBox.innerHTML = `Hasil pencarian untuk: <b>${q.replace(/</g, '&lt;')}</b> (Tidak ditemukan).`;
    }
}
