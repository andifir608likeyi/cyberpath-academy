const cyberRooms = [
    {
        id: "linux-recon-101",
        icon: "🐧",
        badgeName: "Network Scout",
        title: "Network & Linux Reconnaissance",
        difficulty: "Easy",
        xp: 150,
        targetIp: "10.10.45.12",
        desc: "Pelajari cara memindai port layanan aktif menggunakan Nmap dan menemukan direktori tersembunyi.",
        tasks: [
            {
                id: "t1",
                title: "Task 1: Port Scanning (Nmap)",
                theory: "Langkah pertama pentester adalah memetakan layanan server target.\n1. Klik <b>Start Machine</b> di atas.\n2. Jalankan <code>nmap 10.10.45.12</code> di <b>AttackBox Terminal</b> sebelah kanan.",
                question: "Layanan apa yang berjalan pada port 8080 di mesin target?",
                hint: "Lihat kolom SERVICE di baris 8080/tcp pada hasil nmap.",
                answer: "http-proxy"
            },
            {
                id: "t2",
                title: "Task 2: Enumerasi Direktori Web",
                theory: "Gunakan perintah <code>gobuster 10.10.45.12</code> di AttackBox Terminal untuk mencari folder rahasia.",
                question: "Apa nama direktori rahasia berstatus 200 OK yang ditemukan?",
                hint: "Diawali garis miring / (contoh: /admin).",
                answer: "/secret-backup"
            },
            {
                id: "t3",
                title: "Task 3: Mengambil User Flag",
                theory: "Jalankan <code>curl 10.10.45.12/secret-backup/flag.txt</code> untuk membaca file rahasia.",
                question: "Masukkan Flag yang tertulis di dalam file tersebut:",
                hint: "Format: THM{...}",
                answer: "THM{n3tw0rk_r3c0n_m4st3r_2026}"
            }
        ]
    },
    {
        id: "web-vuln-sqli",
        icon: "💉",
        badgeName: "SQL Slayer",
        title: "Web Exploitation: SQL Injection",
        difficulty: "Easy",
        xp: 200,
        targetIp: "10.10.88.104",
        desc: "Pahami bagaimana manipulasi kueri database membobol sistem autentikasi login tanpa password.",
        tasks: [
            {
                id: "s1",
                title: "Task 1: Logika Autentikasi SQL",
                theory: "Ketika input digabung langsung ke kueri SQL, penyerang dapat menutup tanda kutip tunggal (<code>'</code>) dan menambahkan kondisi yang selalu benar.",
                question: "Operator logika SQL apa yang digunakan agar kondisi selalu bernilai TRUE?",
                hint: "2 huruf kapital (contoh: ' ... '1'='1).",
                answer: "OR"
            },
            {
                id: "s2",
                title: "Task 2: Eksploitasi Database Target",
                theory: "Nyalakan mesin target, lalu jalankan <code>sqlmap 10.10.88.104</code> di AttackBox Terminal.",
                question: "Masukkan Flag administrator yang berhasil diekstrak:",
                hint: "Jalankan sqlmap 10.10.88.104 di terminal kanan.",
                answer: "THM{sql_1nj3ct10n_byp4ss_d0n3}"
            }
        ]
    },
    {
        id: "xss-fundamentals",
        icon: "⚡",
        badgeName: "Script Injector",
        title: "Cross-Site Scripting (XSS) Labs",
        difficulty: "Easy",
        xp: 200,
        targetIp: "10.10.92.15",
        desc: "Pelajari cara menyuntikkan kode JavaScript berbahaya ke halaman web yang tidak menyaring input pengguna.",
        tasks: [
            {
                id: "x1",
                title: "Task 1: Konsep Reflected XSS",
                theory: "XSS terjadi ketika aplikasi menampilkan kembali input pengguna ke browser tanpa melakukan HTML Entity Encoding.",
                question: "Tag HTML standar apa yang paling umum digunakan untuk menjalankan kode JavaScript?",
                hint: "Tulis nama tag tanpa kurung sudut (6 huruf).",
                answer: "script"
            },
            {
                id: "x2",
                title: "Task 2: Curi Cookie Admin Target",
                theory: "Nyalakan mesin target, lalu jalankan <code>xss-probe 10.10.92.15</code> di AttackBox Terminal untuk menyimulasikan pencurian cookie sesi admin.",
                question: "Masukkan Flag yang tertanam di dalam cookie sesi admin:",
                hint: "Ketik xss-probe 10.10.92.15 di terminal kanan.",
                answer: "THM{xss_c00k1e_st34l3r_2026}"
            }
        ]
    },
    {
        id: "jwt-auth-break",
        icon: "🔑",
        badgeName: "Token Forger",
        title: "Broken Auth & JWT Tampering",
        difficulty: "Medium",
        xp: 300,
        targetIp: "10.10.112.77",
        desc: "Analisis struktur JSON Web Token (JWT) dan eksploitasi kelemahan algoritma 'none' untuk eskalasi hak akses.",
        tasks: [
            {
                id: "j1",
                title: "Task 1: Anatomi Token JWT",
                theory: "JSON Web Token terdiri dari 3 bagian dipisah titik (<code>.</code>): Header, Payload, dan Signature.",
                question: "Apa nama algoritma header JWT yang menonaktifkan verifikasi tanda tangan?",
                hint: "4 huruf kecil dalam bahasa Inggris.",
                answer: "none"
            },
            {
                id: "j2",
                title: "Task 2: Ambil Root Flag via JWT Exploit",
                theory: "Jalankan <code>jwt-crack 10.10.112.77</code> di AttackBox Terminal untuk memalsukan token admin.",
                question: "Masukkan Root Flag yang muncul di terminal:",
                hint: "Ketik jwt-crack 10.10.112.77 di terminal kanan.",
                answer: "THM{jwt_n0n3_4lg0r1thm_pwn3d}"
            }
        ]
    },
    {
        id: "linux-privesc",
        icon: "👑",
        badgeName: "Root Conqueror",
        title: "Linux Privilege Escalation",
        difficulty: "Medium",
        xp: 350,
        targetIp: "10.10.201.88",
        desc: "Tingkatkan hak akses dari user biasa (www-data) menjadi root dengan memanfaatkan misconfiguration SUID/Sudo.",
        tasks: [
            {
                id: "p1",
                title: "Task 1: Cek Hak Akses Sudo",
                theory: "Setelah masuk sebagai user biasa, langkah pertama Privilege Escalation adalah memeriksa perintah apa saja yang bisa dijalankan sebagai root tanpa password.",
                question: "Perintah Linux apa yang digunakan untuk melihat daftar izin sudo milik user saat ini?",
                hint: "Gunakan flag -l setelah kata sudo.",
                answer: "sudo -l"
            },
            {
                id: "p2",
                title: "Task 2: Eksploitasi SUID Binary",
                theory: "Nyalakan mesin target dan jalankan <code>privesc-check 10.10.201.88</code> di AttackBox Terminal untuk mencari celah SUID dan membaca /root/root.txt.",
                question: "Masukkan Root Flag dari direktori /root/root.txt:",
                hint: "Ketik privesc-check 10.10.201.88 di terminal kanan.",
                answer: "THM{r00t_pr1v1l3g3_3sc4l4t10n}"
            }
        ]
    },
    {
        id: "crypto-basics",
        icon: "🔐",
        badgeName: "Cipher Breaker",
        title: "Cryptography & Hash Cracking",
        difficulty: "Easy",
        xp: 150,
        targetIp: "10.10.60.33",
        desc: "Pahami perbedaan Encoding (Base64) dan Hashing (MD5/SHA256) serta cara memecahkan hash lemah.",
        tasks: [
            {
                id: "c1",
                title: "Task 1: Decode Base64",
                theory: "Base64 bukanlah enkripsi, melainkan skema encoding yang bisa dikembalikan ke teks asli siapa saja.\nGunakan perintah <code>base64 -d Q1lCRVJfUEFUSA==</code> di AttackBox Terminal.",
                question: "Apa hasil teks asli dari string Base64 Q1lCRVJfUEFUSA== ?",
                hint: "Jalankan perintah base64 -d di terminal kanan.",
                answer: "CYBER_PATH"
            },
            {
                id: "c2",
                title: "Task 2: Crack Hash Password Target",
                theory: "Nyalakan mesin target dan jalankan <code>hashcat 10.10.60.33</code> di AttackBox Terminal untuk memecahkan hash MD5 administrator.",
                question: "Masukkan Flag yang ditemukan setelah hash berhasil dipecahkan:",
                hint: "Ketik hashcat 10.10.60.33 di terminal kanan.",
                answer: "THM{cr4ck1ng_w34k_h4sh3s_2026}"
            }
        ]
    }
];

const learningPaths = [
    {
        id: "path-presec",
        tag: "PEMULA • LEVEL 1",
        title: "Pre-Security & Recon Fundamentals",
        desc: "Kuasai dasar jaringan Linux, pemindaian port Nmap, dan pemahaman dasar kriptografi sebelum menyerang sistem.",
        roomIds: ["linux-recon-101", "crypto-basics"]
    },
    {
        id: "path-web",
        tag: "WEB SECURITY • LEVEL 2",
        title: "Web Application Penetration Tester",
        desc: "Pelajari kerentanan aplikasi web paling berbahaya (OWASP Top 10) mulai dari SQL Injection, XSS, hingga manipulasi JWT.",
        roomIds: ["web-vuln-sqli", "xss-fundamentals", "jwt-auth-break"]
    },
    {
        id: "path-jr-pentester",
        tag: "KARIR • LEVEL 3",
        title: "Jr Penetration Tester Career Path",
        desc: "Jalur komprehensif dari tahap awal reconnaissance hingga mendapatkan akses tertinggi (root) di server Linux.",
        roomIds: ["linux-recon-101", "web-vuln-sqli", "linux-privesc"]
    }
];
