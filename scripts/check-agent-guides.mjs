import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const guidePaths = ["AGENTS.md", "CLAUDE.md"];
const checkedPaths = [
  ...guidePaths,
  "docs/development/agent-collaboration.md",
  "docs/STANDARDS.md",
];
const claudeEntryTemplate = "# Claude Code Entry\n\nSee @AGENTS.md\n";
const agentsMaxLines = 300;
const agentsMaxBytes = 20480;
const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;
const FRONTMATTER_KEY_RE = /^([A-Za-z_][A-Za-z0-9_-]*):(.*)$/;
const ALLOWED_FRONTMATTER_MAINTENANCE = new Set(["frozen", "living", "normative"]);
const ALLOWED_FRONTMATTER_STATUS = new Set([
  "open",
  "partial",
  "done",
  "blocked",
  "closed",
]);

function parseFrontmatterValue(raw) {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.startsWith("#")) return "";
  if (trimmed.startsWith('"')) {
    const match = trimmed.match(/^"((?:[^"\\]|\\.)*)"(?:\s+#.*)?$/);
    if (match) return match[1].trim();
  }
  if (trimmed.startsWith("'")) {
    const match = trimmed.match(/^'((?:[^']|'')*)'(?:\s+#.*)?$/);
    if (match) return match[1].replace(/''/g, "'").trim();
  }
  const withoutComment = trimmed.replace(/\s+#.*$/, "").trim();
  if (withoutComment === "null" || withoutComment === "~") return "";
  return withoutComment;
}

function extractFrontmatter(content) {
  const match = content.match(FRONTMATTER_RE);
  if (!match) return null;
  const fields = Object.create(null);
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    if (line[0] === " " || line[0] === "\t") continue;
    const keyMatch = line.match(FRONTMATTER_KEY_RE);
    if (keyMatch) {
      fields[keyMatch[1]] = parseFrontmatterValue(keyMatch[2]);
    }
  }
  return fields;
}

export function docFrontmatterErrors(relativePath, content) {
  const fields = extractFrontmatter(content);
  if (!fields) return [];
  const frontmatterErrors = [];
  if (
    Object.hasOwn(fields, "maintenance") &&
    !ALLOWED_FRONTMATTER_MAINTENANCE.has(fields.maintenance)
  ) {
    frontmatterErrors.push(
      `${relativePath} has invalid frontmatter maintenance (${fields.maintenance || "<empty>"}); allowed: frozen, living, normative`,
    );
  }
  const hasStatus = Object.hasOwn(fields, "status");
  const hasStatusNote = Object.hasOwn(fields, "statusNote");
  const status = hasStatus ? fields.status : "";
  const statusNote = hasStatusNote ? fields.statusNote : "";
  if (hasStatus && !ALLOWED_FRONTMATTER_STATUS.has(status)) {
    frontmatterErrors.push(
      `${relativePath} has invalid frontmatter status (${status || "<empty>"}); allowed: open, partial, done, blocked, closed`,
    );
  }
  if (hasStatusNote && !hasStatus) {
    frontmatterErrors.push(
      `${relativePath} has frontmatter statusNote without status`,
    );
  }
  if (status === "partial" || status === "blocked") {
    if (!statusNote) {
      frontmatterErrors.push(
        `${relativePath} has frontmatter status '${status}' without a non-empty statusNote`,
      );
    }
  } else if (hasStatusNote && !statusNote) {
    frontmatterErrors.push(
      `${relativePath} has an empty frontmatter statusNote`,
    );
  }
  if (Object.hasOwn(fields, "authority") && fields.authority !== "reference") {
    frontmatterErrors.push(
      `${relativePath} has invalid frontmatter authority (${fields.authority || "<empty>"}); allowed: reference`,
    );
  }
  return frontmatterErrors;
}

async function readGuide(relativePath, errors) {
  let bytes;
  try {
    bytes = await readFile(path.join(rootDir, relativePath));
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      errors.push(`${relativePath} is missing`);
      return null;
    }
    throw error;
  }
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

async function checkLocalLinks(relativePath, content, errors) {
  if (content === null) return;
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

async function collectMarkdownFiles(dirRelative) {
  const absDir = path.join(rootDir, dirRelative);
  let entries;
  try {
    entries = await readdir(absDir, { withFileTypes: true });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
  const results = [];
  for (const entry of entries) {
    const entryRelative = path.posix.join(dirRelative, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await collectMarkdownFiles(entryRelative)));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      results.push(entryRelative);
    }
  }
  return results.sort();
}

async function main() {
  const errors = [];
  const checkedContents = new Map(
    await Promise.all(
      checkedPaths.map(async (relativePath) => [
        relativePath,
        await readGuide(relativePath, errors),
      ]),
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
      checkLocalLinks(relativePath, content, errors),
    ),
  );

  const docsMarkdownFiles = await collectMarkdownFiles("docs");
  for (const relativePath of docsMarkdownFiles) {
    const content =
      checkedContents.get(relativePath) ??
      (await readFile(path.join(rootDir, relativePath), "utf8"));
    errors.push(...docFrontmatterErrors(relativePath, content));
  }

  if (errors.length > 0) {
    console.error("Agent guide check failed:");
    for (const error of errors) {
      console.error(`- ${error}`);
    }
    process.exitCode = 1;
  } else {
    console.log("Agent guide check passed.");
    console.log("CLAUDE.md pointer template, local links, and doc frontmatter are valid.");
  }
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  await main();
}
