let machineRunning = false;
let timerInterval = null;
let secondsLeft = 3600;

function toggleTargetMachine() {
    if (machineRunning) {
        stopTargetMachine();
    } else {
        machineRunning = true;
        secondsLeft = 3600;
        const btn = document.getElementById('startMachineBtn');
        btn.innerText = '■ Terminate';
        btn.classList.add('running');

        document.getElementById('machineStatusText').innerText = 'ACTIVE IP: ' + activeRoom.targetIp;
        const timerEl = document.getElementById('machineTimer');
        timerEl.classList.remove('hidden');

        timerInterval = setInterval(function() {
            secondsLeft--;
            const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
            const s = String(secondsLeft % 60).padStart(2, '0');
            timerEl.innerText = m + ':' + s;
            if (secondsLeft <= 0) stopTargetMachine();
        }, 1000);
    }
}

function stopTargetMachine() {
    machineRunning = false;
    clearInterval(timerInterval);
    const btn = document.getElementById('startMachineBtn');
    if (btn) {
        btn.innerText = '▶ Start Machine';
        btn.classList.remove('running');
    }
    const statusEl = document.getElementById('machineStatusText');
    if (statusEl) statusEl.innerText = 'Offline — Klik Start Machine untuk deploy target';
    const timerEl = document.getElementById('machineTimer');
    if (timerEl) timerEl.classList.add('hidden');
}

function setupTerminal() {
    const input = document.getElementById('attackBoxInput');
    const output = document.getElementById('attackBoxOutput');
    if (!input || !output) return;

    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const cmd = input.value.trim();
            if (!cmd) return;
            output.textContent += '\n\nroot@attackbox:~# ' + cmd + '\n';
            input.value = '';
            output.textContent += runAttackBoxCommand(cmd);
            output.scrollTop = output.scrollHeight;
        }
    });
}

function runAttackBoxCommand(cmd) {
    const lower = cmd.toLowerCase();
    const targetIp = activeRoom ? activeRoom.targetIp : '10.10.45.12';

    if (lower === 'help') {
        return "Perintah AttackBox:\n  • nmap <IP>         : Scan port aktif pada Target Machine\n  • gobuster <IP>     : Cari direktori web tersembunyi\n  • curl <URL>        : Ambil isi file dari target\n  • sqlmap <IP>       : Uji otomatis SQL Injection\n  • xss-probe <IP>    : Simulasi pencurian cookie XSS\n  • jwt-crack <IP>    : Uji manipulasi token JWT\n  • privesc-check <IP>: Cek celah SUID & root escalation\n  • hashcat <IP>      : Pecahkan hash password target\n  • base64 -d <teks>  : Decode teks Base64\n  • clear             : Bersihkan layar";
    }
    if (lower === 'clear') {
        document.getElementById('attackBoxOutput').textContent = '';
        return 'Terminal dibersihkan.';
    }
    if (lower.startsWith('base64 -d ')) {
        try {
            return 'Decoded Output: ' + atob(cmd.substring(10).trim());
        } catch (err) {
            return '[!] Error: String Base64 tidak valid.';
        }
    }
    if (!machineRunning) {
        return "[!] Error: Target Machine belum menyala! Klik tombol '▶ Start Machine' di panel kiri terlebih dahulu.";
    }
    if (!cmd.includes(targetIp)) {
        return '[!] Host unreachable. Pastikan Anda menargetkan IP aktif room ini: ' + targetIp;
    }

    if (lower.startsWith('nmap')) {
        return 'Starting Nmap 7.95 scan on ' + targetIp + '...\nPORT     STATE SERVICE\n22/tcp   open  ssh\n80/tcp   open  http\n8080/tcp open  http-proxy';
    }
    if (lower.startsWith('gobuster')) {
        return 'Gobuster v3.6 Directory Scan on http://' + targetIp + '\n==============================================\n/index.html           (Status: 200)\n/assets               (Status: 301)\n/secret-backup        (Status: 200) [!] Direktori sensitif ditemukan!';
    }
    if (lower.startsWith('curl') && lower.includes('/secret-backup/flag.txt')) {
        return 'HTTP/1.1 200 OK\nContent-Type: text/plain\n\nTHM{n3tw0rk_r3c0n_m4st3r_2026}';
    }
    if (lower.startsWith('sqlmap')) {
        return '[INFO] Testing SQL Injection on http://' + targetIp + '/login...\n[CRITICAL] Parameter username vulnerable to Boolean-based SQLi!\n[SUCCESS] Dumped admin flag: THM{sql_1nj3ct10n_byp4ss_d0n3}';
    }
    if (lower.startsWith('xss-probe')) {
        return '[INFO] Injecting XSS payload to ' + targetIp + '...\n[SUCCESS] Admin Cookie Captured: session=abc; flag=THM{xss_c00k1e_st34l3r_2026}';
    }
    if (lower.startsWith('jwt-crack')) {
        return '[INFO] Forging JWT token with {"alg":"none"} for ' + targetIp + '...\n[SUCCESS] Admin session accepted! Root Flag: THM{jwt_n0n3_4lg0r1thm_pwn3d}';
    }
    if (lower.startsWith('privesc-check')) {
        return '[INFO] Scanning SUID binaries on ' + targetIp + '...\n[CRITICAL] Found /usr/bin/find with SUID bit set!\n[SUCCESS] Escalated to root! Flag: THM{r00t_pr1v1l3g3_3sc4l4t10n}';
    }
    if (lower.startsWith('hashcat')) {
        return '[INFO] Cracking MD5 hash dumped from ' + targetIp + ' using rockyou.txt...\n[SUCCESS] Hash cracked! Flag: THM{cr4ck1ng_w34k_h4sh3s_2026}';
    }
    if (lower.startsWith('kerberoast')) {
        return '[INFO] Requesting TGS tickets for SPN MSSQLSvc/dc01.corp.local on ' + targetIp + '...\n[SUCCESS] TGS Hash cracked! Domain Admin Flag: THM{k3rb3r04st1ng_d0m41n_4dm1n}';
    }
    if (lower.startsWith('bof-exploit')) {
        return '[INFO] Sending 512 bytes cyclic pattern + JMP ESP + shellcode to ' + targetIp + '...\n[SUCCESS] EIP Overwritten! Root Shell Spawned. Flag: THM{buff3r_0v3rfl0w_31p_c0ntr0l}';
    }

    return 'Perintah dieksekusi ke ' + targetIp + ', tetapi tidak ada output khusus. Cek petunjuk Task di sebelah kiri.';
}
