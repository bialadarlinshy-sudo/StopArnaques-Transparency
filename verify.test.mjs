// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { verifySnapshot, compareRelease, checkContact } from "./verify.mjs";
const data = JSON.parse(readFileSync(new URL("./evidence/2026-12-27.json", import.meta.url)));
test("reserve split and invalid counts", () => {
  assert.equal(verifySnapshot(data).recall, 582 / 791);
  const invalid = structuredClone(data);
  invalid.detector.fraudCases++;
  assert.throws(() => verifySnapshot(invalid));
});
test("reject a different release or stale report", () => {
  const report = { runningCommit: data.release, facts: [{ id: "release_gate", value: true, freshness: "fresh",
    breakdown: { ...data.detector, commit: data.release, legitStrongAlerts: 0 } }] };
  compareRelease(data, report);
  assert.throws(() => compareRelease(data, { ...report, runningCommit: "other" }));
  report.facts[0].freshness = "stale";
  assert.throws(() => compareRelease(data, report));
});
test("reject expired contact", () => {
  const text = "Contact: mailto:contact@stop-arnaques.be\nCanonical: https://stop-arnaques.be/.well-known/security.txt\nExpires: 2027-04-01T00:00:00.000Z";
  assert.throws(() => checkContact(text, Date.parse("2027-04-01")));
});

test("the three guides carry the same figures and reference the same evidence", () => {
  const d = data.detector;
  for (const page of ["README.md", "en/README.md", "nl/README.md"]) {
    const text = readFileSync(new URL(page, import.meta.url), "utf8");
    const compact = text.replace(/(?<=\d)[ ,.](?=\d{3}\b)/g, "");
    for (const fact of [data.release, data.protect.version, d.cases, d.fraudCases, d.legitCases,
      d.verdicts, d.heldOutFraud, d.heldOutLegit, d.heldOutFraudStrongAlerts,
      d.heldOutFraud - d.heldOutFraudStrongAlerts, ...Object.values(d.groups).map(pair => pair.join("/"))]) {
      assert.ok(compact.includes(String(fact)), page + ": " + fact);
    }
    assert.ok(text.includes("evidence/" + data.date + ".json"));
    for (const match of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (!/^(https:|mailto:)/.test(match[1])) readFileSync(new URL(match[1], new URL(page, import.meta.url)));
    }
  }
});


test("each guide starts with the official Belgian website link", () => {
  for (const page of ["README.md", "en/README.md", "nl/README.md"]) {
    const firstLine = readFileSync(new URL(page, import.meta.url), "utf8").split(/\r?\n/, 1)[0];
    assert.match(firstLine, /\]\(https:\/\/stop-arnaques\.be\/\)/, page);
  }
});
