const cyberRooms = [
    {
        id: "linux-recon-101",
        icon: "🐧",
        badgeName: "Network Scout",
        title: "Network & Linux Reconnaissance",
        difficulty: "Easy",
        xp: 150,
        targetIp: "10.10.45.12",
        desc: "Pelajari metodologi Information Gathering, pemindaian port layanan aktif dengan Nmap, dan enumerasi direktori tersembunyi.",
        tasks: [
            {
                id: "t1",
                title: "Task 1: Port Scanning & Service Enumeration (Nmap)",
                theory: `<b>1. Konsep Dasar Reconnaissance</b>
Dalam tahapan Penetration Testing, <i>Reconnaissance</i> (pengintaian) adalah fase paling krusial sebelum melakukan eksploitasi. Penyerang perlu mengetahui "pintu" (port jaringan) mana saja yang terbuka pada server target dan layanan (<i>service</i>) apa yang berjalan di baliknya.

<b>2. Cara Kerja Nmap (Network Mapper)</b>
Nmap bekerja dengan mengirimkan paket jaringan (seperti TCP SYN) ke ribuan port pada IP target dan menganalisis balasannya:
• <b>OPEN:</b> Port aktif menerima koneksi dan ada aplikasi yang mendengarkan (misalnya Port 80 untuk HTTP, Port 22 untuk SSH).
• <b>CLOSED:</b> Port dapat diakses tetapi tidak ada layanan yang berjalan.
• <b>FILTERED:</b> Paket diblokir oleh Firewall.

<b>3. Praktik Lab:</b>
1. Klik tombol <b>▶ Start Machine</b> di panel atas untuk menyalakan target <code>10.10.45.12</code>.
2. Buka tab <b>💻 Terminal</b> di sebelah kanan, lalu jalankan perintah:
<code>nmap 10.10.45.12</code>

<b>🛡️ Catatan Mitigasi:</b> Tutup port yang tidak digunakan dan batasi akses manajemen internal menggunakan Firewall.`,
                question: "Layanan (SERVICE) apa yang berjalan pada port 8080 di mesin target?",
                hint: "Lihat kolom SERVICE pada baris 8080/tcp di output terminal setelah menjalankan nmap.",
                answer: "http-proxy"
            },
            {
                id: "t2",
                title: "Task 2: Web Directory Brute-Forcing (Gobuster)",
                theory: `<b>1. Apa itu Directory Enumeration?</b>
Sebuah server web sering kali memiliki halaman atau folder administratif yang tidak ditautkan di menu utama (misalnya <code>/admin</code> atau <code>/backup</code>). Folder ini tetap bisa diakses jika seseorang menebak alamat URL-nya dengan tepat.

<b>2. Bagaimana Gobuster Bekerja?</b>
Tools seperti <b>Gobuster</b> menggunakan daftar kata (<i>wordlist</i>) berisi ribuan nama folder umum, lalu mengirimkan permintaan HTTP secara otomatis ke target:
• <code>http://target/login</code> -> Status <b>404 Not Found</b> (Tidak ada)
• <code>http://target/rahasia</code> -> Status <b>200 OK</b> (Ditemukan dan bisa dibuka!)

<b>3. Praktik Lab:</b>
Jalankan pemindaian direktori pada IP target menggunakan perintah:
<code>gobuster 10.10.45.12</code>

<b>🛡️ Catatan Mitigasi:</b> Nonaktifkan fitur <i>Directory Listing</i> pada server web dan jangan simpan file cadangan di folder publik.`,
                question: "Apa nama direktori rahasia berstatus 200 OK yang berhasil ditemukan?",
                hint: "Tulis nama path lengkap yang diawali tanda garis miring /.",
                answer: "/secret-backup"
            },
            {
                id: "t3",
                title: "Task 3: Mengambil Data Target dengan cURL",
                theory: `<b>1. Interaksi HTTP via Command Line</b>
Perintah <code>curl</code> (Client URL) memungkinkan pentester mengirim HTTP Request dan membaca isi respons mentah dari server secara cepat langsung melalui terminal tanpa membuka browser grafis.

<b>2. Praktik Lab:</b>
Ambil isi file <code>flag.txt</code> di dalam folder rahasia yang baru ditemukan dengan perintah:
<code>curl 10.10.45.12/secret-backup/flag.txt</code>`,
                question: "Masukkan Flag lengkap yang tertulis di dalam file tersebut:",
                hint: "Salin seluruh teks berformat THM{...} yang muncul di layar terminal.",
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
        desc: "Pahami anatomi database relasional, bagaimana manipulasi kueri SQL membobol sistem login, dan cara mengamankannya.",
        tasks: [
            {
                id: "s1",
                title: "Task 1: Anatomi Kueri SQL & Logika Boolean",
                theory: `<b>1. Mengapa SQL Injection Terjadi?</b>
SQL Injection (SQLi) muncul ketika aplikasi web menggabungkan input pengguna secara mentah ke dalam perintah SQL tanpa pemisahan antara <b>perintah program</b> dan <b>data</b>.

<b>2. Contoh Kode Rentan di Sisi Server:</b>
<code>SELECT * FROM users WHERE username = '$input_user' AND password = '$input_pass';</code>

Jika pengguna mengetik <code>admin' OR '1'='1</code> pada kolom username, kueri berubah menjadi:
<code>SELECT * FROM users WHERE username = 'admin' OR '1'='1' AND password = '...';</code>

<b>3. Mengapa Tembus?</b>
Tanda kutip tunggal (<code>'</code>) menutup string lebih awal, dan pernyataan <code>'1'='1'</code> selalu bernilai <b>TRUE (Benar)</b> sehingga pengecekan password diabaikan.

<b>🛡️ Catatan Mitigasi:</b> Gunakan <b>Prepared Statements (Parameterized Queries)</b> agar database memperlakukan input pengguna murni sebagai teks biasa.`,
                question: "Operator logika SQL apa yang digunakan agar kondisi kueri selalu bernilai TRUE meskipun password salah?",
                hint: "Terdiri dari 2 huruf kapital.",
                answer: "OR"
            },
            {
                id: "s2",
                title: "Task 2: Eksploitasi Login Target (Browser & SQLMap)",
                theory: `<b>1. Pengujian Manual vs Otomatis</b>
                Anda bisa menguji celah SQL Injection dengan dua cara:
                • <b>Cara Manual (Mini-Browser):</b> Nyalakan mesin target, buka tab <b>🌐 Web Browser</b> di kanan, akses <code>http://10.10.88.104</code>, lalu masukkan payload <code>admin' OR '1'='1</code> pada kolom Username.
                • <b>Cara Otomatis (Terminal):</b> Gunakan perintah <code>sqlmap 10.10.88.104</code> di tab <b>💻 Terminal</b>.

                <b>2. Praktik Lab:</b>
                Pilih salah satu metode di atas untuk membobol akun administrator target dan mengambil Flag-nya.`,
                question: "Masukkan Flag administrator yang berhasil diekstrak:",
                hint: "Format jawaban: THM{...}",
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
        desc: "Pelajari cara kerja DOM browser, jenis-jenis serangan XSS, dan teknik pencurian sesi cookie pengguna.",
        tasks: [
            {
                id: "x1",
                title: "Task 1: Mekanisme Cross-Site Scripting (XSS)",
                theory: `<b>1. Apa itu XSS?</b>
Cross-Site Scripting (XSS) adalah kerentanan di mana penyerang menyisipkan kode JavaScript berbahaya ke dalam halaman web yang dilihat pengguna lain. Berbeda dengan SQL Injection yang menyerang database server, <b>XSS menyerang browser korban</b>.

<b>2. Tiga Jenis Utama XSS:</b>
• <b>Reflected XSS:</b> Payload dikirim lewat URL atau form pencarian dan langsung dipantulkan kembali oleh server tanpa filter.
• <b>Stored XSS:</b> Payload disimpan permanen di database (misalnya kolom komentar) dan tereksekusi setiap kali halaman dibuka.
• <b>DOM-Based XSS:</b> Kerentanan terjadi sepenuhnya di sisi JavaScript browser (misalnya pemakaian <code>innerHTML</code> yang tidak aman).

<b>3. Dampak Serangan:</b>
Penyerang dapat membaca <code>document.cookie</code> korban untuk membajak sesi login tanpa perlu mengetahui password.

<b>🛡️ Catatan Mitigasi:</b> Lakukan <i>Output Encoding</i> (mengubah <code>&lt;</code> menjadi <code>&amp;lt;</code>) dan aktifkan flag <code>HttpOnly</code> pada Cookie sensitif.`,
                question: "Tag HTML standar apa yang paling umum digunakan untuk menyisipkan blok kode JavaScript?",
                hint: "Tulis nama tag-nya saja tanpa tanda kurung sudut (6 huruf).",
                answer: "script"
            },
            {
                id: "x2",
                title: "Task 2: Eksploitasi Pencarian & Pencurian Cookie Admin",
                theory: `<b>1. Simulasi Pencurian Sesi</b>
Pada server target <code>10.10.92.15</code>, fitur pencarian artikel langsung menampilkan kembali kata kunci pengguna ke dalam HTML tanpa penyaringan.

<b>2. Praktik Lab:</b>
1. Pastikan <b>Target Machine</b> sudah menyala.
2. Buka tab <b>🌐 Web Browser</b> di panel kanan dan akses <code>http://10.10.92.15</code>.
3. Masukkan payload XSS seperti <code>&lt;img src=x onerror=alert(1)&gt;</code> pada kotak pencarian lalu klik <b>Cari</b> (atau jalankan <code>xss-probe 10.10.92.15</code> di Terminal).`,
                question: "Masukkan Flag yang tertanam di dalam cookie sesi admin:",
                hint: "Format jawaban: THM{...}",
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
        desc: "Bedah struktur kriptografi JSON Web Token (JWT) dan eksploitasi kelemahan verifikasi tanda tangan digital.",
        tasks: [
            {
                id: "j1",
                title: "Task 1: Membedah Struktur JSON Web Token (JWT)",
                theory: `<b>1. Bagaimana Autentikasi Modern Bekerja?</b>
Aplikasi API modern sering memakai <b>JWT</b> untuk mengenali identitas pengguna setelah login. Token JWT terdiri dari 3 bagian yang di-encode Base64Url dan dipisahkan titik (<code>.</code>):
<code>HEADER.PAYLOAD.SIGNATURE</code>

• <b>Header:</b> Berisi tipe token dan algoritma kriptografi, contoh: <code>{"alg":"HS256","typ":"JWT"}</code>.
• <b>Payload:</b> Berisi data klaim pengguna, contoh: <code>{"user":"guest","role":"user"}</code>. Bagian ini hanya di-encode Base64, <b>bukan dienkripsi</b>, sehingga siapa saja bisa membacanya!
• <b>Signature:</b> Tanda tangan kriptografi yang dibuat server memakai <i>Secret Key</i> rahasia untuk memastikan isi token tidak diubah.

<b>2. Celah Algoritma "none":</b>
Jika pustaka JWT menerima nilai <code>"alg": "none"</code> pada Header, server melewati verifikasi tanda tangan dan langsung mempercayai Payload yang sudah dimanipulasi menjadi <code>"role": "admin"</code>.

<b>🛡️ Catatan Mitigasi:</b> Tetapkan daftar putih (<i>whitelist</i>) algoritma yang diizinkan di server (misalnya hanya <code>HS256</code>) dan tolak algoritma <code>none</code>.`,
                question: "Apa nama algoritma pada header JWT yang menonaktifkan verifikasi tanda tangan (signature)?",
                hint: "4 huruf kecil dalam bahasa Inggris.",
                answer: "none"
            },
            {
                id: "j2",
                title: "Task 2: Pemalsuan Token Admin (JWT Exploit)",
                theory: `<b>1. Praktik Lab:</b>
Server target <code>10.10.112.77</code> rentan terhadap manipulasi header JWT.

1. Pastikan mesin target sudah aktif.
2. Buka tab <b>💻 Terminal</b> dan jalankan perintah:
<code>jwt-crack 10.10.112.77</code>
3. Perhatikan bagaimana sistem memalsukan header token dan mengambil alih sesi administrator.`,
                question: "Masukkan Root Flag yang muncul di output terminal:",
                hint: "Format jawaban: THM{...}",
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
        desc: "Pelajari cara meningkatkan hak akses dari pengguna biasa (www-data) menjadi root melalui misconfiguration SUID dan Sudo.",
        tasks: [
            {
                id: "p1",
                title: "Task 1: Enumerasi Hak Akses Sudo & SUID",
                theory: `<b>1. Apa itu Privilege Escalation?</b>
Setelah berhasil masuk ke server melalui celah web (misalnya RCE atau File Upload), penyerang umumnya hanya mendapatkan akses pengguna terbatas seperti <code>www-data</code>. Tahap <i>Privilege Escalation</i> bertujuan menaikkan hak akses tersebut menjadi administrator tertinggi sistem Linux (<b>root</b>).

<b>2. Vektor Umum di Linux:</b>
• <b>Sudo Misconfiguration:</b> Administrator memberikan izin <code>NOPASSWD</code> pada perintah tertentu (seperti <code>vim</code>, <code>find</code>, atau <code>python</code>) yang dapat disalahgunakan untuk membuka shell root.
• <b>SUID Binaries:</b> File program dengan izin khusus (<code>chmod u+s</code>) yang berjalan dengan hak akses pemilik file (biasanya <i>root</i>), bukan pengguna yang menjalankannya.

<b>🛡️ Catatan Mitigasi:</b> Terapkan prinsip <i>Least Privilege</i>, hindari pemberian <code>NOPASSWD</code> pada perintah interaktif, dan audit file SUID secara berkala.`,
                question: "Perintah Linux apa yang digunakan untuk melihat daftar izin sudo milik pengguna saat ini?",
                hint: "Gunakan flag -l setelah kata sudo.",
                answer: "sudo -l"
            },
            {
                id: "p2",
                title: "Task 2: Eksploitasi SUID Binary & Akses Root",
                theory: `<b>1. Praktik Lab:</b>
Pada server target <code>10.10.201.88</code>, terdapat binary sistem yang memiliki bit SUID aktif secara tidak aman.

1. Pastikan <b>Target Machine</b> sudah menyala.
2. Buka tab <b>💻 Terminal</b> di sebelah kanan dan jalankan perintah:
<code>privesc-check 10.10.201.88</code>
3. Amati hasil pemindaian SUID dan pembacaan file <code>/root/root.txt</code>.`,
                question: "Masukkan Root Flag yang ditemukan dari direktori /root/root.txt:",
                hint: "Format jawaban: THM{...}",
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
        desc: "Pahami perbedaan fundamental antara Encoding, Enkripsi, dan Hashing serta teknik memecahkan hash password yang lemah.",
        tasks: [
            {
                id: "c1",
                title: "Task 1: Perbedaan Encoding, Enkripsi & Hashing",
                theory: `<b>1. Tiga Konsep yang Sering Tertukar:</b>
• <b>Encoding (Contoh: Base64, Hex):</b> Mengubah format data agar aman dikirim lewat jaringan (misalnya mengubah karakter biner menjadi huruf ASCII). <b>Bukan untuk keamanan</b> karena tidak memakai kunci rahasia dan siapa saja bisa mengembalikannya (<i>decode</i>).
• <b>Encryption (Contoh: AES, RSA):</b> Mengacak data memakai kunci rahasia (<i>Key</i>) sehingga hanya pemilik kunci yang bisa mendekripsinya kembali.
• <b>Hashing (Contoh: MD5, SHA-256, bcrypt):</b> Fungsi satu arah (<i>one-way</i>) yang menghasilkan sidik jari unik berukuran tetap. Hash tidak bisa di-decode secara matematis, melainkan diuji dengan mencocokkan wordlist (<i>Cracking</i>).

<b>2. Praktik Lab:</b>
Uji pembalikan string Base64 menggunakan perintah berikut di <b>💻 Terminal</b>:
<code>base64 -d Q1lCRVJfUEFUSA==</code>`,
                question: "Apa hasil teks asli dari string Base64 Q1lCRVJfUEFUSA== ?",
                hint: "Jalankan perintah base64 -d di terminal kanan dan salin teks hasilnya.",
                answer: "CYBER_PATH"
            },
            {
                id: "c2",
                title: "Task 2: Dictionary Attack & Hash Cracking",
                theory: `<b>1. Mengapa MD5 Tidak Lagi Aman untuk Password?</b>
Algoritma hash lama seperti <b>MD5</b> dan <b>SHA-1</b> bekerja terlalu cepat dan tidak memiliki perlindungan <i>salt</i> bawaan. Penyerang dapat mencocokkan jutaan kata sandi populer dari daftar kata (seperti <code>rockyou.txt</code>) dalam hitungan detik.

<b>2. Praktik Lab:</b>
1. Pastikan mesin target <code>10.10.60.33</code> sudah menyala.
2. Jalankan perintah berikut di <b>💻 Terminal</b> untuk memecahkan hash MD5 administrator:
<code>hashcat 10.10.60.33</code>

<b>🛡️ Catatan Mitigasi:</b> Selalu gunakan algoritma hashing modern yang lambat dan memiliki <i>salt</i> otomatis seperti <b>bcrypt</b> atau <b>Argon2id</b> untuk menyimpan password pengguna.`,
                question: "Masukkan Flag yang ditemukan setelah hash administrator berhasil dipecahkan:",
                hint: "Format jawaban: THM{...}",
                answer: "THM{cr4ck1ng_w34k_h4sh3s_2026}"
            }
        ]
    },
        {
        id: "ad-kerberoasting",
        icon: "🏢",
        badgeName: "Domain Dominator",
        title: "Active Directory: Kerberoasting",
        difficulty: "Hard",
        xp: 500,
        targetIp: "10.10.250.10",
        desc: "Pelajari arsitektur autentikasi Kerberos pada Windows Active Directory, ekstraksi tiket TGS, dan eskalasi ke Domain Admin.",
        tasks: [
            {
                id: "ad1",
                title: "Task 1: Arsitektur Kerberos & Service Principal Name (SPN)",
                theory: `<b>1. Apa itu Active Directory & Kerberos?</b>
Dalam jaringan perusahaan berskala besar, <b>Windows Active Directory (AD)</b> digunakan untuk mengelola ribuan komputer dan akun pengguna secara terpusat. Protokol autentikasi default yang digunakan AD adalah <b>Kerberos</b>, yang bekerja memakai sistem "tiket" kriptografi agar pengguna tidak perlu mengirim password berulang kali lewat jaringan.

<b>2. Bagaimana Serangan Kerberoasting Bekerja?</b>
• Setiap layanan di jaringan perusahaan (seperti database MSSQL atau IIS Web Server) didaftarkan pada akun khusus menggunakan atribut <b>SPN (Service Principal Name)</b>.
• Pengguna biasa (<i>Domain User</i>) yang sudah masuk ke jaringan dapat meminta tiket layanan (<b>TGS — Ticket Granting Service</b>) untuk SPN mana pun ke Domain Controller.
• Bagian tiket TGS tersebut dienkripsi menggunakan hash password milik akun layanan terkait. Penyerang dapat mengekstrak tiket TGS ini ke komputernya dan melakukan <i>offline password cracking</i> tanpa memicu alarm penguncian akun (<i>account lockout</i>).

<b>🛡️ Catatan Mitigasi:</b> Gunakan password akun layanan yang sangat panjang (minimal 25 karakter acak) atau gunakan <b>Group Managed Service Accounts (gMSA)</b> yang otomatis mengganti password-nya secara berkala.`,
                question: "Jenis tiket Kerberos apa yang diminta penyerang untuk diekstrak dan di-crack secara offline?",
                hint: "Singkatan 3 huruf kapital (Ticket Granting Service).",
                answer: "TGS"
            },
            {
                id: "ad2",
                title: "Task 2: Ekstraksi Tiket TGS & Kompromi Domain Admin",
                theory: `<b>1. Praktik Lab:</b>
Pada jaringan target <code>10.10.250.10</code>, terdapat akun layanan database <code>MSSQLSvc/dc01.corp.local</code> yang menggunakan kata sandi lemah.

1. Pastikan <b>Target Machine</b> sudah menyala.
2. Buka tab <b>💻 Terminal</b> di sebelah kanan dan jalankan simulasi ekstraksi tiket:
<code>kerberoast 10.10.250.10</code>
3. Perhatikan proses permintaan tiket TGS dan hasil pembacaan flag Domain Admin.`,
                question: "Masukkan Domain Admin Flag yang muncul pada output terminal:",
                hint: "Format jawaban: THM{...}",
                answer: "THM{k3rb3r04st1ng_d0m41n_4dm1n}"
            }
        ]
    },
    {
        id: "buffer-overflow-101",
        icon: "💥",
        badgeName: "Memory Wrecker",
        title: "Binary Exploitation: Buffer Overflow",
        difficulty: "Hard",
        xp: 550,
        targetIp: "10.10.255.99",
        desc: "Bedah cara kerja memori Stack pada arsitektur x86, penimpaan register EIP, dan eksekusi shellcode pada program C yang rentan.",
        tasks: [
            {
                id: "bof1",
                title: "Task 1: Anatomi Memori Stack & Register EIP",
                theory: `<b>1. Mengapa Buffer Overflow Terjadi?</b>
Bahasa pemrograman tingkat rendah seperti <b>C dan C++</b> memberikan kontrol penuh atas manajemen memori kepada programmer. Jika program mengalokasikan ruang memori (<i>buffer</i>) berukuran 64 byte, lalu menyalin input pengguna sepanjang 500 byte menggunakan fungsi tidak aman seperti <code>strcpy()</code> atau <code>gets()</code> tanpa memeriksa batas panjangnya, sisa data akan meluap (<i>overflow</i>) dan menimpa data lain di dalam memori <b>Stack</b>.

<b>2. Membajak Alur Program (EIP Overwrite):</b>
Di dalam Stack, tersimpan alamat memori kembalian (<i>Return Address</i>) yang memberi tahu CPU ke mana harus melompat setelah sebuah fungsi selesai dijalankan.
• Ketika buffer meluap, penyerang dapat menimpa <i>Return Address</i> tersebut sehingga masuk ke register <b>EIP (Extended Instruction Pointer)</b> pada arsitektur x86.
• Dengan mengarahkan EIP ke alamat memori tempat <i>shellcode</i> berada (sering dibantu instruksi <code>JMP ESP</code> dan <i>NOP Sled</i> <code>\\x90</code>), penyerang mengambil alih kendali penuh atas program.

<b>🛡️ Catatan Mitigasi:</b> Gunakan fungsi aman yang membatasi ukuran memori seperti <code>strncpy()</code> atau <code>fgets()</code>, serta aktifkan proteksi kompilator modern seperti <b>ASLR</b>, <b>DEP/NX</b>, dan <b>Stack Canaries</b>.`,
                question: "Register x86 mana yang menyimpan alamat memori instruksi berikutnya yang akan dieksekusi oleh CPU?",
                hint: "3 huruf kapital (Extended Instruction Pointer).",
                answer: "EIP"
            },
            {
                id: "bof2",
                title: "Task 2: Eksploitasi Binary Target & Root Shell",
                theory: `<b>1. Praktik Lab:</b>
Layanan jaringan pada server target <code>10.10.255.99</code> berjalan dengan hak akses root dan memiliki celah Stack Buffer Overflow pada penerimaan paket input.

1. Pastikan <b>Target Machine</b> sudah menyala.
2. Buka tab <b>💻 Terminal</b> di sebelah kanan dan kirimkan payload eksploitasi:
<code>bof-exploit 10.10.255.99</code>
3. Amati bagaimana penimpaan register EIP memunculkan akses shell dan membaca Root Flag.`,
                question: "Masukkan Root Flag yang muncul setelah eksploitasi berhasil:",
                hint: "Format jawaban: THM{...}",
                answer: "THM{buff3r_0v3rfl0w_31p_c0ntr0l}"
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
    },
        {
        id: "path-redteam-ops",
        tag: "ADVANCED • LEVEL 4",
        title: "Red Team & Enterprise Exploitation",
        desc: "Jalur tingkat lanjut untuk menembus jaringan perusahaan Active Directory dan eksploitasi memori biner.",
        roomIds: ["linux-privesc", "ad-kerberoasting", "buffer-overflow-101"]
    }
];

module.exports = { cyberRooms, learningPaths };