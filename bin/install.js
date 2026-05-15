#!/usr/bin/env node

const fs = require("fs");
const os = require("os");
const path = require("path");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "local-client-prospector");

const targets = [
  { label: "Codex", dir: path.join(os.homedir(), ".codex", "skills", "local-client-prospector") },
  { label: "Claude", dir: path.join(os.homedir(), ".claude", "skills", "local-client-prospector") },
];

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

const args = new Set(process.argv.slice(2));
const onlyCodex = args.has("--codex");
const onlyClaude = args.has("--claude");

const selected = targets.filter(({ label }) => {
  if (onlyCodex && !onlyClaude) return label === "Codex";
  if (onlyClaude && !onlyCodex) return label === "Claude";
  return true;
});

for (const { label, dir } of selected) {
  fs.rmSync(dir, { recursive: true, force: true });
  copyDir(source, dir);
  console.log(`Installed ${label} skill: ${dir}`);
}

console.log("Restart your assistant or start a new session if the skill does not appear immediately.");
