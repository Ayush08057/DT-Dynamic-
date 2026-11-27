import { spawn, execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isWindows = process.platform === 'win32';

console.log('\x1b[33m%s\x1b[0m', '==========================================================');
console.log('\x1b[36m%s\x1b[0m', '   DT DYNAMIC TELEVISIONS – AURA SERIES PLATFORM');
console.log('\x1b[33m%s\x1b[0m', '==========================================================');
console.log(' Starting Backend API on http://localhost:5005 ...');
console.log(' Starting Frontend Storefront on http://localhost:5173 ...\n');

// 0. Auto-free ports if an orphaned process from a previous run is holding them
if (isWindows) {
  for (const port of [5005, 5173]) {
    try {
      const netstatOutput = execSync(`netstat -ano | findstr :${port}`, { encoding: 'utf-8' });
      for (const line of netstatOutput.trim().split('\n')) {
        if (!line.includes('LISTENING')) continue;
        const parts = line.trim().split(/\s+/);
        const pid = parts[parts.length - 1];
        if (pid && pid !== '0' && pid !== `${process.pid}`) {
          try {
            execSync(`taskkill /F /PID ${pid}`, { stdio: 'ignore' });
            console.log(`Freed port ${port} by terminating lingering process (PID ${pid}).`);
          } catch {}
        }
      }
    } catch {
      // Port is already free
    }
  }
}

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
const frontendCmd = isWindows ? 'npm.cmd run dev' : 'npm run dev';
const frontend = spawn(frontendCmd, {
  cwd: path.join(__dirname, 'FRONTEND'),
  stdio: 'pipe',
  shell: true
});

frontend.stdout.on('data', (data) => {
  process.stdout.write(`\x1b[32m[STOREFRONT]\x1b[0m  ${data}`);
});

frontend.stderr.on('data', (data) => {
  process.stderr.write(`\x1b[31m[STOREFRONT ERR]\x1b[0m ${data}`);
});

// Clean shutdown with tree-kill to prevent orphaned child processes
const killTree = (child) => {
  if (!child || !child.pid) return;
  if (isWindows) {
    try {
      execSync(`taskkill /F /T /PID ${child.pid}`, { stdio: 'ignore' });
    } catch {}
  } else {
    child.kill('SIGTERM');
  }
};

const cleanExit = () => {
  console.log('\nStopping servers...');
  killTree(backend);
  killTree(frontend);
  process.exit();
};

process.on('SIGINT', cleanExit);
process.on('SIGTERM', cleanExit);
