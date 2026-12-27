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
    premove: null,
    moveHistory: [],
    sanHistory: [],
    fenHistory: ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'],
    viewPly: null,
    soundEnabled: true,
    gameOverDismissed: false,
    lastEngineStats: null,
    pendingPromotion: null
};

const el = {
    board: document.getElementById('chessboard'),
    boardOverlay: document.getElementById('board-overlay'),
    movesList: document.getElementById('moves-list'),
    statusBadge: document.getElementById('status-badge'),
    modeTitle: document.getElementById('mode-title'),
    evalFillBlack: document.getElementById('eval-fill-black'),
    evalScore: document.getElementById('eval-score'),
    evalMini: document.getElementById('eval-mini'),
    engineStats: document.getElementById('engine-stats'),
    copyFenBtn: document.getElementById('copy-fen-btn'),
    loadFenBtn: document.getElementById('load-fen-btn'),
    copyPgnBtn: document.getElementById('copy-pgn-btn'),
    soundBtn: document.getElementById('sound-btn'),
    soundIconOn: document.getElementById('sound-icon-on'),
    soundIconOff: document.getElementById('sound-icon-off'),
    navFirst: document.getElementById('nav-first'),
    navPrev: document.getElementById('nav-prev'),
    navNext: document.getElementById('nav-next'),
    navLast: document.getElementById('nav-last'),
    topName: document.getElementById('top-name'),
    bottomName: document.getElementById('bottom-name'),
    topPlayer: document.getElementById('top-player'),
    bottomPlayer: document.getElementById('bottom-player'),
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
    gameOverCloseBtn: document.getElementById('gameover-close-btn'),
    gameOverTitle: document.getElementById('gameover-title'),
    gameOverSubtitle: document.getElementById('gameover-subtitle')
};

let audioCtx = null;

function playSound(kind) {
    if (!state.soundEnabled) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    if (kind === 'capture') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.08);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    } else if (kind === 'check') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(540, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    } else if (kind === 'end') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(330, now + 0.24);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(175, now);
        osc.frequency.exponentialRampToValueAtTime(90, now + 0.055);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    }

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
}

let localSyncCount = 0;

async function apiCommand(command) {
    const res = await fetch('/api/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command, source: 'ui' })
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

function uciToSan(uci, prevGrid, prevLegalMoves, nextStatus, nextInCheck) {
    if (!uci || uci.length < 4 || !prevGrid) return uci;
    const fromSq = coordToSquare(uci.slice(0, 2));
    const toSq = coordToSquare(uci.slice(2, 4));
    const piece = prevGrid[fromSq];
    if (!piece) return uci;

    const type = piece.toLowerCase();
    const toCoord = uci.slice(2, 4);
    const isEp = type === 'p' && (fromSq % 8 !== toSq % 8) && !prevGrid[toSq];
    const isCapture = Boolean(prevGrid[toSq]) || isEp;

    let san = '';
    if (type === 'k' && Math.abs((toSq % 8) - (fromSq % 8)) === 2) {
        san = (toSq % 8) === 6 ? 'O-O' : 'O-O-O';
    } else if (type === 'p') {
        if (isCapture) san += uci[0] + 'x';
        san += toCoord;
        if (uci.length === 5) san += '=' + uci[4].toUpperCase();
    } else {
        san += type.toUpperCase();
        const sameTarget = prevLegalMoves.filter((m) => {
            if (m.slice(2, 4) !== toCoord) return false;
            const otherFrom = coordToSquare(m.slice(0, 2));
            return otherFrom !== fromSq && prevGrid[otherFrom] === piece;
        });
        if (sameTarget.length > 0) {
            const sameFile = sameTarget.some((m) => m[0] === uci[0]);
            const sameRank = sameTarget.some((m) => m[1] === uci[1]);
            if (!sameFile) san += uci[0];
            else if (!sameRank) san += uci[1];
            else san += uci.slice(0, 2);
        }
        if (isCapture) san += 'x';
        san += toCoord;
    }

    if (nextStatus === 'checkmate') san += '#';
    else if (nextInCheck) san += '+';
    return san;
}

function updateFromResponse(data, animate = false) {
    if (!data || !data.ok) return;
    const prevGrid = parseFenBoard(state.fen);
    const prevLegal = state.legalMoves;
    const prevLen = state.moveHistory.length;

    state.fen = data.fen;
    state.turn = data.turn;
    state.status = data.status;
    state.inCheck = data.inCheck;
    state.evalCp = data.evalCp || 0;
    state.legalMoves = data.legalMoves || [];
    state.viewPly = null;

    if (Array.isArray(data.moveHistory)) {
        state.moveHistory = data.moveHistory;
    }
    if (state.moveHistory.length === 0) {
        state.sanHistory = [];
        state.fenHistory = [data.fen];
    } else {
        if (state.sanHistory.length < state.moveHistory.length && data.lastMove) {
            state.sanHistory.push(uciToSan(data.lastMove, prevGrid, prevLegal, data.status, data.inCheck));
        }
        if (state.fenHistory.length <= state.moveHistory.length) {
            state.fenHistory.push(data.fen);
        }
    }

    if (data.lastMove) {
        state.lastMove = data.lastMove;
    } else if (state.moveHistory.length === 0) {
        state.lastMove = '';
    }

    if (data.depth !== undefined && data.nodes !== undefined) {
        state.lastEngineStats = {
            depth: data.depth,
            nodes: data.nodes,
            nps: data.nps || 0,
            timeMs: data.timeMs || 0
        };
    }

    state.hintMove = '';
    renderAll();

    if (animate && data.lastMove && data.lastMove.length >= 4) {
        const fromSq = coordToSquare(data.lastMove.slice(0, 2));
        const toSq = coordToSquare(data.lastMove.slice(2, 4));
        const wasCapture = animateMoveEffects(fromSq, toSq, data.lastMove, prevGrid);
        if (['checkmate', 'stalemate', 'draw'].includes(state.status)) {
            playSound('end');
        } else if (state.inCheck) {
            playSound('check');
        } else {
            playSound(wasCapture ? 'capture' : 'move');
        }
    }
}

function animateMoveEffects(fromSq, toSq, uci, prevGrid) {
    animatePieceSlide(fromSq, toSq);
    let wasCapture = false;

    if (prevGrid) {
        const movedPiece = prevGrid[fromSq];
        const targetPiece = prevGrid[toSq];
        const isEnPassant = movedPiece && movedPiece.toLowerCase() === 'p' &&
                            (fromSq % 8 !== toSq % 8) && !targetPiece;
        if (targetPiece || isEnPassant) {
            wasCapture = true;
            spawnCaptureBurst(toSq);
        }

        // Also animate rook slide on castling
        if (movedPiece && movedPiece.toLowerCase() === 'k' && Math.abs((toSq % 8) - (fromSq % 8)) === 2) {
            const rookMoves = { 6: [7, 5], 2: [0, 3], 62: [63, 61], 58: [56, 59] };
            const rm = rookMoves[toSq];
            if (rm) animatePieceSlide(rm[0], rm[1]);
        }
    }

    if (uci.length === 5) {
        const targetSqEl = el.board.querySelector(`[data-sq="${toSq}"]`);
        const pieceEl = targetSqEl ? targetSqEl.querySelector('.piece-wrapper') : null;
        if (pieceEl) {
            pieceEl.classList.add('promote-pop');
            setTimeout(() => pieceEl.classList.remove('promote-pop'), 300);
        }
    }

    return wasCapture;
}

function spawnCaptureBurst(sq) {
    const sqEl = el.board.querySelector(`[data-sq="${sq}"]`);
    if (!sqEl) return;
    const fx = document.createElement('div');
    fx.className = 'capture-fx';
    sqEl.appendChild(fx);
    setTimeout(() => fx.remove(), 360);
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

function isReviewingHistory() {
    return state.viewPly !== null && state.viewPly < state.fenHistory.length - 1;
}

function activeDisplayFen() {
    if (state.viewPly !== null && state.fenHistory[state.viewPly]) {
        return state.fenHistory[state.viewPly];
    }
    return state.fen;
}

function activeDisplayLastMove() {
    if (state.viewPly !== null) {
        return state.viewPly > 0 ? (state.moveHistory[state.viewPly - 1] || '') : '';
    }
    return state.lastMove;
}

function renderAll() {
    renderBoard();
    renderBoardOverlay();
    renderEvalBar();
    renderPlayers();
    renderMoves();
    renderEngineStats();
    renderStatus();
}

function formatCompactNum(n) {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
    return String(n);
}

function renderEngineStats() {
    if (!el.engineStats) return;
    if (!state.lastEngineStats) {
        el.engineStats.textContent = 'Ready';
        return;
    }
    const { depth, nodes, nps, timeMs } = state.lastEngineStats;
    const parts = [`d${depth}`, `${formatCompactNum(nodes)} nodes`];
    if (nps > 0) parts.push(`${formatCompactNum(nps)} nps`);
    if (timeMs > 0) parts.push(`${timeMs}ms`);
    el.engineStats.textContent = parts.join(' · ');
}

function squareCenterOverlay(sq) {
    const rank = Math.floor(sq / 8);
    const file = sq % 8;
    const row = state.flipped ? rank : 7 - rank;
    const col = state.flipped ? 7 - file : file;
    return { x: col * 100 + 50, y: row * 100 + 50 };
}

function renderBoardOverlay() {
    if (!el.boardOverlay) return;
    el.boardOverlay.innerHTML = '';
    if (!state.hintMove || state.hintMove.length < 4) return;

    const fromSq = coordToSquare(state.hintMove.slice(0, 2));
    const toSq = coordToSquare(state.hintMove.slice(2, 4));
    if (fromSq < 0 || toSq < 0) return;

    const p1 = squareCenterOverlay(fromSq);
    const p2 = squareCenterOverlay(toSq);
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy);
    if (len < 1) return;

    const ux = dx / len;
    const uy = dy / len;
    const endX = p2.x - ux * 18;
    const endY = p2.y - uy * 18;

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', String(p1.x));
    line.setAttribute('y1', String(p1.y));
    line.setAttribute('x2', String(endX));
    line.setAttribute('y2', String(endY));
    line.setAttribute('class', 'hint-arrow');

    const headLen = 28;
    const headWidth = 17;
    const bx = p2.x - ux * headLen;
    const by = p2.y - uy * headLen;
    const px = -uy * headWidth;
    const py = ux * headWidth;

    const head = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    head.setAttribute('points', `${p2.x},${p2.y} ${bx + px},${by + py} ${bx - px},${by - py}`);
    head.setAttribute('class', 'hint-arrow-head');

    el.boardOverlay.append(line, head);
}

function renderBoard() {
    const grid = parseFenBoard(activeDisplayFen());
    el.board.innerHTML = '';

    const shownLastMove = activeDisplayLastMove();
    const lastFrom = shownLastMove ? coordToSquare(shownLastMove.slice(0, 2)) : -1;
    const lastTo = shownLastMove ? coordToSquare(shownLastMove.slice(2, 4)) : -1;
    const hintFrom = state.hintMove ? coordToSquare(state.hintMove.slice(0, 2)) : -1;
    const hintTo = state.hintMove ? coordToSquare(state.hintMove.slice(2, 4)) : -1;

    const legalTargets = new Set();
    if (state.selectedSq !== null && !isReviewingHistory()) {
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
            if (state.premove && (sq === state.premove.fromSq || sq === state.premove.toSq)) {
                sqEl.classList.add('premove-sq');
            }

            const piece = grid[sq];
            if (!isReviewingHistory() && state.inCheck && piece === kingChar) {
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
    if (el.topPlayer) el.topPlayer.classList.toggle('active-player', !isEnded && state.turn === topColor);
    if (el.bottomPlayer) el.bottomPlayer.classList.toggle('active-player', !isEnded && state.turn === bottomColor);
}

function renderMoves() {
    el.movesList.innerHTML = '';
    const currentPly = state.viewPly !== null ? state.viewPly : state.moveHistory.length;

    for (let i = 0; i < state.moveHistory.length; i += 2) {
        const row = document.createElement('div');
        row.className = 'move-row';

        const num = document.createElement('span');
        num.className = 'move-num';
        num.textContent = `${Math.floor(i / 2) + 1}.`;

        const w = document.createElement('span');
        const wPly = i + 1;
        w.className = `move-cell ${i === state.moveHistory.length - 1 ? 'latest' : ''} ${currentPly === wPly ? 'active-ply' : ''}`;
        w.textContent = state.sanHistory[i] || state.moveHistory[i];
        w.addEventListener('click', () => setViewPly(wPly));

        const b = document.createElement('span');
        const bMove = state.sanHistory[i + 1] || state.moveHistory[i + 1] || '';
        const bPly = i + 2;
        b.className = `move-cell ${i + 1 === state.moveHistory.length - 1 ? 'latest' : ''} ${bMove && currentPly === bPly ? 'active-ply' : ''}`;
        b.textContent = bMove;
        if (bMove) {
            b.addEventListener('click', () => setViewPly(bPly));
        }

        row.append(num, w, b);
        el.movesList.appendChild(row);
    }

    if (state.viewPly === null) {
        el.movesList.scrollTop = el.movesList.scrollHeight;
    }

    if (el.navFirst) {
        const maxPly = state.fenHistory.length - 1;
        el.navFirst.disabled = currentPly <= 0;
        el.navPrev.disabled = currentPly <= 0;
        el.navNext.disabled = currentPly >= maxPly;
        el.navLast.disabled = currentPly >= maxPly;
    }
}

function setViewPly(ply) {
    const maxPly = state.fenHistory.length - 1;
    const clamped = Math.max(0, Math.min(maxPly, ply));
    state.viewPly = (clamped === maxPly) ? null : clamped;
    state.selectedSq = null;
    renderAll();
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
    if (state.gameOverDismissed) return;
    el.gameOverTitle.textContent = title;
    el.gameOverSubtitle.textContent = subtitle;
    el.gameOverModal.classList.remove('hidden');
}

function hideGameOver() {
    state.gameOverDismissed = true;
    el.gameOverModal.classList.add('hidden');
}

function canHumanMove() {
    if (state.busy || isReviewingHistory()) return false;
    if (['checkmate', 'stalemate', 'draw'].includes(state.status)) return false;
    if (state.mode === 'automated') return false;
    if (state.mode === 'vs-ai' && state.turn !== state.playerSide) return false;
    return true;
}

function canPremove() {
    return state.mode === 'vs-ai' && state.busy && !isReviewingHistory() &&
           !['checkmate', 'stalemate', 'draw'].includes(state.status);
}

function onSquareClick(sq, piece) {
    if (canPremove()) {
        const isMyPiece = piece && ((state.playerSide === 'white' && piece === piece.toUpperCase()) ||
                                    (state.playerSide === 'black' && piece === piece.toLowerCase()));
        if (state.selectedSq === null) {
            if (isMyPiece) {
                state.selectedSq = sq;
                state.premove = null;
                renderBoard();
            } else if (state.premove) {
                state.premove = null;
                renderBoard();
            }
        } else if (state.selectedSq === sq) {
            state.selectedSq = null;
            state.premove = null;
            renderBoard();
        } else {
            state.premove = { fromSq: state.selectedSq, toSq: sq };
            state.selectedSq = null;
            renderBoard();
        }
        return;
    }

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

    localSyncCount++;
    let data;
    try {
        data = await apiCommand(`move ${uci}`);
        state.busy = false;

        if (data.ok) {
            state.moveHistory.push(uci);
            updateFromResponse(data, animate);
        } else {
            renderAll();
        }
    } finally {
        localSyncCount--;
    }

    if (data && data.ok && state.mode === 'vs-ai' && !['checkmate', 'stalemate', 'draw'].includes(state.status)) {
        await triggerAiMove();
    }
}

async function triggerAiMove() {
    if (['checkmate', 'stalemate', 'draw'].includes(state.status)) return;
    state.busy = true;
    renderStatus();
    el.topAvatar.classList.add('thinking-pulse');

    localSyncCount++;
    try {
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
    } finally {
        localSyncCount--;
    }

    if (state.premove && state.mode === 'vs-ai' && state.turn === state.playerSide &&
        !['checkmate', 'stalemate', 'draw'].includes(state.status)) {
        const pm = state.premove;
        state.premove = null;
        const prefix = squareToCoord(pm.fromSq) + squareToCoord(pm.toSq);
        const match = state.legalMoves.find((m) => m === prefix || m === prefix + 'q');
        if (match) {
            await executePlayerMove(match, true);
        } else {
            renderBoard();
        }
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
    state.premove = null;
    state.moveHistory = [];
    state.sanHistory = [];
    state.fenHistory = ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'];
    state.viewPly = null;
    state.lastEngineStats = null;
    state.lastMove = '';
    state.hintMove = '';
    state.gameOverDismissed = false;
    state.autoPaused = false;
    el.pauseBtn.textContent = 'Pause';
    el.gameOverModal.classList.add('hidden');
    el.promoModal.classList.add('hidden');

    localSyncCount++;
    try {
        const data = await apiCommand('reset');
        updateFromResponse(data);
    } finally {
        localSyncCount--;
    }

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
    try { localStorage.setItem('chessy.elo', String(state.elo)); } catch (_) {}
    renderPlayers();
});

el.speedSlider.addEventListener('input', (e) => {
    state.autoDelay = Number(e.target.value);
    el.speedValue.textContent = `${state.autoDelay}ms`;
});

document.getElementById('board-theme').addEventListener('change', (e) => {
    el.board.className = `chessboard theme-${e.target.value}`;
    try { localStorage.setItem('chessy.theme', e.target.value); } catch (_) {}
});

el.board.addEventListener('contextmenu', (e) => {
    if (state.premove || state.selectedSq !== null) {
        e.preventDefault();
        state.premove = null;
        state.selectedSq = null;
        renderBoard();
    }
});

document.getElementById('new-game-btn').addEventListener('click', startNewGame);
document.getElementById('gameover-new-btn').addEventListener('click', startNewGame);
el.gameOverCloseBtn.addEventListener('click', hideGameOver);
el.gameOverModal.addEventListener('click', (e) => {
    if (e.target === el.gameOverModal) hideGameOver();
});

document.getElementById('flip-btn').addEventListener('click', () => {
    state.flipped = !state.flipped;
    el.board.classList.remove('flipping');
    void el.board.offsetWidth;
    el.board.classList.add('flipping');
    renderAll();
});

el.hintBtn.addEventListener('click', async () => {
    if (state.busy || ['checkmate', 'stalemate', 'draw'].includes(state.status)) return;
    if (isReviewingHistory()) setViewPly(state.fenHistory.length - 1);
    state.busy = true;
    renderStatus();
    const res = await apiCommand(`hint elo ${state.elo}`);
    state.busy = false;
    if (res.ok && res.bestMove) {
        state.hintMove = res.bestMove;
        if (res.depth !== undefined && res.nodes !== undefined) {
            state.lastEngineStats = {
                depth: res.depth,
                nodes: res.nodes,
                nps: res.nps || 0,
                timeMs: res.timeMs || 0
            };
        }
    }
    renderAll();
});

el.soundBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    try { localStorage.setItem('chessy.sound', state.soundEnabled ? '1' : '0'); } catch (_) {}
    el.soundBtn.classList.toggle('muted', !state.soundEnabled);
    el.soundIconOn.classList.toggle('hidden', !state.soundEnabled);
    el.soundIconOff.classList.toggle('hidden', state.soundEnabled);
});

el.copyFenBtn.addEventListener('click', async () => {
    const fen = activeDisplayFen();
    try {
        await navigator.clipboard.writeText(fen);
        const orig = el.copyFenBtn.textContent;
        el.copyFenBtn.textContent = 'Copied';
        setTimeout(() => { el.copyFenBtn.textContent = orig; }, 1100);
    } catch (_) {}
});

el.loadFenBtn.addEventListener('click', async () => {
    const fen = window.prompt('Paste FEN position:', activeDisplayFen());
    if (!fen || !fen.trim()) return;
    localSyncCount++;
    try {
        const res = await apiCommand(`fen ${fen.trim()}`);
        if (res.ok) {
            state.moveHistory = [];
            state.sanHistory = [];
            state.fenHistory = [res.fen];
            state.premove = null;
            updateFromResponse(res);
        } else {
            window.alert(res.error || 'Invalid FEN');
        }
    } finally {
        localSyncCount--;
    }
});

el.copyPgnBtn.addEventListener('click', async () => {
    const moves = [];
    for (let i = 0; i < state.sanHistory.length; i += 2) {
        const n = Math.floor(i / 2) + 1;
        const w = state.sanHistory[i];
        const b = state.sanHistory[i + 1];
        moves.push(b ? `${n}. ${w} ${b}` : `${n}. ${w}`);
    }
    let resultTag = '*';
    if (state.status === 'checkmate') resultTag = state.turn === 'white' ? '0-1' : '1-0';
    else if (state.status === 'stalemate' || state.status === 'draw') resultTag = '1/2-1/2';
    const pgn = `[Event "Chessy Game"]\n[Result "${resultTag}"]\n\n${moves.join(' ')} ${resultTag}`.trim();
    try {
        await navigator.clipboard.writeText(pgn);
        const orig = el.copyPgnBtn.textContent;
        el.copyPgnBtn.textContent = 'Copied';
        setTimeout(() => { el.copyPgnBtn.textContent = orig; }, 1100);
    } catch (_) {}
});

el.navFirst.addEventListener('click', () => setViewPly(0));
el.navPrev.addEventListener('click', () => {
    const cur = state.viewPly !== null ? state.viewPly : state.fenHistory.length - 1;
    setViewPly(cur - 1);
});
el.navNext.addEventListener('click', () => {
    const cur = state.viewPly !== null ? state.viewPly : state.fenHistory.length - 1;
    setViewPly(cur + 1);
});
el.navLast.addEventListener('click', () => setViewPly(state.fenHistory.length - 1));

window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.key === 'ArrowLeft') {
        e.preventDefault();
        el.navPrev.click();
    } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        el.navNext.click();
    } else if (e.key === 'Home') {
        e.preventDefault();
        el.navFirst.click();
    } else if (e.key === 'End') {
        e.preventDefault();
        el.navLast.click();
    } else if (e.key === 'f' || e.key === 'F') {
        document.getElementById('flip-btn').click();
    } else if (e.key === 'h' || e.key === 'H') {
        if (!el.hintBtn.classList.contains('hidden')) el.hintBtn.click();
    } else if (e.key === 'Escape') {
        if (!el.gameOverModal.classList.contains('hidden')) hideGameOver();
    } else if (e.key === 'm' || e.key === 'M') {
        el.soundBtn.click();
    }
});

el.pauseBtn.addEventListener('click', () => {
    state.autoPaused = !state.autoPaused;
    el.pauseBtn.textContent = state.autoPaused ? 'Resume' : 'Pause';
    if (!state.autoPaused) scheduleAutoStep();
    else stopAutoLoop();
});

// Live sync with external API clients via SSE
if (typeof EventSource !== 'undefined') {
    const evtSource = new EventSource('/api/events');
    evtSource.addEventListener('state', (e) => {
        if (localSyncCount > 0) return;
        try {
            const data = JSON.parse(e.data);
            if (!data || !data.ok || data.source === 'ui') return;
            if (data.fen !== state.fen || (data.lastMove || '') !== state.lastMove) {
                updateFromResponse(data, Boolean(data.lastMove));
            }
        } catch (_) {}
    });
}

// Boot (restore preferences)
try {
    const savedElo = localStorage.getItem('chessy.elo');
    if (savedElo) state.elo = Math.max(100, Math.min(2200, Number(savedElo)));
    const savedTheme = localStorage.getItem('chessy.theme');
    if (savedTheme && ['green', 'brown', 'blue'].includes(savedTheme)) {
        document.getElementById('board-theme').value = savedTheme;
        el.board.className = `chessboard theme-${savedTheme}`;
    }
    const savedSound = localStorage.getItem('chessy.sound');
    if (savedSound === '0') {
        state.soundEnabled = false;
        el.soundBtn.classList.add('muted');
        el.soundIconOn.classList.add('hidden');
        el.soundIconOff.classList.remove('hidden');
    }
} catch (_) {}

el.eloSlider.value = String(state.elo);
el.eloValue.textContent = String(state.elo);
startNewGame();
