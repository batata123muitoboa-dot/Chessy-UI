# <div align="center">Chessy-UI</div>

<p align="center">
  A web-based graphical interface for the Chessy chess engine.<br>
  Powered by <a href="https://github.com/batata123muitoboa-dot/Chessy">Chessy</a>.
</p>

## Requirements

- [Chessy](https://github.com/batata123muitoboa-dot/Chessy) compiled with API mode support.
- Node.js.
- A modern web browser.

## Build & Run

Make sure the Chessy engine is compiled and available at `../Chessy/build/chessy`.

Start the interface:

```bash
./start.sh
```

```cmd
.\start.bat
```

Or run the server directly:

```bash
node server.js
```

Open your browser and visit:

```text
http://127.0.0.1:3000
```

## Configuration

### Custom Port

Set the `PORT` environment variable to use a different port:

```bash
PORT=8080 node server.js
```

### Custom Engine Path

Specify a different Chessy executable:

```bash
node server.js --engine /path/to/chessy
```

## Architecture

Chessy-UI communicates directly with the Chessy C++ engine through its JSON Lines API (`--mode api`).

The interface and engine are separate components, allowing them to be developed independently.
