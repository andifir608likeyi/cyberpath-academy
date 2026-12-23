let cyberRooms = [];
let learningPaths = [];
let activeRoom = null;
const completedTasks = new Set(JSON.parse(localStorage.getItem('cyberpath_completed') || '[]'));

async function init() {
    try {
        const res = await fetch('/api/rooms');
        const data = await res.json();
        cyberRooms = data.rooms || [];
        learningPaths = data.paths || [];
        updateTopStats();
        renderRooms('ALL');
        renderPaths();
        renderBadges();
        setupTerminal();
    } catch (err) {
        console.error('Gagal memuat data lab:', err);
    }
}
function updateTopStats() {
    let totalXp = 0;
    cyberRooms.forEach(function(room) {
        const roomDone = room.tasks.every(function(t) { return completedTasks.has(room.id + '_' + t.id); });
        if (roomDone) {
            totalXp += room.xp;
        } else {
            room.tasks.forEach(function(t) {
                if (completedTasks.has(room.id + '_' + t.id)) totalXp += 25;
            });
        }
    });
    document.getElementById('userXp').innerText = totalXp;
    localStorage.setItem('cyberpath_completed', JSON.stringify([...completedTasks]));
}

function switchTab(tabName) {
    document.getElementById('dashboardView').classList.add('hidden');
    document.getElementById('pathsView').classList.add('hidden');
    document.getElementById('badgesView').classList.add('hidden');
    document.getElementById('roomWorkspaceView').classList.add('hidden');
    document.querySelectorAll('.nav-link').forEach(function(btn) { btn.classList.remove('active'); });

    if (tabName === 'rooms') {
        document.getElementById('dashboardView').classList.remove('hidden');
        document.getElementById('tabRooms').classList.add('active');
        renderRooms('ALL');
    } else if (tabName === 'paths') {
        document.getElementById('pathsView').classList.remove('hidden');
        document.getElementById('tabPaths').classList.add('active');
        renderPaths();
    } else if (tabName === 'badges') {
        document.getElementById('badgesView').classList.remove('hidden');
        document.getElementById('tabBadges').classList.add('active');
        renderBadges();
    }
}

function renderRooms(filter) {
    const grid = document.getElementById('roomsGrid');
    grid.innerHTML = '';
    const filtered = filter === 'ALL' ? cyberRooms : cyberRooms.filter(function(r) { return r.difficulty === filter; });

    filtered.forEach(function(room) {
        const doneCount = room.tasks.filter(function(t) { return completedTasks.has(room.id + '_' + t.id); }).length;
        const pct = Math.round((doneCount / room.tasks.length) * 100);

        const card = document.createElement('div');
        card.className = 'room-card';
        card.onclick = function() { openRoom(room.id); };

        card.innerHTML = `
            <div>
                <div class="room-card-top">
                    <span class="room-icon">${room.icon}</span>
                    <span class="diff-badge diff-${room.difficulty}">${room.difficulty} • +${room.xp} XP</span>
                </div>
                <h3>${room.title}</h3>
                <p>${room.desc}</p>
            </div>
            <div>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill" style="width:${pct}%"></div>
                </div>
                <div class="room-meta">
                    <span>${doneCount} / ${room.tasks.length} Tasks</span>
                    <span>${pct === 100 ? '✅ Selesai' : pct + '%'}</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function renderPaths() {
    const grid = document.getElementById('pathsGrid');
    grid.innerHTML = '';

    learningPaths.forEach(function(path) {
        const pathRooms = path.roomIds.map(function(id) { return cyberRooms.find(function(r) { return r.id === id; }); }).filter(Boolean);
        let totalTasks = 0;
        let doneTasks = 0;

        const listItems = pathRooms.map(function(r) {
            totalTasks += r.tasks.length;
            const rDone = r.tasks.filter(function(t) { return completedTasks.has(r.id + '_' + t.id); }).length;
            doneTasks += rDone;
            const isComplete = rDone === r.tasks.length;
            return '<li>' + (isComplete ? '✅' : '⬜') + ' <b>' + r.title + '</b> (' + rDone + '/' + r.tasks.length + ')</li>';
        }).join('');

        const pct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
        const card = document.createElement('div');
        card.className = 'path-card';
        card.innerHTML = `
            <div>
                <span class="path-tag">${path.tag}</span>
                <h3 style="color:#f8fafc; margin-bottom:8px;">${path.title}</h3>
                <p style="color:#94a3b8; font-size:0.88rem;">${path.desc}</p>
                <ul class="path-rooms-list">${listItems}</ul>
            </div>
            <div>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill" style="width:${pct}%"></div>
                </div>
                <div class="room-meta" style="margin-bottom:12px;">
                    <span>Progres Jalur Belajar</span>
                    <span>${pct}%</span>
                </div>
                    ${pct === 100
                    ? `<button class="btn-start-machine" style="width:100%; background:#eab308; color:#422006;" onclick="downloadPathCertificate('${path.title}')">🎓 Download Sertifikat Path</button>`
                    : `<button class="btn-start-machine" style="width:100%;" onclick="openRoom('${path.roomIds[0]}')">Mulai Belajar ▶</button>`
                }

            </div>
        `;
        grid.appendChild(card);
    });
}

function renderBadges() {
    const grid = document.getElementById('badgesGrid');
    grid.innerHTML = '';

    cyberRooms.forEach(function(room) {
        const isUnlocked = room.tasks.every(function(t) { return completedTasks.has(room.id + '_' + t.id); });
        const card = document.createElement('div');
        card.className = 'badge-card ' + (isUnlocked ? 'unlocked' : 'locked');
        card.innerHTML = `
            <div class="badge-emoji">${room.icon}</div>
            <div class="badge-title">${room.badgeName}</div>
            <div class="badge-desc">Selesaikan Room "${room.title}"</div>
            <div class="badge-status">${isUnlocked ? '🏆 UNLOCKED' : '🔒 LOCKED'}</div>
        `;
        grid.appendChild(card);
    });
}

function filterRooms(level, btnEl) {
    document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
    btnEl.classList.add('active');
    renderRooms(level);
}

function openRoom(roomId) {
    activeRoom = cyberRooms.find(function(r) { return r.id === roomId; });
    if (!activeRoom) return;

    stopTargetMachine();

    document.getElementById('dashboardView').classList.add('hidden');
    document.getElementById('pathsView').classList.add('hidden');
    document.getElementById('badgesView').classList.add('hidden');
    document.getElementById('roomWorkspaceView').classList.remove('hidden');

    document.getElementById('activeRoomTitle').innerText = activeRoom.icon + ' ' + activeRoom.title;
    document.getElementById('activeRoomDesc').innerText = activeRoom.desc;

    const badge = document.getElementById('roomDifficultyBadge');
    badge.innerText = activeRoom.difficulty + ' • ' + activeRoom.xp + ' XP';
    badge.className = 'diff-badge diff-' + activeRoom.difficulty;

    renderTasks();
}

function renderTasks() {
    const container = document.getElementById('tasksContainer');
    container.innerHTML = '';

    activeRoom.tasks.forEach(function(task, index) {
        const key = activeRoom.id + '_' + task.id;
        const isDone = completedTasks.has(key);

        const card = document.createElement('div');
        card.className = 'task-card';
        card.innerHTML = `
            <div class="task-header ${isDone ? 'completed' : ''}" onclick="this.nextElementSibling.classList.toggle('hidden')">
                <span>${task.title}</span>
                <span>${isDone ? '✅ Completed' : '▼ Buka Task'}</span>
            </div>
            <div class="task-body ${index === 0 || !isDone ? '' : 'hidden'}">
                <div class="task-theory">${task.theory}</div>
                <div class="question-box">
                    <div class="question-label">❓ ${task.question}</div>
                    <div class="answer-row">
                        <input type="text" id="ans_${task.id}" placeholder="${isDone ? task.answer : 'Masukkan jawaban...'}" value="${isDone ? task.answer : ''}" ${isDone ? 'disabled' : ''}>
                        <button class="btn-submit-task" onclick="checkTaskAnswer('${task.id}')" ${isDone ? 'disabled' : ''}>${isDone ? '✓ Terjawab' : 'Submit'}</button>
                        <button class="btn-hint-task" onclick="document.getElementById('hint_${task.id}').classList.toggle('hidden')">💡 Hint</button>
                    </div>
                    <div id="hint_${task.id}" class="hint-msg hidden">Petunjuk: ${task.hint}</div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

async function checkTaskAnswer(taskId) {
    const inputEl = document.getElementById('ans_' + taskId);
    const userVal = inputEl.value.trim();
    if (!userVal) return;

    const res = await fetch('/api/verify-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            roomId: activeRoom.id,
            taskId: taskId,
            answer: userVal
        })
    });
    const data = await res.json();

    if (data.ok) {
        const task = activeRoom.tasks.find(t => t.id === taskId);
        if (task) task.answer = data.answer;
        completedTasks.add(activeRoom.id + '_' + taskId);
        updateTopStats();
        renderTasks();
    } else {
        inputEl.style.borderColor = '#ef4444';
        setTimeout(() => inputEl.style.borderColor = '#334155', 1000);
    }
}


init();
