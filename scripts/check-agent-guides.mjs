import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const guidePaths = ["AGENTS.md", "CLAUDE.md"];
const checkedPaths = [...guidePaths, "docs/development/agent-collaboration.md"];
const claudeEntryTemplate = "# Claude Code Entry\n\nSee @AGENTS.md\n";
const agentsMaxLines = 300;
const agentsMaxBytes = 20480;
const errors = [];

async function readGuide(relativePath) {
  const bytes = await readFile(path.join(rootDir, relativePath));
  const content = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);

  if (content.charCodeAt(0) === 0xfeff) {
    errors.push(`${relativePath} contains a UTF-8 BOM`);
  }
  if (content.includes("\r")) {
    errors.push(`${relativePath} must use LF line endings`);
  }
  if (!content.endsWith("\n")) {
    errors.push(`${relativePath} is missing a final newline`);
  }

  return content;
}

function stripFencedCodeBlocks(content) {
  const lines = content.split("\n");
  const kept = [];
  let fenceChar = "";
  let fenceLen = 0;

  for (const line of lines) {
    const match = line.match(/^\s*(`{3,}|~{3,})/);
    if (match) {
      const marker = match[1];
      if (!fenceChar) {
        fenceChar = marker[0];
        fenceLen = marker.length;
        continue;
      }
      if (
        marker[0] === fenceChar &&
        marker.length >= fenceLen &&
        /^\s*(`{3,}|~{3,})\s*$/.test(line)
      ) {
        fenceChar = "";
        fenceLen = 0;
        continue;
      }
    }
    if (!fenceChar) {
      kept.push(line.replace(/`+[^`\n]*`+/g, ""));
    }
  }

  return kept.join("\n");
}

async function checkLocalLinks(relativePath, content) {
  const prose = stripFencedCodeBlocks(content);
  const markdownLinkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;

  for (const match of prose.matchAll(markdownLinkPattern)) {
    const rawTarget = match[1].trim().replace(/^<|>$/g, "");
    const target = rawTarget.split(/\s+["']/)[0];

    if (
      target.length === 0 ||
      target.startsWith("#") ||
      /^[a-z][a-z\d+.-]*:/i.test(target)
    ) {
      continue;
    }

    const fileTarget = decodeURIComponent(target.split("#")[0]);
    const absoluteTarget = path.resolve(rootDir, path.dirname(relativePath), fileTarget);

    try {
      await access(absoluteTarget);
    } catch {
      errors.push(`${relativePath} has a missing local link target: ${target}`);
    }
  }
}

const checkedContents = new Map(
  await Promise.all(
    checkedPaths.map(async (relativePath) => [relativePath, await readGuide(relativePath)]),
  ),
);
const agentsGuide = checkedContents.get("AGENTS.md");
const claudeGuide = checkedContents.get("CLAUDE.md");

if (!agentsGuide || agentsGuide.trim().length === 0) {
  errors.push("AGENTS.md must not be empty");
} else {
  const lineCount = agentsGuide.replace(/\n$/, "").split("\n").length;
  const byteCount = new TextEncoder().encode(agentsGuide).length;
  if (lineCount > agentsMaxLines) {
    errors.push(`AGENTS.md exceeds ${agentsMaxLines} lines (got ${lineCount})`);
  }
  if (byteCount > agentsMaxBytes) {
    errors.push(`AGENTS.md exceeds ${agentsMaxBytes} bytes (got ${byteCount})`);
  }
}
if (claudeGuide !== claudeEntryTemplate) {
  errors.push("CLAUDE.md must match the exact @AGENTS.md pointer template");
}

await Promise.all(
  [...checkedContents].map(([relativePath, content]) =>
    checkLocalLinks(relativePath, content),
  ),
);

if (errors.length > 0) {
  console.error("Agent guide check failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log("Agent guide check passed.");
  console.log("CLAUDE.md pointer template and local links are valid.");
}
