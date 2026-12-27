// SPDX-License-Identifier: MIT
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const evidence = JSON.parse(readFileSync(new URL("./evidence/2026-12-27.json", import.meta.url)));
const site = "https://stop-arnaques.be";
const keys = ["cases", "fraudCases", "legitCases", "passes", "verdicts", "violations",
  "heldOutFraud", "heldOutFraudStrongAlerts", "legitStrongAlerts"];
export function verifySnapshot(data) {
  const d = data.detector;
  assert.equal(data.site, site);
  assert.equal(d.cases, d.fraudCases + d.legitCases);
  assert.equal(d.heldOutFraudRatedSafe, 0);
  assert.equal(d.heldOutLegitStrongAlerts, 0);
  assert.ok(d.heldOutFraudStrongAlerts <= d.heldOutFraud);
  assert.ok(d.heldOutLegit <= d.legitCases && d.heldOutFraud <= d.fraudCases);
  assert.ok(d.verdicts >= d.cases && d.verdicts <= d.passes * d.cases);
  for (const [alerts, cases] of Object.values(d.groups)) assert.ok(alerts >= 0 && alerts <= cases);
  assert.match(data.protect.privateZipSha256, /^[0-9a-f]{64}$/);
  assert.equal(data.performance.http200, data.performance.belgianPages);
  return {
    recall: d.heldOutFraudStrongAlerts / d.heldOutFraud,
    precision: d.heldOutFraudStrongAlerts / (d.heldOutFraudStrongAlerts + d.heldOutLegitStrongAlerts),
    falsePositiveRate: d.heldOutLegitStrongAlerts / d.heldOutLegit,
  };
}

export function compareRelease(data, snapshot) {
  const gate = snapshot.facts.find(item => item.id === "release_gate");
  assert.ok(gate && gate.value === true && gate.freshness === "fresh", "No current passing release report");
  const result = gate.breakdown;
  if (snapshot.runningCommit !== data.release || result.commit !== data.release) {
    throw new Error("Different release: review the evidence before reusing these results.");
  }
  for (const k of keys) {
    assert.equal(result[k], data.detector[k], k);
  }
}

export function checkContact(text, now) {
  const fields = text.split(/\r?\n/);
  assert.ok(fields.includes("Contact: " + evidence.http.securityContact));
  assert.ok(fields.includes("Canonical: " + site + "/.well-known/security.txt"));
  const expires = fields.find(line => line.startsWith("Expires: "))?.slice(9);
  assert.ok(Date.parse(expires) > now, "Missing or expired security contact");
  return expires;
}

async function get(path) {
  const r = await fetch(site + path, { redirect: "error", signal: AbortSignal.timeout(15000) });
  assert.equal(r.status, 200, path);
  return r;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = verifySnapshot(evidence);
  console.log("Snapshot arithmetic only:", result);
  if (process.argv.includes("--live")) {
    const home = await get("/");
    for (const name of evidence.http.headers) assert.ok(home.headers.get(name), name);
    await home.body?.cancel();
    const contact = await get("/.well-known/security.txt");
    assert.match(contact.headers.get("content-type") || "", /^text\/plain/i);
    console.log("Headers present. Contact valid until:", checkContact(await contact.text(), Date.now()));
    compareRelease(evidence, await (await get("/api/public/facts")).json());
    console.log("Public figures match the recorded release. No independent corpus replay.");
  }
}
