#!/usr/bin/env node
/**
 * ERP Modern Design Skills CLI Installer
 * Installs design skills (like Mullion) into projects or global agent directories.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const args = process.argv.slice(2);
let skill = 'mullion';

const sIndex = args.findIndex(a => a === '-s' || a === '--skill');
if (sIndex !== -1 && args[sIndex + 1]) {
  skill = args[sIndex + 1];
}

let isGlobal = args.includes('-g') || args.includes('--global');
let targetDir = '.';

const pIndex = args.findIndex(a => a === '-p' || a === '--project');
if (pIndex !== -1 && args[pIndex + 1]) {
  targetDir = args[pIndex + 1];
}

const sourceDir = path.resolve(__dirname, '..', 'skills', skill);

let destDir;
if (isGlobal) {
  const geminiDir = path.join(os.homedir(), '.gemini', 'config', 'skills', skill);
  const agentsDir = path.join(os.homedir(), '.agents', 'skills', skill);
  destDir = fs.existsSync(path.join(os.homedir(), '.gemini', 'config', 'skills')) ? geminiDir : agentsDir;
} else {
  destDir = path.resolve(targetDir, '.agents', 'skills', skill);
}

console.log('========================================================');
console.log('  ERP Modern Design Skills CLI Installer');
console.log(`  Skill:   ${skill}`);
console.log(`  Target:  ${destDir} (${isGlobal ? 'global' : 'project'})`);
console.log('========================================================');

function copyRecursive(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

try {
  copyRecursive(sourceDir, destDir);
  console.log(`\n✔ Successfully installed '${skill}' skill to:\n   ${destDir}\n`);
  console.log('How to use:');
  console.log(`  Ask your AI agent: "Use the ${skill} skill to style this dashboard."`);
  console.log('========================================================\n');
} catch (err) {
  console.error('Installation error:', err.message);
  process.exit(1);
}
