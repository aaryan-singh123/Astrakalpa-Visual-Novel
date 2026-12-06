/**
 * =========================================================
 * ASTRAKALPA — RESULT & EVALUATION DOSSIER ENGINE
 * Real-time Candidate Telemetry
 * =========================================================
 */

// Master Ledger of all 19 Mini-Games across Chapters 1 to 6
const MASTER_GAMES_LEDGER = [
    // Chapter 1: Earth Astra (2 Games)
    { id: 'chp1-g1', chapter: 1, chapterName: 'Chapter 1 (Earth)', name: 'Kaaldhar Battle Trial', path: '../final chp1/001-A-chp1-kaaldhar/index.html', legacyKey: null },
    { id: 'chp1-g2', chapter: 1, chapterName: 'Chapter 1 (Earth)', name: 'Earth Map Quest', path: '../final chp1/002-B-chp2-map/index.html', legacyKey: null },
    
    // Chapter 2: Water Astra (3 Games)
    { id: 'chp2-g1', chapter: 2, chapterName: 'Chapter 2 (Water)', name: 'Sacred Pot Balance Trial', path: '../final chp2/001-A-chp2-pot/index.html', legacyKey: null },
    { id: 'chp2-g2', chapter: 2, chapterName: 'Chapter 2 (Water)', name: 'Five Astral Spheres Challenge', path: '../final chp2/002-B-chp2-5ball/index.html', legacyKey: null },
    { id: 'chp2-g3', chapter: 2, chapterName: 'Chapter 2 (Water)', name: 'Earth Monster Fight Arena', path: '../final chp2/003-C-chp2-earthmonstarfight/index.html', legacyKey: null },
    
    // Chapter 3: Wind Astra (3 Games)
    { id: 'chp3-g1', chapter: 3, chapterName: 'Chapter 3 (Wind)', name: 'Floating Sky Bridge Trial', path: '../final chp 3/chp3-game 1/index.html', legacyKey: null },
    { id: 'chp3-g2', chapter: 3, chapterName: 'Chapter 3 (Wind)', name: 'Sky Maze Challenge', path: '../final chp 3/chp3game2/index.html', legacyKey: null },
    { id: 'chp3-g3', chapter: 3, chapterName: 'Chapter 3 (Wind)', name: 'Wind Temple Guardian Trial', path: '../final chp 3/Chp3-game 3/index.html', legacyKey: null },
    
    // Chapter 4: Fire Astra (3 Games)
    { id: 'chp4-g1', chapter: 4, chapterName: 'Chapter 4 (Fire)', name: 'Lava Plate Puzzle Challenge', path: '../final chp4/chapter 4 game 1(lava plate)/index.html', legacyKey: null },
    { id: 'chp4-g2', chapter: 4, chapterName: 'Chapter 4 (Fire)', name: 'Molten Core Platform Trial', path: '../final chp4/chp4-2/index.html', legacyKey: null },
    { id: 'chp4-g3', chapter: 4, chapterName: 'Chapter 4 (Fire)', name: 'The Lost Path of Aakash', path: '../final chp4/chp4-3/index.html', legacyKey: null },
    
    // Chapter 5: Cosmic Astra (3 Games)
    { id: 'chp5-g1', chapter: 5, chapterName: 'Chapter 5 (Cosmic)', name: 'Cosmic Memory Matrix', path: '../final chp5/chp5-game 1/index.html', legacyKey: null },
    { id: 'chp5-g2', chapter: 5, chapterName: 'Chapter 5 (Cosmic)', name: 'Astral Pair Matching', path: '../final chp5/chp5-game 2 pair game/index.html', legacyKey: null },
    { id: 'chp5-g3', chapter: 5, chapterName: 'Chapter 5 (Cosmic)', name: 'Celestial Riddle Sphere', path: '../final chp5/chapter 5 game 3/index.html', legacyKey: null },
    
    // Chapter 6: Dark Power Astra (5 Games)
    { id: 'chp6-g1', chapter: 6, chapterName: 'Chapter 6 (Dark Power)', name: 'Astrakalpa Inscription Challenge', path: '../final chp 6/chp6-5.html', legacyKey: null },
    { id: 'chp6-g2', chapter: 6, chapterName: 'Chapter 6 (Dark Power)', name: 'Dark Labyrinth Maze', path: '../final chp 6/chp6-game2(maze game)/index.html', legacyKey: null },
    { id: 'chp6-g3', chapter: 6, chapterName: 'Chapter 6 (Dark Power)', name: 'Void Portal Challenge', path: '../final chp 6/Chp6-game 3/index.html', legacyKey: null },
    { id: 'chp6-g4', chapter: 6, chapterName: 'Chapter 6 (Dark Power)', name: '27-Piece Astral Jigsaw', path: '../final chp 6/chp6-game 4/index.html', legacyKey: null },
    { id: 'chp6-g5', chapter: 6, chapterName: 'Chapter 6 (Dark Power)', name: 'Temple Escape', path: '../final chp 6/chp6-game5/index.html', legacyKey: null }
];

// Chapter Metadata (Total 6 Chapters)
const CHAPTERS_META = [
    { num: 1, name: 'Earth Astra', element: 'Earth', scenes: 120, gamesCount: 2, icon: '🌱' },
    { num: 2, name: 'Water Astra', element: 'Water', scenes: 88, gamesCount: 3, icon: '🌊' },
    { num: 3, name: 'Wind Astra', element: 'Wind', scenes: 82, gamesCount: 3, icon: '🌪️' },
    { num: 4, name: 'Fire Astra', element: 'Fire', scenes: 46, gamesCount: 3, icon: '🔥' },
    { num: 5, name: 'Cosmic Astra', element: 'Space', scenes: 73, gamesCount: 3, icon: '✨' },
    { num: 6, name: 'Dark Power Astra', element: 'Void', scenes: 143, gamesCount: 5, icon: '⚡' }
];

// Current Game Filter state
let currentFilter = 'all';

// =========================================================
// INITIALIZATION
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    const dashboard = document.getElementById('result-dashboard');
    if (dashboard) {
        dashboard.classList.add('visible');
    }
    renderAllTelemetry();
});

// =========================================================
// TELEMETRY AGGREGATION & RENDERING (100% STRICT REAL DATA)
// =========================================================
function getStoredData() {
    // 1. Student Info - 100% strictly read from real inputs in loginpage and pc-number
    let student = null;
    try {
        const rawStudent = localStorage.getItem('student');
        if (rawStudent) student = JSON.parse(rawStudent);
    } catch (e) {}

    const rawName = (student && student.name) || localStorage.getItem('studentName') || localStorage.getItem('name') || '';
    const rawClass = (student && student.class) || localStorage.getItem('studentClass') || localStorage.getItem('class') || '';
    const rawPc = localStorage.getItem('pcNumber') || localStorage.getItem('pc_number') || '';
    const rawLang = localStorage.getItem('lang') || localStorage.getItem('dd-lang') || 'English';

    const hasRealStudent = Boolean(rawName && rawName.trim().length > 0);
    const studentName = hasRealStudent ? rawName.trim() : 'No Student Logged In Yet (Login at loginpage/login.html)';
    const studentClass = (rawClass && rawClass.trim().length > 0) ? rawClass.trim() : (hasRealStudent ? 'Class Not Specified' : '—');
    const pcNumber = (rawPc && rawPc.trim().length > 0) ? rawPc.trim() : 'PC Not Assigned (Set at pc-number/pcno.html)';
    const currentLang = (rawLang === 'hi' || rawLang === 'Hindi') ? 'HINDI (हिंदी)' : 'ENGLISH';

    // 2. Real Chapter Progress - strictly read from astras_completed or astrokalp_chapter_progress
    const astrasCompleted = parseInt(localStorage.getItem('astras_completed'), 10) || 0;
    const astroChapterProgress = parseInt(localStorage.getItem('astrokalp_chapter_progress'), 10) || 0;
    const chaptersCompletedNum = Math.min(6, Math.max(astrasCompleted, astroChapterProgress));

    const currentChapter = localStorage.getItem('astrakalp_current_chapter') || (chaptersCompletedNum > 0 ? `Chapter ${Math.min(6, chaptersCompletedNum + 1)}` : 'Chapter 1 (Earth)');
    const currentChapterNum = parseInt(localStorage.getItem('astrakalp_current_chapter_num'), 10) || (chaptersCompletedNum + 1 <= 6 ? chaptersCompletedNum + 1 : 6);
    const currentPage = localStorage.getItem('astrakalp_current_page') || `chp${currentChapterNum}-1.html`;
    const lastActive = localStorage.getItem('astrakalp_last_active_time') || 'No Activity Recorded Yet';

    // 3. Real Games Progress Lists - strictly read from authentic telemetry keys
    let completedGames = [];
    let skippedGames = [];
    let playedGames = [];
    let visitedScenes = [];

    try {
        completedGames = JSON.parse(localStorage.getItem('astrakalp_games_completed') || '[]');
        skippedGames = JSON.parse(localStorage.getItem('astrakalp_games_skipped') || '[]');
        playedGames = JSON.parse(localStorage.getItem('astrakalp_games_played') || '[]');
        visitedScenes = JSON.parse(localStorage.getItem('astrakalp_visited_scenes') || '[]');
    } catch(e) {}

    // Filter to valid ledger IDs and prevent a skipped game from counting as completed
    const validIds = new Set(MASTER_GAMES_LEDGER.map(g => g.id));
    skippedGames = [...new Set(skippedGames.filter(id => validIds.has(id)))];
    completedGames = [...new Set(completedGames.filter(id => validIds.has(id) && !skippedGames.includes(id)))];
    playedGames = [...new Set([...playedGames, ...completedGames, ...skippedGames].filter(id => validIds.has(id)))];

    // Current Running Game - strictly read from active game trial key
    let runningGameName = localStorage.getItem('astrakalp_current_game');
    let runningGameId = localStorage.getItem('astrakalp_current_game_id');
    
    // If the running game was completed or skipped, clear it
    if (runningGameId && (completedGames.includes(runningGameId) || skippedGames.includes(runningGameId))) {
        runningGameName = null;
        runningGameId = null;
    }

    return {
        hasRealStudent,
        studentName,
        studentClass,
        pcNumber,
        currentLang,
        chaptersCompletedNum,
        currentChapter,
        currentChapterNum,
        currentPage,
        lastActive,
        completedGames,
        skippedGames,
        playedGames,
        visitedScenes,
        runningGameName,
        runningGameId
    };
}

function renderAllTelemetry() {
    const data = getStoredData();

    // 1. Student Identity Banner
    document.getElementById('student-name').textContent = data.studentName;
    document.getElementById('student-class').textContent = data.studentClass;
    document.getElementById('student-pc').textContent = data.pcNumber;
    document.getElementById('student-lang').textContent = data.currentLang.toUpperCase();
    document.getElementById('last-sync-tag').textContent = `Last Active: ${data.lastActive}`;

    // Initials avatar & Session status badge
    let initials = '??';
    const sessionBadge = document.getElementById('session-badge');
    if (data.hasRealStudent) {
        initials = data.studentName.split(' ').map(n => n[0]).filter(Boolean).slice(0, 2).join('').toUpperCase() || 'ST';
        if (sessionBadge) {
            sessionBadge.textContent = 'Verified Student Record';
            sessionBadge.style.background = 'rgba(0, 230, 118, 0.15)';
            sessionBadge.style.borderColor = 'rgba(0, 230, 118, 0.4)';
            sessionBadge.style.color = '#00e676';
        }
    } else {
        initials = '—';
        if (sessionBadge) {
            sessionBadge.textContent = 'Awaiting Student Login';
            sessionBadge.style.background = 'rgba(255, 171, 0, 0.15)';
            sessionBadge.style.borderColor = 'rgba(255, 171, 0, 0.4)';
            sessionBadge.style.color = '#ffb300';
        }
    }
    document.getElementById('student-initials').textContent = initials;

    // Overall Percentage (Chapters 60% + Games 40%)
    const totalGamesCount = MASTER_GAMES_LEDGER.length;
    const chapterPct = (Math.min(data.chaptersCompletedNum, 6) / 6) * 60;
    const gamePct = (Math.min(data.completedGames.length, totalGamesCount) / totalGamesCount) * 40;
    const totalPercentage = Math.round(chapterPct + gamePct);
    
    const totalScenesCount = CHAPTERS_META.reduce((sum, ch) => sum + ch.scenes, 0);
    const visitedStoryScenesCount = [...new Set(
        data.visitedScenes.filter(p => typeof p === 'string' && /^chp[1-6]-(?!1bg\.html$)[^/]+\.html$/i.test(p))
    )].length;

    document.getElementById('overall-percentage').textContent = `${totalPercentage}%`;
    const ringOffset = 314 - (314 * totalPercentage / 100);
    document.getElementById('ring-fill').style.strokeDashoffset = ringOffset;
    document.getElementById('overall-scenes-count').textContent = `${visitedStoryScenesCount} / ${totalScenesCount} Scenes`;
    document.getElementById('overall-status-summary').textContent = totalPercentage >= 100 ? 'Mission Fully Accomplished' : (totalPercentage > 0 ? 'Active In Progress' : 'Candidate Initialized');

    // 2. KPI Cards
    // Card 1: Current Location
    document.getElementById('current-chapter-display').textContent = data.currentChapter;
    document.getElementById('current-page-display').textContent = data.currentPage;
    document.getElementById('current-scene-breadcrumb').textContent = `Tracking Scene: ${data.currentPage}`;

    // Card 2: Chapters Completed
    document.getElementById('chapters-done-count').textContent = data.chaptersCompletedNum;
    const chapBarWidth = Math.min(100, Math.round((data.chaptersCompletedNum / 6) * 100));
    document.getElementById('chapters-bar-fill').style.width = `${chapBarWidth}%`;
    const remainingChaps = Math.max(0, 6 - data.chaptersCompletedNum);
    document.getElementById('chapters-done-summary').textContent = `${data.chaptersCompletedNum} Completed · ${remainingChaps} Remaining`;

    // Card 3: Games Completed & Remaining
    const gamesDoneCount = data.completedGames.length;
    const gamesRemainingCount = Math.max(0, totalGamesCount - gamesDoneCount - data.skippedGames.length);
    document.getElementById('games-done-count').textContent = gamesDoneCount;
    document.getElementById('games-done-tag').textContent = `${gamesDoneCount} Completed`;
    document.getElementById('games-remain-tag').textContent = `${gamesRemainingCount} Remaining`;
    document.getElementById('games-status-summary').textContent = `Total ${totalGamesCount} Games · ${data.skippedGames.length} Skipped`;

    // Card 4: Games Played & Skipped
    document.getElementById('games-played-count').textContent = data.playedGames.length;
    document.getElementById('games-skipped-count').textContent = data.skippedGames.length;
    document.getElementById('games-running-count').textContent = data.runningGameId ? '1' : '0';
    document.getElementById('current-running-game-label').textContent = data.runningGameName ? `Running: ${data.runningGameName}` : 'Running: None Active';

    // 3. Tab counters
    document.getElementById('tab-cnt-completed').textContent = gamesDoneCount;
    document.getElementById('tab-cnt-running').textContent = data.runningGameId ? '1' : '0';
    document.getElementById('tab-cnt-skipped').textContent = data.skippedGames.length;
    document.getElementById('tab-cnt-remaining').textContent = gamesRemainingCount;

    // 4. Render Chapters Grid
    renderChaptersGrid(data);

    // 5. Render Games Table
    renderGamesTable(data);

    // 6. Update Raw Storage
    updateRawStorageOutput();
}

// Render 6 Chapter Cards
function renderChaptersGrid(data) {
    const container = document.getElementById('chapters-cards-container');
    container.innerHTML = '';

    CHAPTERS_META.forEach(chap => {
        const isCompleted = chap.num <= data.chaptersCompletedNum;
        const isCurrent = chap.num === data.currentChapterNum;
        let statusClass = 'status-locked';
        let statusBadge = '<span class="chp-badge badge badge-secondary">LOCKED</span>';

        if (isCompleted) {
            statusClass = 'status-completed';
            statusBadge = '<span class="chp-badge badge badge-success">COMPLETED</span>';
        } else if (isCurrent) {
            statusClass = 'status-active';
            statusBadge = '<span class="chp-badge badge badge-warning">CURRENT</span>';
        }

        // Games in this chapter
        const chapterGames = MASTER_GAMES_LEDGER.filter(g => g.chapter === chap.num);
        const completedInChap = chapterGames.filter(g => data.completedGames.includes(g.id)).length;
        const skippedInChap = chapterGames.filter(g => data.skippedGames.includes(g.id)).length;

        const card = document.createElement('div');
        card.className = `chapter-box ${statusClass}`;
        card.innerHTML = `
            <div class="chp-box-header">
                <div class="chp-name">
                    <span class="chp-icon">${chap.icon}</span>
                    <span>Chapter ${chap.num}: ${chap.name}</span>
                </div>
                ${statusBadge}
            </div>

            <div class="chp-details-row">
                <div class="chp-stat">
                    <span class="chp-stat-lbl">TOTAL SCENES:</span>
                    <span class="chp-stat-val">${chap.scenes} Scenes</span>
                </div>
                <div class="chp-stat">
                    <span class="chp-stat-lbl">MINI-GAMES:</span>
                    <span class="chp-stat-val">${completedInChap} / ${chap.gamesCount} Done</span>
                </div>
            </div>

            <div class="chp-games-list">
                ${chapterGames.map(g => {
                    let gStatus = '<span class="badge badge-secondary">Remaining</span>';
                    if (data.completedGames.includes(g.id)) gStatus = '<span class="badge badge-success">Done</span>';
                    else if (data.skippedGames.includes(g.id)) gStatus = '<span class="badge badge-danger">Skipped</span>';
                    else if (data.runningGameId === g.id) gStatus = '<span class="badge badge-warning">Running</span>';
                    return `
                        <div class="chp-game-item">
                            <span class="game-title" title="${g.name}">${g.name}</span>
                            ${gStatus}
                        </div>
                    `;
                }).join('')}
            </div>
        `;

        container.appendChild(card);
    });
}

// Render Games Ledger Table
function renderGamesTable(data) {
    const tbody = document.getElementById('games-table-body');
    tbody.innerHTML = '';

    MASTER_GAMES_LEDGER.forEach((g, idx) => {
        const isCompleted = data.completedGames.includes(g.id);
        const isSkipped = data.skippedGames.includes(g.id);
        const isRunning = data.runningGameId === g.id;
        const isRemaining = !isCompleted && !isSkipped && !isRunning;

        let statusCategory = 'remaining';
        let statusBadge = '<span class="badge badge-secondary">Locked / Remaining</span>';

        if (isCompleted) {
            statusCategory = 'completed';
            statusBadge = '<span class="badge badge-success">✓ Completed</span>';
        } else if (isRunning) {
            statusCategory = 'running';
            statusBadge = '<span class="badge badge-warning">● Currently Running</span>';
        } else if (isSkipped) {
            statusCategory = 'skipped';
            statusBadge = '<span class="badge badge-danger">⏭ Skipped</span>';
        }

        // Filter check
        if (currentFilter !== 'all' && currentFilter !== statusCategory) {
            return;
        }

        const tr = document.createElement('tr');
        tr.className = `game-row game-status-${statusCategory}`;
        tr.innerHTML = `
            <td><code>#${String(idx + 1).padStart(2, '0')}</code></td>
            <td class="game-name-cell"><strong>${g.name}</strong></td>
            <td>${g.chapterName}</td>
            <td>${statusBadge}</td>
            <td><code>${g.path}</code></td>
            <td><small class="meta-tag">${isCompleted || isSkipped ? data.lastActive : 'Pending'}</small></td>
        `;

        tbody.appendChild(tr);
    });

    if (tbody.children.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 24px; color: var(--text-muted);">No mini-games match the selected filter category (${currentFilter}).</td></tr>`;
    }
}

// Filter Tabs
function filterGamesTable(filter) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.getAttribute('data-filter') === filter) btn.classList.add('active');
        else btn.classList.remove('active');
    });
    renderGamesTable(getStoredData());
}

// Toggle Raw Storage Panel
function toggleRawStorage() {
    const panel = document.getElementById('raw-storage-panel');
    const arrow = document.getElementById('accordion-arrow');
    panel.classList.toggle('open');
    arrow.classList.toggle('open');
}

function updateRawStorageOutput() {
    const all = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        try {
            all[key] = JSON.parse(localStorage.getItem(key));
        } catch (e) {
            all[key] = localStorage.getItem(key);
        }
    }
    document.getElementById('raw-storage-output').textContent = JSON.stringify(all, null, 2);
}

function copyRawJson() {
    const text = document.getElementById('raw-storage-output').textContent;
    navigator.clipboard.writeText(text).then(() => {
        alert('Forensic telemetry JSON copied to clipboard!');
    });
}

function printReport() {
    window.print();
}

function exportDataJSON() {
    const data = getStoredData();
    const allStorage = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        allStorage[key] = localStorage.getItem(key);
    }

    const payload = {
        exportTimestamp: new Date().toISOString(),
        proctorReport: data,
        rawLocalStorage: allStorage
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `astrakalp_report_${(data.studentName || 'student').replace(/\s+/g, '_')}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

function confirmResetStorage() {
    const confirmation = prompt('Type RESET to completely wipe student test progress from localStorage:');
    if (confirmation === 'RESET') {
        localStorage.clear();
        renderAllTelemetry();
        alert('All candidate telemetry and progress have been cleared.');
    }
}

function refreshTelemetry() {
    renderAllTelemetry();
}

function restartGame() {
    const rawLang = localStorage.getItem('lang') || localStorage.getItem('dd-lang') || 'en';
    const msg = (rawLang === 'hi' || rawLang === 'Hindi') 
        ? 'क्या आप खेल पुनः आरंभ करना चाहते हैं? आंतरिक मेमोरी (Internal Memory) का सारा सहेजा गया डेटा मिटा दिया जाएगा।'
        : 'Are you sure you want to restart the game? All saved data in internal memory will be permanently cleared.';
    if (confirm(msg)) {
        try {
            localStorage.clear();
            sessionStorage.clear();
        } catch (e) {
            console.error('Storage clear error:', e);
        }
        window.location.href = '../pc-number/pcno.html';
    }
}
