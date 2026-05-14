#!/usr/bin/env node

const fs = require("fs");
const os = require("os");
const path = require("path");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "local-client-prospector");
const targetRoot = path.join(os.homedir(), ".codex", "skills");
const target = path.join(targetRoot, "local-client-prospector");

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

if (!fs.existsSync(source)) {
  console.error(`Skill source not found: ${source}`);
  process.exit(1);
}

fs.rmSync(target, { recursive: true, force: true });
copyDir(source, target);

console.log(`Installed Codex skill: ${target}`);
console.log("Restart Codex or start a new session if the skill does not appear immediately.");
