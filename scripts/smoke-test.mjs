#!/usr/bin/env node
/**
 * 全流程冒烟：install 后由 npm run smoke 调用
 * 1) astro build  2) preview  3) HTTP 200 + 关键文案
 */
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const PORT = 4173;
const routes = [
  { path: '/', must: '刘远新' },
  { path: '/journey/', must: '生平档案' },
  { path: '/education/', must: '求学' },
  { path: '/work/', must: '工作' },
  { path: '/life/', must: '生活' },
  { path: '/awards/', must: '奖项与证书' },
  { path: '/creations/', must: '个人作品' },
  { path: '/blog/', must: '创作' },
  { path: '/projects/', must: '作品集' },
  { path: '/en/', must: 'Yuanxin Liu' },
  { path: '/en/journey/', must: 'Life archive' },
  { path: '/en/work/', must: 'Core strengths' },
  { path: '/en/creations/', must: 'Personal Creations' },
];

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: 'inherit', shell: true, ...opts });
    child.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exit ${code}`))));
  });
}

async function fetchText(url) {
  const res = await fetch(url);
  const text = await res.text();
  return { status: res.status, text };
}

async function waitForServer(base, timeoutMs = 60_000) {
  const start = Date.now();
  let lastErr = '';
  while (Date.now() - start < timeoutMs) {
    try {
      const { status } = await fetchText(`${base}/`);
      if (status === 200) return;
    } catch (e) {
      lastErr = e?.message || String(e);
    }
    await sleep(500);
  }
  throw new Error(`preview not ready at ${base} (${lastErr})`);
}

async function main() {
  console.log('== smoke: build ==');
  await run('npm', ['run', 'build']);

  console.log('== smoke: preview ==');
  const preview = spawn(
    'npm',
    ['run', 'preview', '--', '--host', '127.0.0.1', '--port', String(PORT)],
  {
    shell: true,
    stdio: 'ignore',
    detached: process.platform !== 'win32',
  },
  );

  const base = `http://127.0.0.1:${PORT}`;
  await waitForServer(base);
  try {
    for (const { path, must } of routes) {
      const { status, text } = await fetchText(`${base}${path}`);
      if (status !== 200) throw new Error(`${path} status ${status}`);
      if (!text.includes(must)) throw new Error(`${path} missing marker: ${must}`);
      console.log(`OK ${path}`);
    }
    console.log('== smoke: PASS ==');
  } finally {
    if (process.platform === 'win32') {
      spawn('taskkill', ['/pid', String(preview.pid), '/f', '/t'], { shell: true, stdio: 'ignore' });
    } else {
      process.kill(-preview.pid, 'SIGTERM');
    }
  }
}

main().catch((err) => {
  console.error('== smoke: FAIL ==', err.message || err);
  process.exit(1);
});