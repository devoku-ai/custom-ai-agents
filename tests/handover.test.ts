import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { build, parse } from "../handover.ts";

const HEAD = "step,system,access,if_it_goes_wrong,who\n";
const opt = { every: 60, first: "7:30 a.m." };
const sample = readFileSync(new URL("../examples/rental-quotes.csv", import.meta.url), "utf8");

test("the sample gives all four texts", () => {
  const out = build(parse(sample, "sample"), opt);
  for (const n of [1, 2, 3, 4]) assert.match(out, new RegExp(`== ${n}\\. `));
});

test("a system read once and edited once needs a login that can edit", () => {
  const out = build(parse(sample, "sample"), opt);
  assert.match(out, /QUOTES_INBOX_LOGIN: Quotes inbox, login that can edit/);
  assert.match(out, /STOCK_EXPORT_LOGIN: Stock export, read only login/);
});

test("a person's step becomes a Rule and stays out of the schedule", () => {
  const out = build(parse(sample, "sample"), opt);
  assert.match(out, /- Never do this yourself: check the price and send the email/);
  assert.doesNotMatch(out.split("== 4.")[1].split("\n")[1], /send the email/);
});

test("a step with no plan for problems is reported", () => {
  const out = build(parse(sample, "sample"), opt);
  assert.match(out, /No plan for when this goes wrong: Add a row/);
});

test("a wrong access value is refused with its line number", () => {
  assert.throws(() => parse(HEAD + "Open,Inbox,admin,,agent\n", "x.csv"), /x\.csv line 2: access must be read or write/);
});

test("a missing column is named", () => {
  assert.throws(() => parse("step,system\nOpen,Inbox\n", "x.csv"), /missing column: access, if_it_goes_wrong, who/);
});
