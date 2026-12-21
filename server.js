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

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.json': 'application/json; charset=utf-8'
};

function sendJson(res, status, payload) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(payload));
}

const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/api/command') {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk;
            if (body.length > 16384) req.destroy();
        });
        req.on('end', async () => {
            try {
                const parsed = JSON.parse(body || '{}');
                const cmd = String(parsed.command || '').trim();
                if (!cmd) {
                    return sendJson(res, 400, { ok: false, error: 'Missing command' });
                }
                const result = await engine.send(cmd);
                sendJson(res, 200, result);
            } catch (err) {
                sendJson(res, 500, { ok: false, error: err.message });
            }
        });
        return;
    }

    if (req.method === 'GET') {
        const reqPath = req.url === '/' ? '/index.html' : req.url.split('?')[0];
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
            res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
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
