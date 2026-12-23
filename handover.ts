// Turns a process checklist (CSV) into the four texts you paste into a custom AI agent.
// No dependencies, no network, no AI model. Needs Node 22.18 or later.
import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { pathToFileURL } from "node:url";

export type Step = {
  step: string;
  system: string;
  access: "read" | "write";
  problem: string;
  who: "agent" | "person";
};

export type Options = { every: number; first: string };

const COLUMNS = ["step", "system", "access", "if_it_goes_wrong", "who"];

export class InputError extends Error {}

function splitLine(line: string): string[] {
  const cells: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted && c === '"' && line[i + 1] === '"') {
      cell += '"';
      i++;
    } else if (c === '"') quoted = !quoted;
    else if (c === "," && !quoted) {
      cells.push(cell.trim());
      cell = "";
    } else cell += c;
  }
  cells.push(cell.trim());
  return cells;
}

export function parse(text: string, name: string): Step[] {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
  const header = splitLine(lines[0]).map((h) => h.toLowerCase());
  const missing = COLUMNS.filter((c) => !header.includes(c));
  if (missing.length) throw new InputError(`missing column: ${missing.join(", ")} in ${name}`);
  const steps: Step[] = [];
  lines.slice(1).forEach((line, i) => {
    if (!line.trim()) return;
    const cells = splitLine(line);
    const get = (c: string) => cells[header.indexOf(c)] ?? "";
    const at = `${name} line ${i + 2}`;
    const access = get("access").toLowerCase();
    const who = get("who").toLowerCase();
    if (!get("step")) throw new InputError(`${at}: step is empty`);
    if (!get("system")) throw new InputError(`${at}: system is empty`);
    if (access !== "read" && access !== "write")
      throw new InputError(`${at}: access must be read or write, got "${access}"`);
    if (who !== "agent" && who !== "person")
      throw new InputError(`${at}: who must be agent or person, got "${who}"`);
    steps.push({ step: get("step"), system: get("system"), access, problem: get("if_it_goes_wrong"), who });
  });
  if (!steps.some((s) => s.who === "agent")) throw new InputError(`${name}: no step belongs to the agent`);
  return steps;
}

const secretName = (system: string) =>
  system.toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "") + "_LOGIN";

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function build(steps: Step[], opt: Options): string {
  const agent = steps.filter((s) => s.who === "agent");
  const person = steps.filter((s) => s.who === "person");
  const systems = new Map<string, "read" | "write">();
  for (const s of agent) if (systems.get(s.system) !== "write") systems.set(s.system, s.access);
  const readOnly = [...systems].filter(([, a]) => a === "read").map(([s]) => s);

  const out: string[] = [];
  out.push("== 1. First message, paste into the chat ==");
  out.push("Here is how we do this job, step by step. Read it, ask me about anything");
  out.push("that is not clear, then list the logins you need. Do not start yet.");
  agent.forEach((s, i) => out.push(`${i + 1}. ${s.step} (${s.system}).`));
  person.forEach((s) => out.push(`A person does this part: ${lower(s.step)}.`));

  out.push("", "== 2. Rules, paste into Brain, Rules ==");
  agent.filter((s) => s.problem).forEach((s) => out.push(`- ${s.problem}.`));
  readOnly.forEach((s) => out.push(`- Never change anything in ${s}.`));
  person.forEach((s) => out.push(`- Never do this yourself: ${lower(s.step)}. Leave it for a person.`));
  out.push("- If a case fits none of these rules, stop and ask in chat.");

  out.push("", "== 3. Secrets to add ==");
  for (const [s, a] of systems) out.push(`- ${secretName(s)}: ${s}, ${a === "read" ? "read only login" : "login that can edit"}`);

  out.push("", "== 4. Automator prompt, only after the test runs pass ==");
  out.push(`${agent.map((s) => s.step).join(". ")}. Follow Rules for every odd case.`);
  if (person.length) out.push(`Stop before this step and mark the case ready: ${lower(person[0].step)}.`);
  out.push(`First run at ${opt.first}, then every ${opt.every} minutes`);

  const gaps = agent.filter((s) => !s.problem);
  out.push("", "== Check before you paste ==");
  gaps.forEach((s) => out.push(`- No plan for when this goes wrong: ${s.step}`));
  if (!person.length) out.push("- No step belongs to a person. Who checks the result?");
  if (!gaps.length && person.length) out.push("- Nothing missing.");
  return out.join("\n");
}

const USAGE = 'usage: node handover.ts PROCESS.csv [--every MINUTES] [--first "TIME"]';

function main(args: string[]): number {
  if (args.includes("--help") || args.includes("-h")) {
    console.log(USAGE);
    return 0;
  }
  const opt: Options = { every: 60, first: "7:30 a.m." };
  let file = "";
  try {
    for (let i = 0; i < args.length; i++) {
      if (args[i] === "--every") {
        opt.every = Number(args[++i]);
        if (!Number.isInteger(opt.every) || opt.every < 1)
          throw new InputError("--every needs whole minutes, for example --every 60");
      } else if (args[i] === "--first") {
        opt.first = args[++i] ?? "";
        if (!opt.first) throw new InputError('--first needs a time, for example --first "7:30 a.m."');
      } else if (args[i].startsWith("-")) throw new InputError(`unknown option: ${args[i]}`);
      else file = args[i];
    }
    if (!file) throw new InputError(USAGE);
    let text: string;
    try {
      text = readFileSync(file, "utf8");
    } catch {
      throw new InputError(`cannot open ${file}`);
    }
    console.log(build(parse(text, basename(file)), opt));
    return 0;
  } catch (e) {
    if (!(e instanceof InputError)) throw e;
    console.error(e.message === USAGE ? USAGE : `error: ${e.message}`);
    return 2;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  process.exitCode = main(process.argv.slice(2));
