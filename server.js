const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const readline = require('readline');

const PORT = Number(process.env.PORT || 3000);
const DEFAULT_ENGINE = path.resolve(__dirname, '..', 'Chessy', 'build', 'chessy');

function getEnginePath() {
    const idx = process.argv.indexOf('--engine');
    if (idx !== -1 && process.argv[idx + 1]) {
        return path.resolve(process.argv[idx + 1]);
    }
    return process.env.CHESSY_BIN || DEFAULT_ENGINE;
}

const ENGINE_PATH = getEnginePath();
const PUBLIC_DIR = path.join(__dirname, 'public');

class EngineBridge {
    constructor(binaryPath) {
        this.binaryPath = binaryPath;
        this.proc = null;
        this.rl = null;
        this.queue = [];
        this.busy = false;
        this.start();
    }

    start() {
        if (!fs.existsSync(this.binaryPath)) {
            throw new Error(`Engine binary not found at: ${this.binaryPath}`);
        }

        this.proc = spawn(this.binaryPath, ['--mode', 'api'], {
            stdio: ['pipe', 'pipe', 'pipe']
        });

        this.rl = readline.createInterface({ input: this.proc.stdout });

        this.rl.on('line', (line) => {
            const current = this.queue.shift();
            this.busy = false;
            if (current) {
                try {
                    current.resolve(JSON.parse(line));
                } catch (err) {
                    current.reject(new Error(`Invalid JSON from engine: ${line}`));
                }
            }
            this.flush();
        });

        this.proc.stderr.on('data', (chunk) => {
            process.stderr.write(`[chessy] ${chunk}`);
        });

        this.proc.on('exit', (code) => {
            while (this.queue.length > 0) {
                const pending = this.queue.shift();
                pending.reject(new Error(`Engine exited with code ${code}`));
            }
            this.busy = false;
            this.proc = null;
        });
    }

    send(command) {
        return new Promise((resolve, reject) => {
            if (!this.proc) {
                try {
                    this.start();
                } catch (err) {
                    return reject(err);
                }
            }
            this.queue.push({ command, resolve, reject });
            this.flush();
        });
    }

    flush() {
        if (this.busy || this.queue.length === 0 || !this.proc) {
            return;
        }
        this.busy = true;
        const { command } = this.queue[0];
        this.proc.stdin.write(command.trim() + '\n');
    }

    close() {
        if (this.proc) {
            try {
                this.proc.stdin.write('quit\n');
            } catch (_) {}
            this.proc.kill();
            this.proc = null;
        }
    }
}

const engine = new EngineBridge(ENGINE_PATH);

const gameState = {
    moveHistory: [],
    lastState: null
};

const sseClients = new Set();

function broadcastSse(event, data) {
    const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    for (const res of sseClients) {
        try {
            res.write(payload);
        } catch (_) {
            sseClients.delete(res);
        }
    }
}

function trackAndEnrichResult(cmd, result, source = 'external') {
    if (!result || !result.ok) return result;
    const verb = cmd.split(/\s+/)[0].toLowerCase();

    if (verb === 'reset' || verb === 'fen') {
        gameState.moveHistory = [];
    } else if ((verb === 'move' || verb === 'ai') && result.lastMove) {
        gameState.moveHistory.push(result.lastMove);
    }

    if (verb !== 'hint') {
        const enriched = {
            ...result,
            moveHistory: [...gameState.moveHistory],
            plyCount: gameState.moveHistory.length,
            source
        };
        gameState.lastState = enriched;
        if (verb === 'move' || verb === 'ai' || verb === 'reset' || verb === 'fen') {
            broadcastSse('state', enriched);
        }
        return enriched;
    }

    broadcastSse('hint', { ...result, source });
    return result;
}

async function executeEngineCommand(cmd, source = 'external') {
    const result = await engine.send(cmd);
    return trackAndEnrichResult(cmd, result, source);
}

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.json': 'application/json; charset=utf-8'
};

function setCorsHeaders(res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sendJson(res, status, payload) {
    setCorsHeaders(res);
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk;
            if (body.length > 16384) {
                req.destroy();
                reject(new Error('Request body too large'));
            }
        });
        req.on('end', () => {
            try {
                resolve(JSON.parse(body || '{}'));
            } catch (err) {
                reject(new Error('Invalid JSON body'));
            }
        });
        req.on('error', reject);
    });
}

const server = http.createServer(async (req, res) => {
    const reqUrl = (req.url || '/').split('?')[0];

    if (req.method === 'OPTIONS') {
        setCorsHeaders(res);
        res.writeHead(204);
        return res.end();
    }

    if (req.method === 'GET' && reqUrl === '/api/events') {
        setCorsHeaders(res);
        res.writeHead(200, {
            'Content-Type': 'text/event-stream; charset=utf-8',
            'Cache-Control': 'no-cache',
            Connection: 'keep-alive'
        });
        sseClients.add(res);
        try {
            const current = gameState.lastState || await executeEngineCommand('state');
            res.write(`event: state\ndata: ${JSON.stringify(current)}\n\n`);
        } catch (_) {}
        req.on('close', () => sseClients.delete(res));
        return;
    }

    if (req.method === 'GET' && reqUrl === '/api/state') {
        try {
            const result = await executeEngineCommand('state');
            return sendJson(res, 200, result);
        } catch (err) {
            return sendJson(res, 500, { ok: false, error: err.message });
        }
    }

    if (req.method === 'GET' && reqUrl === '/api/history') {
        try {
            const current = gameState.lastState || await executeEngineCommand('state');
            return sendJson(res, 200, {
                ok: true,
                fen: current.fen,
                plyCount: gameState.moveHistory.length,
                moveHistory: [...gameState.moveHistory]
            });
        } catch (err) {
            return sendJson(res, 500, { ok: false, error: err.message });
        }
    }

    if (req.method === 'GET' && reqUrl === '/api/pgn') {
        try {
            const current = gameState.lastState || await executeEngineCommand('state');
            const moves = [];
            for (let i = 0; i < gameState.moveHistory.length; i += 2) {
                const n = Math.floor(i / 2) + 1;
                const w = gameState.moveHistory[i];
                const b = gameState.moveHistory[i + 1];
                moves.push(b ? `${n}. ${w} ${b}` : `${n}. ${w}`);
            }
            let resultTag = '*';
            if (current.status === 'checkmate') {
                resultTag = current.turn === 'white' ? '0-1' : '1-0';
            } else if (current.status === 'stalemate' || current.status === 'draw') {
                resultTag = '1/2-1/2';
            }
            const pgn = `[Event "Chessy Game"]\n[Result "${resultTag}"]\n\n${moves.join(' ')} ${resultTag}`.trim();
            return sendJson(res, 200, {
                ok: true,
                pgn,
                result: resultTag,
                plyCount: gameState.moveHistory.length,
                moveHistory: [...gameState.moveHistory],
                fen: current.fen
            });
        } catch (err) {
            return sendJson(res, 500, { ok: false, error: err.message });
        }
    }

    if (req.method === 'POST' && reqUrl.startsWith('/api/')) {
        try {
            const parsed = await readJsonBody(req);
            let cmd = '';

            if (reqUrl === '/api/command') {
                cmd = String(parsed.command || '').trim();
                if (!cmd) return sendJson(res, 400, { ok: false, error: 'Missing command' });
            } else if (reqUrl === '/api/move') {
                const move = String(parsed.move || '').trim();
                if (!move) return sendJson(res, 400, { ok: false, error: 'Missing move' });
                cmd = `move ${move}`;
            } else if (reqUrl === '/api/ai') {
                if (parsed.elo !== undefined) cmd = `ai elo ${Number(parsed.elo)}`;
                else if (parsed.depth !== undefined) cmd = `ai ${Number(parsed.depth)}`;
                else cmd = 'ai';
            } else if (reqUrl === '/api/hint' || reqUrl === '/api/analyze') {
                if (parsed.elo !== undefined) cmd = `hint elo ${Number(parsed.elo)}`;
                else if (parsed.depth !== undefined) cmd = `hint ${Number(parsed.depth)}`;
                else cmd = 'hint';
            } else if (reqUrl === '/api/fen') {
                const fen = String(parsed.fen || '').trim();
                if (!fen) return sendJson(res, 400, { ok: false, error: 'Missing fen' });
                cmd = `fen ${fen}`;
            } else if (reqUrl === '/api/reset') {
                cmd = 'reset';
            } else {
                return sendJson(res, 404, { ok: false, error: 'Unknown API endpoint' });
            }

            const source = parsed.source === 'ui' ? 'ui' : 'external';
            const result = await executeEngineCommand(cmd, source);
            return sendJson(res, 200, result);
        } catch (err) {
            return sendJson(res, 500, { ok: false, error: err.message });
        }
    }

    if (req.method === 'GET') {
        const reqPath = reqUrl === '/' ? '/index.html' : reqUrl;
        const filePath = path.normalize(path.join(PUBLIC_DIR, reqPath));
        if (!filePath.startsWith(PUBLIC_DIR)) {
            res.writeHead(403);
            return res.end('Forbidden');
        }

        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(404);
                return res.end('Not found');
            }
            const ext = path.extname(filePath);
            res.writeHead(200, {
                'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
                'Cache-Control': 'no-store'
            });
            res.end(content);
        });
        return;
    }

    res.writeHead(405);
    res.end('Method not allowed');
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`Chessy-UI running at http://127.0.0.1:${PORT}`);
    console.log(`Connected to engine: ${ENGINE_PATH}`);
});

function shutdown() {
    engine.close();
    server.close(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
