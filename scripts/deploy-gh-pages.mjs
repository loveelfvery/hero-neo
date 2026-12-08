#!/usr/bin/env node
/**
 * 发布到 GitHub Pages（gh-pages 分支，无需 workflow 权限）
 * 线上：https://loveelfvery.github.io/hero-neo/
 */
import { spawn } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const SITE_URL = 'https://loveelfvery.github.io/hero-neo';
const BASE_PATH = '/hero-neo';
const REPO = 'https://github.com/loveelfvery/hero-neo.git';

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: 'inherit', shell: true, ...opts });
    child.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exit ${code}`))));
  });
}

async function main() {
  console.log('== deploy: build ==');
  await run('npm', ['run', 'build'], {
    env: { ...process.env, SITE_URL, BASE_PATH },
  });

  const stage = mkdtempSync(join(tmpdir(), 'hero-neo-pages-'));
  console.log('== deploy: stage ==', stage);
  cpSync(join(process.cwd(), 'dist'), stage, { recursive: true });

  await run('git', ['init'], { cwd: stage });
  await run('git', ['add', '-A'], { cwd: stage });
  await run('git', ['commit', '-m', 'Deploy Hero Neo site'], { cwd: stage });
  await run('git', ['branch', '-M', 'gh-pages'], { cwd: stage });
  await run('git', ['remote', 'add', 'origin', REPO], { cwd: stage });
  console.log('== deploy: push gh-pages ==');
  await run('git', ['push', '-f', 'origin', 'gh-pages'], { cwd: stage });

  rmSync(stage, { recursive: true, force: true });
  console.log(`== deploy: OK → ${SITE_URL}/ ==`);
}

main().catch((err) => {
  console.error('== deploy: FAIL ==', err.message || err);
  process.exit(1);
});