/**
 * Checks every written page in content/docs against the shared page shape.
 * Run with `bun run lint:content`. CI runs it in the Lint job.
 *
 * Topic pages (every page except index.mdx) must follow this order:
 *
 *   opening paragraphs, <Rule>, <HelpsToKnow>
 *   ## Why it exists
 *   ## When you don't need this      (optional)
 *   ## How it works
 *   ## ...page-specific sections      (only here)
 *   ## Common pitfalls               (fix in bold in every ###)
 *   <WhatThisReplaced>               (optional)
 *   ## Related                       (<Cards>)
 *   ## Sources
 *
 * Index pages are section overviews and narratives, so they only get the
 * checks that apply everywhere: one-sentence rules, voice, diagram alt text.
 * Stub pages, with no ## headings yet, are skipped.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const ROOT = join(import.meta.dirname, "..");
// An optional folder argument checks somewhere else, e.g. test fixtures.
const DOCS = process.argv[2]
  ? resolve(process.argv[2])
  : join(ROOT, "content/docs");

const WHY = "Why it exists";
const SKIP = "When you don't need this";
const HOW = "How it works";
const PITFALLS = "Common pitfalls";
const RELATED = "Related";
const SOURCES = "Sources";

/** Old or near-miss headings, and what to use instead. */
const RENAMED: Record<string, string> = {
  "When you can ignore this": SKIP,
  "When you don't need it": SKIP,
  "How it fits with other pieces": `${RELATED} (move any teaching sentences into the body)`,
  "Where to go next": RELATED,
  "Further reading": RELATED,
};

type Line = { n: number; text: string };
type Problem = { file: string; line: number; message: string };

const problems: Problem[] = [];

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? walk(join(dir, e.name))
      : e.name.endsWith(".mdx")
        ? [join(dir, e.name)]
        : [],
  );
}

/** Lines outside code fences, with 1-based line numbers. */
function proseLines(source: string): Line[] {
  const out: Line[] = [];
  let fenced = false;
  source.split("\n").forEach((text, i) => {
    if (text.trimStart().startsWith("```")) {
      fenced = !fenced;
      return;
    }
    if (!fenced) out.push({ n: i + 1, text });
  });
  return out;
}

function checkPage(path: string) {
  const file = relative(ROOT, path);
  const source = readFileSync(path, "utf8");
  const lines = proseLines(source);
  const report = (line: number, message: string) =>
    problems.push({ file, line, message });

  checkVoice(lines, report);
  checkDiagrams(source, report);
  checkRules(lines, report);

  const h2 = lines.filter((l) => l.text.startsWith("## "));
  if (h2.length === 0) return; // stub, not written yet
  if (path.endsWith("index.mdx")) return; // overview or narrative

  checkTop(lines, h2[0], report);
  checkHeadings(h2, report);
  checkBlocks(lines, h2, report);
  checkPitfalls(lines, h2, report);
  checkRelated(lines, h2, report);
}

type Report = (line: number, message: string) => void;

function checkVoice(lines: Line[], report: Report) {
  for (const { n, text } of lines) {
    if (text.includes("—")) {
      report(n, "Em dash. Use a comma, a colon or a new sentence.");
    }
    const prose = text.replace(/`[^`]*`/g, "");
    if (/[A-Za-z)"']!(\s|$)/.test(prose)) {
      report(n, "Exclamation mark. Atlas pages don't use them.");
    }
  }
}

function checkDiagrams(source: string, report: Report) {
  for (const match of source.matchAll(/<Diagram\b[\s\S]*?\/>/g)) {
    const line = source.slice(0, match.index).split("\n").length;
    const alt = match[0].match(/\balt="([^"]*)"/);
    if (!alt || alt[1].trim() === "") {
      report(line, "<Diagram> needs a non-empty alt describing the picture.");
    }
  }
}

function checkRules(lines: Line[], report: Report) {
  for (const { n, text } of lines) {
    const rule = text.match(/<Rule>(.*)<\/Rule>/);
    if (text.includes("<Rule>") && !rule) {
      report(n, "Write <Rule>…</Rule> on a single line.");
      continue;
    }
    if (!rule) continue;
    const body = rule[1].replace(/`[^`]*`/g, "code").trim();
    const sentences = body.split(/[.?!](?:\s+|$)/).filter((s) => s.trim());
    if (sentences.length !== 1 || !/[.?!]$/.test(body)) {
      report(n, "A <Rule> is one sentence, ending in a full stop.");
    }
  }
}

function checkTop(lines: Line[], firstH2: Line, report: Report) {
  const top = lines.filter((l) => l.n < firstH2.n);
  const rules = top.filter((l) => l.text.includes("<Rule>"));
  const helps = top.find((l) => l.text.includes("<HelpsToKnow>"));
  if (rules.length !== 1) {
    report(
      firstH2.n,
      `Expected exactly one <Rule> before the first ## heading, found ${rules.length}.`,
    );
  }
  if (!helps) {
    report(firstH2.n, "Missing <HelpsToKnow> before the first ## heading.");
  } else if (rules[0] && helps.n < rules[0].n) {
    report(helps.n, "<HelpsToKnow> goes after <Rule>, not before it.");
  }
}

function checkHeadings(h2: Line[], report: Report) {
  const names = h2.map((l) => l.text.slice(3).trim());

  names.forEach((name, i) => {
    if (RENAMED[name]) {
      report(h2[i].n, `Rename "## ${name}" to "## ${RENAMED[name]}".`);
    }
  });

  const at = (name: string) => names.indexOf(name);
  for (const name of [WHY, HOW, PITFALLS, RELATED, SOURCES]) {
    if (at(name) === -1) report(h2[0].n, `Missing "## ${name}".`);
  }

  // The fixed frame, in order. Custom sections only between How it works
  // and Common pitfalls. "When you don't need this" has its own check below.
  const frame = [WHY, SKIP, HOW, PITFALLS, RELATED, SOURCES];
  const present = frame.filter((name) => name !== SKIP && at(name) !== -1);
  for (let i = 1; i < present.length; i++) {
    if (at(present[i]) < at(present[i - 1])) {
      report(
        h2[at(present[i])].n,
        `"## ${present[i]}" must come after "## ${present[i - 1]}".`,
      );
    }
  }

  const how = at(HOW);
  const pitfalls = at(PITFALLS);
  names.forEach((name, i) => {
    if (frame.includes(name) || RENAMED[name]) return;
    if (how === -1 || pitfalls === -1 || i < how || i > pitfalls) {
      report(
        h2[i].n,
        `"## ${name}" is a page-specific section. Put it between "## ${HOW}" and "## ${PITFALLS}".`,
      );
    }
  });

  const skip = at(SKIP);
  if (skip !== -1 && skip !== at(WHY) + 1) {
    report(h2[skip].n, `"## ${SKIP}" goes right after "## ${WHY}".`);
  }
}

function lineOf(h2: Line[], name: string) {
  return h2.find((l) => l.text.slice(3).trim() === name)?.n;
}

function checkBlocks(lines: Line[], h2: Line[], report: Report) {
  const pitfalls = lineOf(h2, PITFALLS);
  const related = lineOf(h2, RELATED);
  for (const { n, text } of lines) {
    if (text.includes("<UnderTheHood") && pitfalls && n > pitfalls) {
      report(
        n,
        "<UnderTheHood> comes after Common pitfalls. Move it next to the section it explains.",
      );
    }
    if (text.includes("<WhatThisReplaced>")) {
      if ((pitfalls && n < pitfalls) || (related && n > related)) {
        report(
          n,
          "<WhatThisReplaced> goes after Common pitfalls and before Related.",
        );
      }
    }
  }
}

function checkPitfalls(lines: Line[], h2: Line[], report: Report) {
  const start = lineOf(h2, PITFALLS);
  if (!start) return;
  const end = h2.find((l) => l.n > start)?.n ?? Number.POSITIVE_INFINITY;
  const section = lines.filter((l) => l.n > start && l.n < end);

  let current: Line | undefined;
  let bold = false;
  const close = () => {
    if (current && !bold) {
      report(
        current.n,
        `Pitfall "${current.text.slice(4)}" has no fix in bold.`,
      );
    }
  };
  for (const line of section) {
    // A block after the last pitfall doesn't belong to it.
    if (/^<(WhatThisReplaced|UnderTheHood)/.test(line.text)) {
      close();
      current = undefined;
    } else if (line.text.startsWith("### ")) {
      close();
      current = line;
      bold = false;
    } else if (current && /\*\*[^*]+\*\*/.test(line.text)) {
      bold = true;
    }
  }
  close();
}

function checkRelated(lines: Line[], h2: Line[], report: Report) {
  const start = lineOf(h2, RELATED);
  if (!start) return;
  const end = h2.find((l) => l.n > start)?.n ?? Number.POSITIVE_INFINITY;
  const section = lines.filter((l) => l.n > start && l.n < end);
  if (!section.some((l) => l.text.includes("<Cards>"))) {
    report(start, "Related pages go in <Cards>, not a list.");
  }
}

for (const path of walk(DOCS).sort()) checkPage(path);

const inCI = process.env.GITHUB_ACTIONS === "true";
for (const p of problems) {
  console.log(
    inCI
      ? `::error file=${p.file},line=${p.line}::${p.message}`
      : `${p.file}:${p.line}  ${p.message}`,
  );
}

if (problems.length > 0) {
  console.log(
    `\n${problems.length} problem${problems.length === 1 ? "" : "s"}. See the page shape at the top of scripts/check-pages.ts.`,
  );
  process.exit(1);
}
console.log("All pages match the page shape.");
