#!/usr/bin/env bun

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILL_NAME = 'html-demo';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PKG_ROOT = resolve(__dirname, '..');
const SOURCE_DIR = join(PKG_ROOT, 'skills', SKILL_NAME);

function getVersion() {
  const pkgPath = join(PKG_ROOT, 'package.json');
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  return pkg.version ?? '1.0.0';
}

function printHelp() {
  console.log(`html-demo-skill v${getVersion()}

Install the HTML Demo coding-agent skill.

Usage:
  bunx html-demo-skill [options]

Options:
  -l, --local     Install into the current project (.agents/skills/${SKILL_NAME}/)
  -f, --force     Overwrite an existing installation
  -v, --version   Show version number
  -h, --help      Show this help message

Destinations:
  Global (default)   ~/.agents/skills/${SKILL_NAME}/
  Project-specific   .agents/skills/${SKILL_NAME}/
`);
}

function countFiles(dir) {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      total += countFiles(fullPath);
    } else if (entry.isFile()) {
      total += 1;
    }
  }
  return total;
}

function main() {
  const args = process.argv.slice(2);
  let isLocal = false;
  let force = false;

  for (const arg of args) {
    if (arg === '--local' || arg === '-l') {
      isLocal = true;
    } else if (arg === '--force' || arg === '-f') {
      force = true;
    } else if (arg === '--help' || arg === '-h') {
      printHelp();
      process.exit(0);
    } else if (arg === '--version' || arg === '-v') {
      console.log(getVersion());
      process.exit(0);
    } else {
      console.error(`Unknown option: ${arg}`);
      console.error('Run with --help to see available options.');
      process.exit(1);
    }
  }

  if (!existsSync(SOURCE_DIR)) {
    console.error(`Error: Skill source directory not found at ${SOURCE_DIR}`);
    process.exit(1);
  }

  const baseDir = isLocal ? process.cwd() : homedir();
  const targetDir = join(baseDir, '.agents', 'skills', SKILL_NAME);
  const modeLabel = isLocal ? 'Project-specific' : 'Global';

  if (existsSync(targetDir)) {
    if (!force) {
      console.error(`Skill "${SKILL_NAME}" is already installed at:`);
      console.error(`  ${targetDir}`);
      console.error('');
      console.error('Refusing to overwrite existing installation. Pass --force to replace it.');
      process.exit(1);
    }
    rmSync(targetDir, { recursive: true, force: true });
  }

  mkdirSync(dirname(targetDir), { recursive: true });
  cpSync(SOURCE_DIR, targetDir, { recursive: true });

  const fileCount = countFiles(targetDir);

  console.log(`Installed "${SKILL_NAME}" skill (${modeLabel})`);
  console.log(`  Destination: ${targetDir}`);
  console.log(`  Files copied: ${fileCount}`);
  console.log('');
  console.log('Invoke it in your agent with:');
  console.log(`  $${SKILL_NAME}`);
}

main();
