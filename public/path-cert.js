function downloadPathCertificate(pathTitle) {
    const prof = JSON.parse(localStorage.getItem('cyberpath_profile') || '{"name":"CyberCadet"}');
    const participantName = prof.name || 'CyberCadet';

    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 650;
    const ctx = canvas.getContext('2d');

    // Background Gelap Khas TryHackMe
    const grad = ctx.createLinearGradient(0, 0, 1000, 650);
    grad.addColorStop(0, '#0b1120');
    grad.addColorStop(1, '#111827');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1000, 650);

    // Bingkai Hijau Emerald & Biru
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 6;
    ctx.strokeRect(25, 25, 950, 600);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(38, 38, 924, 574);

    // Header
    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 22px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('CYBERPATH ACADEMY // GUIDED CYBERSECURITY LABS', 500, 105);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 44px Georgia';
    ctx.fillText('LEARNING PATH CERTIFICATE', 500, 175);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px Arial';
    ctx.fillText('Diberikan sebagai bukti kelulusan jalur belajar kepada:', 500, 235);

    // Nama Peserta dari Profil
    ctx.fillStyle = '#4ade80';
    ctx.font = 'bold 42px Arial';
    ctx.fillText(participantName.toUpperCase(), 500, 300);

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(220, 320);
    ctx.lineTo(780, 320);
    ctx.stroke();

    // Nama Learning Path yang Ditamatkan
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '19px Arial';
    ctx.fillText('Telah menyelesaikan seluruh laboratorium praktik & tantangan pada jalur:', 500, 370);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 26px Arial';
    ctx.fillText(`"${pathTitle}"`, 500, 415);

    // Tanggal & Kode Verifikasi
    const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    const certId = 'CPA-' + Math.random().toString(36).substring(2, 8).toUpperCase() + '-2026';

    ctx.fillStyle = '#64748b';
    ctx.font = '16px Courier New';
    ctx.textAlign = 'left';
    ctx.fillText(`Tanggal Lulus : ${today}`, 90, 535);
    ctx.fillText(`ID Sertifikat : ${certId}`, 90, 565);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 20px Courier New';
    ctx.fillText('[ VERIFIED COMPLETION ]', 910, 535);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '16px Arial';
    ctx.fillText('CyberPath Academy Certification Authority', 910, 565);

    // Langsung Download PNG
    const link = document.createElement('a');
    link.download = `Sertifikat_${pathTitle.replace(/\s+/g, '_')}_${participantName}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
}
