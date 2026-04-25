#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const packageRoot = path.resolve(path.dirname(__filename), "..");
const pluginName = "research-paper-workflow";
const sourcePlugin = path.join(packageRoot, "plugins", pluginName);
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const help = args.includes("--help") || args.includes("-h");
const list = args.includes("--list");
const installPlugin = !args.includes("--skills-only");
const installSkills = !args.includes("--plugin-only");

function readOption(name) {
  const index = args.indexOf(name);
  if (index === -1) return undefined;
  const value = args[index + 1];
  if (!value || value.startsWith("--")) {
    console.error(`Missing value for ${name}`);
    process.exit(2);
  }
  return value;
}

function usage() {
  console.log(`Research Paper Workflow Skills installer

Usage:
  research-paper-skills [options]
  npx --yes github:swordfate3/research-paper-workflow-skills [options]

Options:
  --dry-run              Print planned copy operations without writing files
  --codex-home <path>    Install into a custom Codex home directory
  --plugin-only          Install only the plugin bundle under plugins/
  --skills-only          Install only individual skills under skills/
  --list                 List bundled plugin and skills, then exit
  -h, --help             Show this help

Environment:
  CODEX_HOME             Defaults to ~/.codex when --codex-home is not set
`);
}

const codexHome = path.resolve(
  readOption("--codex-home") || process.env.CODEX_HOME || path.join(os.homedir(), ".codex"),
);
const targetPlugin = path.join(codexHome, "plugins", pluginName);
const targetSkills = path.join(codexHome, "skills");

function copyDirectory(source, target) {
  if (dryRun) {
    console.log(`[dry-run] copy ${source} -> ${target}`);
    return;
  }
  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(source, target, { recursive: true });
}

function bundledSkills() {
  const sourceSkills = path.join(sourcePlugin, "skills");
  return fs
    .readdirSync(sourceSkills, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function installBundledSkills() {
  const sourceSkills = path.join(sourcePlugin, "skills");
  for (const skillName of bundledSkills()) {
    copyDirectory(path.join(sourceSkills, skillName), path.join(targetSkills, skillName));
  }
}

function listBundledContent() {
  console.log(`Plugin: ${pluginName}`);
  console.log("Skills:");
  for (const skillName of bundledSkills()) {
    console.log(`  - ${skillName}`);
  }
}

if (help) {
  usage();
  process.exit(0);
}

if (!fs.existsSync(sourcePlugin)) {
  console.error(`Missing bundled plugin: ${sourcePlugin}`);
  process.exit(1);
}

if (list) {
  listBundledContent();
  process.exit(0);
}

if (installPlugin) {
  copyDirectory(sourcePlugin, targetPlugin);
}

if (installSkills) {
  installBundledSkills();
}

if (installPlugin) {
  console.log(`Installed ${pluginName} into ${targetPlugin}`);
}
if (installSkills) {
  console.log(`Installed skills into ${targetSkills}`);
}
