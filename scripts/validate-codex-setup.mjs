import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const failures = [];
const read = (file) => readFile(path.join(root, file), "utf8");
const requireMatch = (file, content, pattern, message) => {
  if (!pattern.test(content)) failures.push(`${file}: ${message}`);
};

const skillEntries = (await readdir(path.join(root, ".agents/skills"), { withFileTypes: true }))
  .filter((entry) => entry.isDirectory());
for (const entry of skillEntries) {
  const file = `.agents/skills/${entry.name}/SKILL.md`;
  const content = await read(file);
  requireMatch(file, content, /^---\r?\n[\s\S]+?\r?\n---/, "invalid frontmatter");
  requireMatch(file, content, new RegExp(`^name: ${entry.name}$`, "m"), "name does not match directory");
  requireMatch(file, content, /^description: .{20,1024}$/m, "invalid description");
  for (const heading of ["Purpose", "Inputs", "Instructions", "Expected Output", "Verification", "Boundaries"]) {
    requireMatch(file, content, new RegExp(`^## ${heading}$`, "m"), `missing ${heading} section`);
  }
}

const agents = (await readdir(path.join(root, ".codex/agents")))
  .filter((name) => name.endsWith(".toml"));
for (const name of agents) {
  const file = `.codex/agents/${name}`;
  const content = await read(file);
  for (const field of ["name", "description", "developer_instructions"]) {
    requireMatch(file, content, new RegExp(`^${field}\\s*=`, "m"), `missing ${field}`);
  }
}

const prompts = (await readdir(path.join(root, "docs/prompts"))).filter((name) => name.endsWith(".md"));
for (const name of prompts) {
  const file = `docs/prompts/${name}`;
  const content = await read(file);
  for (const heading of ["Responsible agent", "Required skills", "MCPs that may be used", "Inspect", "May modify", "Must not modify", "Verification", "Required report"]) {
    requireMatch(file, content, new RegExp(`^## ${heading}$`, "m"), `missing ${heading} section`);
  }
}

if (skillEntries.length !== 4) failures.push(`expected 4 skills, found ${skillEntries.length}`);
if (agents.length !== 6) failures.push(`expected 6 agents, found ${agents.length}`);
if (prompts.length !== 15) failures.push(`expected 15 prompts, found ${prompts.length}`);
requireMatch(".codex/config.toml", await read(".codex/config.toml"), /^\[agents\][\s\S]*^enabled = true$/m, "agents not enabled");

if (failures.length) {
  console.error(failures.map((item) => `- ${item}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Codex setup valid: ${skillEntries.length} skills, ${agents.length} agents, ${prompts.length} prompts.`);
}
