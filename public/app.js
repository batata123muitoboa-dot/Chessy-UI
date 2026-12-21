const PIECE_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const PIECE_SYMBOLS = { P: '♙', N: '♘', B: '♗', R: '♖', Q: '♕', p: '♟', n: '♞', b: '♝', r: '♜', q: '♛' };

function createPieceSvg(code) {
    const isWhite = code === code.toUpperCase();
    const type = code.toLowerCase();
    const fill = isWhite ? '#f8f8f8' : '#535353';
    const shade = isWhite ? '#dcdde0' : '#3d3d3d';
    const stroke = isWhite ? '#4e4e4e' : '#242424';
    const baseLine = isWhite ? '#d0d2d6' : '#6c6c6c';

    const shapes = {
        p: {
            body: `M 22.5,9.5 C 19.2,9.5 16.8,12 16.8,15 C 16.8,16.8 17.7,18.3 19.1,19.2 C 17.8,19.8 17.2,20.7 17.8,21.5 C 18.2,22 18.8,22.1 19.3,22.1 C 16.8,24.8 15,29 14.5,33.5 C 12.6,34.4 11.8,36 11.8,37.8 L 11.8,39 L 33.2,39 L 33.2,37.8 C 33.2,36 32.4,34.4 30.5,33.5 C 30,29 28.2,24.8 25.7,22.1 C 26.2,22.1 26.8,22 27.2,21.5 C 27.8,20.7 27.2,19.8 25.9,19.2 C 27.3,18.3 28.2,16.8 28.2,15 C 28.2,12 25.8,9.5 22.5,9.5 Z`,
            shadow: `M 23.5,10 C 26,10.8 27.5,12.8 27.5,15 C 27.5,16.7 26.6,18.2 25.2,19.1 C 26.6,19.8 27,20.8 26.4,21.5 C 25.6,22.1 24.8,22.1 24.8,22.1 C 27.2,25 28.8,29.2 29.3,33.7 C 31.2,34.5 32.2,36 32.2,37.8 L 32.2,38.5 L 25.5,38.5 C 26.8,35.5 26.2,28.5 23.8,22.2 C 24.8,20.2 25.2,17.2 24.2,13.5 C 23.8,11.8 23.5,10.5 23.5,10 Z`,
            extra: `<path d="M 14.8,34 L 30.2,34" stroke="${baseLine}" stroke-width="1.3" fill="none"/>`
        },
        r: {
            body: `M 11.5,9 L 16,9 L 16,12.5 L 20.2,12.5 L 20.2,9 L 24.8,9 L 24.8,12.5 L 29,12.5 L 29,9 L 33.5,9 L 33.5,16.8 L 30.5,19.5 L 30.5,32.5 L 33.5,35.2 L 33.5,39 L 11.5,39 L 11.5,35.2 L 14.5,32.5 L 14.5,19.5 L 11.5,16.8 Z`,
            shadow: `M 30,9.5 L 33,9.5 L 33,16.6 L 30,19.3 L 30,32.6 L 33,35.3 L 33,38.5 L 26.5,38.5 L 26.5,19.5 L 28.5,16.8 L 28.5,12.5 L 30,12.5 Z`,
            extra: `<path d="M 14.5,19.5 L 30.5,19.5 M 14.5,32.5 L 30.5,32.5" stroke="${baseLine}" stroke-width="1.3" fill="none"/>`
        },
        n: {
            body: `M 22.5,9.5 C 21,7.5 18.5,6.8 16.5,7.2 C 17.5,8.5 17.8,9.8 17.5,10.8 C 14.5,12.2 12,15.5 10.2,19.5 C 9.2,21.8 9.2,24.2 10.8,25.2 C 12.2,26 14.5,25.2 16.8,23.5 C 18.2,22.5 19.8,21.5 21,21 C 19.5,24.8 15.2,28.5 13.5,33.2 L 11.5,35.5 L 11.5,39 L 33.5,39 L 33.5,35.5 C 33.5,24.5 31.8,14 22.5,9.5 Z`,
            shadow: `M 23.5,10.5 C 30.8,14.8 32.8,24.5 32.8,35.5 L 32.8,38.5 L 26.5,38.5 C 27.5,28.5 26.5,18.5 23.5,10.5 Z`,
            extra: `<circle cx="15.8" cy="15.5" r="1.4" fill="${stroke}" stroke="none"/><path d="M 13.5,34.5 L 31.5,34.5" stroke="${baseLine}" stroke-width="1.3" fill="none"/>`
        },
        b: {
            body: `M 22.5,6.5 C 20.8,6.5 19.5,7.8 19.5,9.5 C 19.5,10.4 19.9,11.2 20.5,11.7 C 15.2,14.8 13,21.5 14.8,27.5 C 15.4,29.5 16.2,31 16.2,32.5 L 12.2,35.5 L 12.2,39 L 32.8,39 L 32.8,35.5 L 28.8,32.5 C 28.8,31 29.6,29.5 30.2,27.5 C 31.2,24.2 31.2,20.5 29.8,17.5 L 23.5,23.2 C 22.8,23.8 21.8,23.5 21.5,22.8 C 21.2,22 21.5,21.2 22.2,20.6 L 28.2,15.1 C 27,13.6 25.7,12.4 24.5,11.7 C 25.1,11.2 25.5,10.4 25.5,9.5 C 25.5,7.8 24.2,6.5 22.5,6.5 Z`,
            shadow: `M 26.8,16.4 L 29.5,18.2 C 30.5,21.2 30.5,24.5 29.5,27.5 C 28.8,29.5 28,31 28,32.5 L 32,35.5 L 32,38.5 L 25.5,38.5 L 25.5,32.5 C 26.8,28.5 27.5,23.5 26.8,16.4 Z`,
            extra: `<path d="M 15.8,33 L 29.2,33" stroke="${baseLine}" stroke-width="1.3" fill="none"/>`
        },
        q: {
            body: `M 22.5,7.2 C 21.2,7.2 20.2,8.2 20.2,9.5 C 20.2,10.5 20.8,11.3 21.7,11.6 L 18.2,21.8 L 13.8,12.6 C 14.5,12.2 15,11.4 15,10.5 C 15,9.2 14,8.2 12.7,8.2 C 11.4,8.2 10.4,9.2 10.4,10.5 C 10.4,11.6 11.1,12.5 12.1,12.7 L 13.8,24.2 L 7.8,16.2 C 8.5,15.8 9,15 9,14.1 C 9,12.8 8,11.8 6.7,11.8 C 5.4,11.8 4.4,12.8 4.4,14.1 C 4.4,15.3 5.3,16.3 6.5,16.4 L 11.8,32.5 L 11.8,39 L 33.2,39 L 33.2,32.5 L 38.5,16.4 C 39.7,16.3 40.6,15.3 40.6,14.1 C 40.6,12.8 39.6,11.8 38.3,11.8 C 37,11.8 36,12.8 36,14.1 C 36,15 36.5,15.8 37.2,16.2 L 31.2,24.2 L 32.9,12.7 C 33.9,12.5 34.6,11.6 34.6,10.5 C 34.6,9.2 33.6,8.2 32.3,8.2 C 31,8.2 30,9.2 30,10.5 C 30,11.4 30.5,12.2 31.2,12.6 L 26.8,21.8 L 23.3,11.6 C 24.2,11.3 24.8,10.5 24.8,9.5 C 24.8,8.2 23.8,7.2 22.5,7.2 Z`,
            shadow: `M 37.8,16.5 L 32.5,32.5 L 32.5,38.5 L 26.5,38.5 L 26.5,32.5 L 31,24.5 L 32.5,13.2 L 35.8,21.5 Z`,
            extra: `<path d="M 12.2,33 L 32.8,33" stroke="${baseLine}" stroke-width="1.3" fill="none"/>`
        },
        k: {
            body: `M 21,6 L 24,6 L 24,8.8 L 27,8.8 L 27,11.8 L 24,11.8 L 24,14.5 C 27.5,12.8 32.5,12.5 36,15.5 C 39.8,18.8 38.8,25.5 33.5,30.5 L 33.5,39 L 11.5,39 L 11.5,30.5 C 6.2,25.5 5.2,18.8 9,15.5 C 12.5,12.5 17.5,12.8 21,14.5 L 21,11.8 L 18,11.8 L 18,8.8 L 21,8.8 Z`,
            shadow: `M 27.5,13.8 C 31.5,13.5 34.5,14.8 36,16.2 C 39,19.2 38,25.5 33,30.5 L 33,38.5 L 26.5,38.5 L 26.5,30.5 C 30.2,26 31,19.5 27.5,13.8 Z`,
            extra: `<path d="M 22.5,14.5 L 22.5,27 M 12,31.5 L 33,31.5" stroke="${baseLine}" stroke-width="1.3" fill="none"/>`
        }
    };

    const s = shapes[type];
    if (!s) return '';

    return `<svg viewBox="0 0 45 45" class="piece" draggable="false">
        <g stroke-linecap="round" stroke-linejoin="round">
            <path d="${s.body}" fill="${fill}" stroke="none"/>
            <path d="${s.shadow}" fill="${shade}" stroke="none"/>
            ${s.extra || ''}
            <path d="${s.body}" fill="none" stroke="${stroke}" stroke-width="1.8"/>
        </g>
    </svg>`;
}

const state = {
    mode: 'vs-ai', // 'vs-ai' | 'automated' | 'pvp'
    playerSide: 'white',
    flipped: false,
    elo: 400,
    autoDelay: 350,
    autoPaused: false,
    autoTimer: null,
    busy: false,
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    turn: 'white',
    status: 'ongoing',
    inCheck: false,
    evalCp: 0,
    legalMoves: [],
    lastMove: '',
    hintMove: '',
    selectedSq: null,
    moveHistory: [],
    pendingPromotion: null
};

const el = {
    board: document.getElementById('chessboard'),
    movesList: document.getElementById('moves-list'),
    statusBadge: document.getElementById('status-badge'),
    modeTitle: document.getElementById('mode-title'),
    evalFillBlack: document.getElementById('eval-fill-black'),
    evalScore: document.getElementById('eval-score'),
    evalMini: document.getElementById('eval-mini'),
    topName: document.getElementById('top-name'),
    bottomName: document.getElementById('bottom-name'),
    topAvatar: document.getElementById('top-avatar'),
    bottomAvatar: document.getElementById('bottom-avatar'),
    topTurn: document.getElementById('top-turn'),
    bottomTurn: document.getElementById('bottom-turn'),
    topCaptured: document.getElementById('top-captured'),
    bottomCaptured: document.getElementById('bottom-captured'),
    eloSlider: document.getElementById('elo-slider'),
    eloValue: document.getElementById('elo-value'),
    speedSlider: document.getElementById('speed-slider'),
    speedValue: document.getElementById('speed-value'),
    sideControlRow: document.getElementById('side-control-row'),
    speedControlRow: document.getElementById('speed-control-row'),
    pauseBtn: document.getElementById('pause-btn'),
    hintBtn: document.getElementById('hint-btn'),
    promoModal: document.getElementById('promotion-modal'),
    promoChoices: document.getElementById('promotion-choices'),
    gameOverModal: document.getElementById('gameover-modal'),
    gameOverTitle: document.getElementById('gameover-title'),
    gameOverSubtitle: document.getElementById('gameover-subtitle')
};

async function apiCommand(command) {
    const res = await fetch('/api/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command })
    });
    return res.json();
}

function parseFenBoard(fen) {
    const placement = fen.split(' ')[0];
    const grid = new Array(64).fill(null);
    const ranks = placement.split('/');
    for (let r = 0; r < 8; r++) {
        let file = 0;
        const rankIdx = 7 - r;
        for (const ch of ranks[r]) {
            if (ch >= '1' && ch <= '8') {
                file += Number(ch);
            } else {
                grid[rankIdx * 8 + file] = ch;
                file++;
            }
        }
    }
    return grid;
}

function squareToCoord(sq) {
    return String.fromCharCode(97 + (sq % 8)) + String.fromCharCode(49 + Math.floor(sq / 8));
}

function coordToSquare(coord) {
    if (!coord || coord.length < 2) return -1;
    const file = coord.charCodeAt(0) - 97;
    const rank = coord.charCodeAt(1) - 49;
    return rank * 8 + file;
}

function computeCaptured(grid) {
    const startCounts = { P: 8, N: 2, B: 2, R: 2, Q: 1, p: 8, n: 2, b: 2, r: 2, q: 1 };
    const current = { P: 0, N: 0, B: 0, R: 0, Q: 0, p: 0, n: 0, b: 0, r: 0, q: 0 };
    for (const p of grid) {
        if (p && current[p] !== undefined) current[p]++;
    }

    const capturedByWhite = [];
    const capturedByBlack = [];
    let whiteMat = 0;
    let blackMat = 0;

    for (const k of ['Q', 'R', 'B', 'N', 'P']) {
        whiteMat += current[k] * PIECE_VALUES[k.toLowerCase()];
        const lost = Math.max(0, startCounts[k] - current[k]);
        for (let i = 0; i < lost; i++) capturedByBlack.push(PIECE_SYMBOLS[k]);
    }
    for (const k of ['q', 'r', 'b', 'n', 'p']) {
        blackMat += current[k] * PIECE_VALUES[k];
        const lost = Math.max(0, startCounts[k] - current[k]);
        for (let i = 0; i < lost; i++) capturedByWhite.push(PIECE_SYMBOLS[k]);
    }

    return {
        whiteCap: capturedByWhite.join(''),
        blackCap: capturedByBlack.join(''),
        diff: whiteMat - blackMat
    };
}

function updateFromResponse(data, animate = false) {
    if (!data || !data.ok) return;
    state.fen = data.fen;
    state.turn = data.turn;
    state.status = data.status;
    state.inCheck = data.inCheck;
    state.evalCp = data.evalCp || 0;
    state.legalMoves = data.legalMoves || [];
    if (data.lastMove) {
        state.lastMove = data.lastMove;
    }
    state.hintMove = '';
    renderAll();

    if (animate && data.lastMove && data.lastMove.length >= 4) {
        const fromSq = coordToSquare(data.lastMove.slice(0, 2));
        const toSq = coordToSquare(data.lastMove.slice(2, 4));
        animatePieceSlide(fromSq, toSq);
    }
}

function animatePieceSlide(fromSq, toSq) {
    const targetSquareEl = el.board.querySelector(`[data-sq="${toSq}"]`);
    const pieceEl = targetSquareEl ? targetSquareEl.querySelector('.piece-wrapper') : null;
    if (!pieceEl) return;

    const fromRank = Math.floor(fromSq / 8);
    const fromFile = fromSq % 8;
    const toRank = Math.floor(toSq / 8);
    const toFile = toSq % 8;

    const fromRow = state.flipped ? fromRank : 7 - fromRank;
    const fromCol = state.flipped ? 7 - fromFile : fromFile;
    const toRow = state.flipped ? toRank : 7 - toRank;
    const toCol = state.flipped ? 7 - toFile : toFile;

    const dx = (fromCol - toCol) * 100;
    const dy = (fromRow - toRow) * 100;

    pieceEl.style.transition = 'none';
    pieceEl.style.transform = `translate(${dx}%, ${dy}%)`;
    pieceEl.offsetWidth; // Force reflow
    pieceEl.style.transition = 'transform 175ms cubic-bezier(0.22, 1, 0.36, 1)';
    pieceEl.style.transform = 'translate(0, 0)';
}

function renderAll() {
    renderBoard();
    renderEvalBar();
    renderPlayers();
    renderMoves();
    renderStatus();
}

function renderBoard() {
    const grid = parseFenBoard(state.fen);
    el.board.innerHTML = '';

    const lastFrom = state.lastMove ? coordToSquare(state.lastMove.slice(0, 2)) : -1;
    const lastTo = state.lastMove ? coordToSquare(state.lastMove.slice(2, 4)) : -1;
    const hintFrom = state.hintMove ? coordToSquare(state.hintMove.slice(0, 2)) : -1;
    const hintTo = state.hintMove ? coordToSquare(state.hintMove.slice(2, 4)) : -1;

    const legalTargets = new Set();
    if (state.selectedSq !== null) {
        const fromStr = squareToCoord(state.selectedSq);
        for (const m of state.legalMoves) {
            if (m.startsWith(fromStr)) {
                legalTargets.add(coordToSquare(m.slice(2, 4)));
            }
        }
    }

    const kingChar = state.turn === 'white' ? 'K' : 'k';

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const rank = state.flipped ? row : 7 - row;
            const file = state.flipped ? 7 - col : col;
            const sq = rank * 8 + file;
            const isLight = (rank + file) % 2 === 1;

            const sqEl = document.createElement('div');
            sqEl.className = `square ${isLight ? 'light' : 'dark'}`;
            sqEl.dataset.sq = String(sq);

            if (sq === state.selectedSq) sqEl.classList.add('selected');
            else if (sq === lastFrom || sq === lastTo) sqEl.classList.add('last-move');
            if (sq === hintFrom || sq === hintTo) sqEl.classList.add('hint-sq');

            const piece = grid[sq];
            if (state.inCheck && piece === kingChar) {
                sqEl.classList.add('in-check');
            }

            if (col === 0) {
                const rankLabel = document.createElement('span');
                rankLabel.className = 'coord-rank';
                rankLabel.textContent = String(rank + 1);
                sqEl.appendChild(rankLabel);
            }
            if (row === 7) {
                const fileLabel = document.createElement('span');
                fileLabel.className = 'coord-file';
                fileLabel.textContent = String.fromCharCode(97 + file);
                sqEl.appendChild(fileLabel);
            }

            if (piece) {
                const wrapper = document.createElement('div');
                wrapper.className = 'piece-wrapper';
                wrapper.innerHTML = createPieceSvg(piece);

                const isOwnPiece = (state.turn === 'white' && piece === piece.toUpperCase()) ||
                                   (state.turn === 'black' && piece === piece.toLowerCase());

                if (isOwnPiece && canHumanMove()) {
                    wrapper.addEventListener('pointerdown', (e) => startPieceDrag(e, sq, piece));
                }
                if (drag.active && drag.fromSq === sq) {
                    wrapper.style.opacity = '0';
                }
                sqEl.appendChild(wrapper);
            }

            if (legalTargets.has(sq)) {
                const marker = document.createElement('div');
                marker.className = piece ? 'legal-ring' : 'legal-dot';
                sqEl.appendChild(marker);
            }

            sqEl.addEventListener('click', () => {
                if (Date.now() < drag.suppressClickUntil) return;
                onSquareClick(sq, grid[sq]);
            });
            el.board.appendChild(sqEl);
        }
    }
}

function renderEvalBar() {
    const cp = Math.max(-1000, Math.min(1000, state.evalCp));
    const whitePct = 50 + (cp / 1000) * 45;
    const blackPct = 100 - whitePct;
    el.evalFillBlack.style.height = `${blackPct}%`;

    const pawns = (state.evalCp / 100).toFixed(1);
    const label = state.evalCp > 0 ? `+${pawns}` : pawns;
    el.evalScore.textContent = Math.abs(state.evalCp) > 50000 ? 'M' : label;
    el.evalScore.classList.toggle('black-adv', state.evalCp < 0);
    el.evalMini.textContent = `Eval: ${label}`;
}

const CPU_ICON = `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="10" height="10" rx="1.5"/><path d="M6 6h4v4H6z"/></svg>`;
const USER_ICON = `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="5.5" r="2.5"/><path d="M3 13.5c.8-2.5 2.7-3.5 5-3.5s4.2 1 5 3.5"/></svg>`;

function renderPlayers() {
    const grid = parseFenBoard(state.fen);
    const cap = computeCaptured(grid);

    const topColor = state.flipped ? 'white' : 'black';
    const bottomColor = state.flipped ? 'black' : 'white';

    const getLabel = (color) => {
        if (state.mode === 'automated') return { name: `Chessy (${color})`, icon: CPU_ICON };
        if (state.mode === 'pvp') return { name: color === 'white' ? 'White' : 'Black', icon: USER_ICON };
        return color === state.playerSide
            ? { name: 'You', icon: USER_ICON }
            : { name: `Chessy (${state.elo})`, icon: CPU_ICON };
    };

    const topInfo = getLabel(topColor);
    const botInfo = getLabel(bottomColor);

    el.topName.textContent = topInfo.name;
    el.topAvatar.innerHTML = topInfo.icon;
    el.bottomName.textContent = botInfo.name;
    el.bottomAvatar.innerHTML = botInfo.icon;

    const formatCap = (color) => {
        const pieces = color === 'white' ? cap.whiteCap : cap.blackCap;
        const adv = color === 'white' ? cap.diff : -cap.diff;
        return adv > 0 ? `${pieces} +${adv}` : pieces;
    };

    el.topCaptured.textContent = formatCap(topColor);
    el.bottomCaptured.textContent = formatCap(bottomColor);

    const isEnded = ['checkmate', 'stalemate', 'draw'].includes(state.status);
    el.topTurn.classList.toggle('active', !isEnded && state.turn === topColor);
    el.bottomTurn.classList.toggle('active', !isEnded && state.turn === bottomColor);
}

function renderMoves() {
    el.movesList.innerHTML = '';
    for (let i = 0; i < state.moveHistory.length; i += 2) {
        const row = document.createElement('div');
        row.className = 'move-row';

        const num = document.createElement('span');
        num.className = 'move-num';
        num.textContent = `${Math.floor(i / 2) + 1}.`;

        const w = document.createElement('span');
        w.className = `move-cell ${i === state.moveHistory.length - 1 ? 'latest' : ''}`;
        w.textContent = state.moveHistory[i];

        const b = document.createElement('span');
        b.className = `move-cell ${i + 1 === state.moveHistory.length - 1 ? 'latest' : ''}`;
        b.textContent = state.moveHistory[i + 1] || '';

        row.append(num, w, b);
        el.movesList.appendChild(row);
    }
    el.movesList.scrollTop = el.movesList.scrollHeight;
}

function renderStatus() {
    el.statusBadge.className = 'status-text';
    if (state.busy) {
        el.statusBadge.textContent = 'Thinking...';
        el.statusBadge.classList.add('thinking');
        return;
    }

    if (state.status === 'checkmate') {
        const winner = state.turn === 'white' ? 'Black' : 'White';
        el.statusBadge.textContent = `Checkmate (${winner})`;
        el.statusBadge.classList.add('check');
        showGameOver('Checkmate', `${winner} wins.`);
    } else if (state.status === 'stalemate') {
        el.statusBadge.textContent = 'Stalemate';
        showGameOver('Stalemate', 'Draw.');
    } else if (state.status === 'draw') {
        el.statusBadge.textContent = 'Draw';
        showGameOver('Draw', 'Insufficient material or 50-move rule.');
    } else if (state.status === 'check') {
        el.statusBadge.textContent = `Check (${state.turn})`;
        el.statusBadge.classList.add('check');
    } else {
        el.statusBadge.textContent = `${state.turn === 'white' ? 'White' : 'Black'} to move`;
    }
}

function showGameOver(title, subtitle) {
    stopAutoLoop();
    el.gameOverTitle.textContent = title;
    el.gameOverSubtitle.textContent = subtitle;
    el.gameOverModal.classList.remove('hidden');
}

function canHumanMove() {
    if (state.busy) return false;
    if (['checkmate', 'stalemate', 'draw'].includes(state.status)) return false;
    if (state.mode === 'automated') return false;
    if (state.mode === 'vs-ai' && state.turn !== state.playerSide) return false;
    return true;
}

function onSquareClick(sq, piece) {
    if (!canHumanMove()) return;

    if (state.selectedSq === null) {
        if (!piece) return;
        const isOwn = (state.turn === 'white' && piece === piece.toUpperCase()) ||
                      (state.turn === 'black' && piece === piece.toLowerCase());
        if (isOwn) {
            state.selectedSq = sq;
            renderBoard();
        }
        return;
    }

    if (state.selectedSq === sq) {
        state.selectedSq = null;
        renderBoard();
        return;
    }

    const fromStr = squareToCoord(state.selectedSq);
    const toStr = squareToCoord(sq);
    const matching = state.legalMoves.filter((m) => m.startsWith(fromStr + toStr));

    if (matching.length > 0) {
        tryMoveSquares(state.selectedSq, sq);
    } else if (piece) {
        const isOwn = (state.turn === 'white' && piece === piece.toUpperCase()) ||
                      (state.turn === 'black' && piece === piece.toLowerCase());
        state.selectedSq = isOwn ? sq : null;
        renderBoard();
    } else {
        state.selectedSq = null;
        renderBoard();
        flashIllegalSquare(sq);
    }
}

function flashIllegalSquare(sq) {
    const sqEl = el.board.querySelector(`[data-sq="${sq}"]`);
    if (!sqEl) return;
    sqEl.classList.remove('illegal-flash');
    void sqEl.offsetWidth;
    sqEl.classList.add('illegal-flash');
    setTimeout(() => sqEl.classList.remove('illegal-flash'), 400);
}

const drag = {
    pending: false,
    active: false,
    fromSq: -1,
    piece: '',
    startX: 0,
    startY: 0,
    floatingEl: null,
    suppressClickUntil: 0
};

function startPieceDrag(e, sq, piece) {
    if (e.button !== 0 || !canHumanMove()) return;
    e.preventDefault();
    drag.pending = true;
    drag.active = false;
    drag.fromSq = sq;
    drag.piece = piece;
    drag.startX = e.clientX;
    drag.startY = e.clientY;
}

window.addEventListener('pointermove', (e) => {
    if (!drag.pending && !drag.active) return;

    if (!drag.active) {
        const dist = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY);
        if (dist < 5) return;

        drag.active = true;
        drag.pending = false;
        state.selectedSq = drag.fromSq;

        const sqEl = el.board.querySelector(`[data-sq="${drag.fromSq}"]`);
        const size = sqEl ? sqEl.getBoundingClientRect().width : 64;

        const floating = document.createElement('div');
        floating.className = 'dragging-piece';
        floating.style.width = `${size * 0.9}px`;
        floating.style.height = `${size * 0.9}px`;
        floating.innerHTML = createPieceSvg(drag.piece);
        document.body.appendChild(floating);
        drag.floatingEl = floating;

        renderBoard();
    }

    if (drag.floatingEl) {
        drag.floatingEl.style.left = `${e.clientX}px`;
        drag.floatingEl.style.top = `${e.clientY}px`;
    }
});

window.addEventListener('pointerup', (e) => {
    if (!drag.pending && !drag.active) return;
    const wasActive = drag.active;
    const fromSq = drag.fromSq;

    drag.pending = false;
    drag.active = false;

    if (drag.floatingEl) {
        drag.floatingEl.remove();
        drag.floatingEl = null;
    }

    if (!wasActive) return;

    drag.suppressClickUntil = Date.now() + 80;
    const targetSqEl = document.elementFromPoint(e.clientX, e.clientY)?.closest('.square');
    const toSq = targetSqEl ? Number(targetSqEl.dataset.sq) : -1;

    if (toSq >= 0 && toSq !== fromSq) {
        tryMoveSquares(fromSq, toSq, true);
    } else {
        renderBoard();
    }
});

function tryMoveSquares(fromSq, toSq, fromDrag = false) {
    const prefix = squareToCoord(fromSq) + squareToCoord(toSq);
    const matching = state.legalMoves.filter((m) => m.startsWith(prefix));
    if (matching.length === 0) {
        state.selectedSq = null;
        renderBoard();
        flashIllegalSquare(toSq);
        return;
    }

    if (matching.length > 1) {
        openPromotionModal(prefix);
        return;
    }

    executePlayerMove(matching[0], !fromDrag);
}

function openPromotionModal(prefix) {
    el.promoChoices.innerHTML = '';
    const pieces = state.turn === 'white' ? ['Q', 'R', 'B', 'N'] : ['q', 'r', 'b', 'n'];
    for (const p of pieces) {
        const btn = document.createElement('button');
        btn.className = 'promo-btn';
        btn.innerHTML = createPieceSvg(p);
        btn.addEventListener('click', () => {
            el.promoModal.classList.add('hidden');
            executePlayerMove(prefix + p.toLowerCase());
        });
        el.promoChoices.appendChild(btn);
    }
    el.promoModal.classList.remove('hidden');
}

async function executePlayerMove(uci, animate = true) {
    state.selectedSq = null;
    state.busy = true;
    renderStatus();

    const data = await apiCommand(`move ${uci}`);
    state.busy = false;

    if (data.ok) {
        state.moveHistory.push(uci);
        updateFromResponse(data, animate);
        if (state.mode === 'vs-ai' && !['checkmate', 'stalemate', 'draw'].includes(state.status)) {
            await triggerAiMove();
        }
    } else {
        renderAll();
    }
}

async function triggerAiMove() {
    if (['checkmate', 'stalemate', 'draw'].includes(state.status)) return;
    state.busy = true;
    renderStatus();
    el.topAvatar.classList.add('thinking-pulse');

    const startedAt = Date.now();
    const minThinkMs = state.mode === 'automated' ? 150 : (550 + Math.random() * 250);

    const data = await apiCommand(`ai elo ${state.elo}`);
    const elapsed = Date.now() - startedAt;
    if (elapsed < minThinkMs) {
        await new Promise((r) => setTimeout(r, minThinkMs - elapsed));
    }

    el.topAvatar.classList.remove('thinking-pulse');
    state.busy = false;

    if (data.ok && data.lastMove) {
        state.moveHistory.push(data.lastMove);
        updateFromResponse(data, true);
    } else {
        renderStatus();
    }
}

function stopAutoLoop() {
    if (state.autoTimer) {
        clearTimeout(state.autoTimer);
        state.autoTimer = null;
    }
}

function scheduleAutoStep() {
    stopAutoLoop();
    if (state.mode !== 'automated' || state.autoPaused) return;
    if (['checkmate', 'stalemate', 'draw'].includes(state.status)) return;

    state.autoTimer = setTimeout(async () => {
        await triggerAiMove();
        scheduleAutoStep();
    }, state.autoDelay);
}

async function startNewGame() {
    stopAutoLoop();
    state.selectedSq = null;
    state.moveHistory = [];
    state.lastMove = '';
    state.hintMove = '';
    state.autoPaused = false;
    el.pauseBtn.textContent = 'Pause';
    el.gameOverModal.classList.add('hidden');
    el.promoModal.classList.add('hidden');

    const data = await apiCommand('reset');
    updateFromResponse(data);

    if (state.mode === 'vs-ai' && state.playerSide === 'black') {
        await triggerAiMove();
    } else if (state.mode === 'automated') {
        scheduleAutoStep();
    }
}

function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.nav-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.mode === mode);
    });

    el.sideControlRow.classList.toggle('hidden', mode !== 'vs-ai');
    el.speedControlRow.classList.toggle('hidden', mode !== 'automated');
    el.pauseBtn.classList.toggle('hidden', mode !== 'automated');
    el.hintBtn.classList.toggle('hidden', mode === 'automated');

    if (mode === 'vs-ai') el.modeTitle.textContent = 'vs Engine';
    else if (mode === 'automated') el.modeTitle.textContent = 'Engine vs Engine';
    else el.modeTitle.textContent = 'Pass & Play';

    startNewGame();
}

// Event Listeners
document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
});

document.querySelectorAll('#player-side-group .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#player-side-group .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.playerSide = btn.dataset.side;
        state.flipped = state.playerSide === 'black';
        startNewGame();
    });
});

el.eloSlider.addEventListener('input', (e) => {
    state.elo = Number(e.target.value);
    el.eloValue.textContent = String(state.elo);
    renderPlayers();
});

el.speedSlider.addEventListener('input', (e) => {
    state.autoDelay = Number(e.target.value);
    el.speedValue.textContent = `${state.autoDelay}ms`;
});

document.getElementById('board-theme').addEventListener('change', (e) => {
    el.board.className = `chessboard theme-${e.target.value}`;
});

document.getElementById('new-game-btn').addEventListener('click', startNewGame);
document.getElementById('gameover-new-btn').addEventListener('click', startNewGame);

document.getElementById('flip-btn').addEventListener('click', () => {
    state.flipped = !state.flipped;
    renderAll();
});

el.hintBtn.addEventListener('click', async () => {
    if (state.busy || ['checkmate', 'stalemate', 'draw'].includes(state.status)) return;
    state.busy = true;
    renderStatus();
    const res = await apiCommand(`hint elo ${state.elo}`);
    state.busy = false;
    if (res.ok && res.bestMove) {
        state.hintMove = res.bestMove;
    }
    renderAll();
});

el.pauseBtn.addEventListener('click', () => {
    state.autoPaused = !state.autoPaused;
    el.pauseBtn.textContent = state.autoPaused ? 'Resume' : 'Pause';
    if (!state.autoPaused) scheduleAutoStep();
    else stopAutoLoop();
});

// Boot
el.eloSlider.value = String(state.elo);
el.eloValue.textContent = String(state.elo);
startNewGame();
