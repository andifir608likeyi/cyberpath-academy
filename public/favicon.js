(function() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');

    // Background gelap sudut membulat
    ctx.fillStyle = '#0b1120';
    ctx.beginPath();
    ctx.roundRect(0, 0, 64, 64, 14);
    ctx.fill();

    // Perisai Hijau Emerald
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.moveTo(32, 10);
    ctx.lineTo(52, 18);
    ctx.lineTo(52, 32);
    ctx.quadraticCurveTo(52, 46, 32, 55);
    ctx.quadraticCurveTo(12, 46, 12, 32);
    ctx.lineTo(12, 18);
    ctx.closePath();
    ctx.fill();

    // Tanda centang / jalur di tengah perisai
    ctx.strokeStyle = '#052e16';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(23, 32);
    ctx.lineTo(30, 39);
    ctx.lineTo(42, 25);
    ctx.stroke();

    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
    }
    link.type = 'image/png';
    link.href = canvas.toDataURL('image/png');
})();
