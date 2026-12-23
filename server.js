const express = require('express');
const path = require('path');
const { cyberRooms, learningPaths } = require('./rooms-data');

const app = express();
app.use(express.json());

// Security Headers (Mencegah Clickjacking & Fingerprinting)
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.removeHeader('X-Powered-By');
    next();
});

app.use(express.static(path.join(__dirname, 'public')));

// API 1: Kirim data Rooms & Learning Paths TANPA kunci jawaban (answer)
app.get('/api/rooms', (req, res) => {
    const safeRooms = cyberRooms.map(room => ({
        ...room,
        tasks: room.tasks.map(({ answer, ...rest }) => rest)
    }));
    res.json({ rooms: safeRooms, paths: learningPaths });
});

// API 2: Verifikasi jawaban Task di sisi server
app.post('/api/verify-task', (req, res) => {
    const { roomId, taskId, answer } = req.body;
    const room = cyberRooms.find(r => r.id === roomId);
    if (!room) return res.status(404).json({ ok: false, msg: 'Room tidak ditemukan.' });

    const task = room.tasks.find(t => t.id === taskId);
    if (!task) return res.status(404).json({ ok: false, msg: 'Task tidak ditemukan.' });

    const isCorrect = (answer || '').trim().toLowerCase() === task.answer.toLowerCase();
    if (isCorrect) {
        res.json({ ok: true, answer: task.answer });
    } else {
        res.json({ ok: false, msg: 'Jawaban salah!' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`CyberPath Backend running on port ${PORT}`));

module.exports = app;
