import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';

console.log('\x1b[33m%s\x1b[0m', '==========================================================');
console.log('\x1b[36m%s\x1b[0m', '   DT DYNAMIC TELEVISIONS – AURA SERIES PLATFORM');
console.log('\x1b[33m%s\x1b[0m', '==========================================================');
console.log(' Starting Backend API on http://localhost:5005 ...');
console.log(' Starting Frontend Storefront on http://localhost:5173 ...\n');

// 1. Launch Backend
const backend = spawn('node', ['server.js'], {
  cwd: path.join(__dirname, 'BACKEND'),
  stdio: 'pipe'
});

backend.stdout.on('data', (data) => {
  process.stdout.write(`\x1b[34m[BACKEND API]\x1b[0m ${data}`);
});

backend.stderr.on('data', (data) => {
  process.stderr.write(`\x1b[31m[BACKEND ERR]\x1b[0m ${data}`);
});

// 2. Launch Frontend (Vite)
const frontend = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(__dirname, 'FRONTEND'),
  stdio: 'pipe',
  shell: isWindows
});

frontend.stdout.on('data', (data) => {
  process.stdout.write(`\x1b[32m[STOREFRONT]\x1b[0m  ${data}`);
});

frontend.stderr.on('data', (data) => {
  process.stderr.write(`\x1b[31m[STOREFRONT ERR]\x1b[0m ${data}`);
});

// Clean shutdown
const cleanExit = () => {
  console.log('\nStopping servers...');
  backend.kill();
  frontend.kill();
  process.exit();
};

process.on('SIGINT', cleanExit);
process.on('SIGTERM', cleanExit);
