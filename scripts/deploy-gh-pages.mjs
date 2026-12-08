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
  const useShell = opts.shell ?? process.platform === 'win32';
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      stdio: 'inherit',
      shell: useShell,
      ...opts,
    });
    child.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exit ${code}`))));
  });
}

function runGit(args, cwd) {
  return run('git', args, { cwd, shell: false });
}

async function main() {
  console.log('== deploy: build ==');
  await run('npm', ['run', 'build'], {
    env: { ...process.env, SITE_URL, BASE_PATH },
  });

  const stage = mkdtempSync(join(tmpdir(), 'hero-neo-pages-'));
  console.log('== deploy: stage ==', stage);
  cpSync(join(process.cwd(), 'dist'), stage, { recursive: true });

  await runGit(['init'], stage);
  await runGit(['add', '-A'], stage);
  await runGit(['commit', '-m', 'deploy: hero-neo site'], stage);
  await runGit(['branch', '-M', 'gh-pages'], stage);
  await runGit(['remote', 'add', 'origin', REPO], stage);
  console.log('== deploy: push gh-pages ==');
  await runGit(['push', '-f', 'origin', 'gh-pages'], stage);

  rmSync(stage, { recursive: true, force: true });
  console.log(`== deploy: OK → ${SITE_URL}/ ==`);
}

main().catch((err) => {
  console.error('== deploy: FAIL ==', err.message || err);
  process.exit(1);
});