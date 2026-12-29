**Official website: [stop-arnaques.be](https://stop-arnaques.be/)**

**29 December 2026 — Research:** [new internal results and limitations](../evidence/2026-12-29-research.md). The production snapshot below is unchanged.

# StopArnaques · Transparency and commitments

[Français](../README.md) · [Nederlands](../nl/README.md) · [Author](../AUTHORS.md) · [Report a security issue](../SECURITY.md)

**Biala Darlinshy Dave, author and founder of [StopArnaques](https://stop-arnaques.be).** This independent citizen service is free in Belgium. It is not the FPS Economy portal. No account is required to check a message.

**What can I check myself?** The site publishes figures and a security contact. The script below compares those figures with a dated record and checks HTTP headers. It does not read your messages or replay the private benchmark.

## Check the evidence

Snapshot dated **27 December 2026**, Belgian release **a185fd25abcf**, private pilot **Protect 1.1.0**. [Snapshot data](../evidence/2026-12-27.json) · [Live public facts](https://stop-arnaques.be/api/public/facts)

With Node.js 22 or later, no dependencies: run `node verify.mjs` for offline arithmetic. `node verify.mjs --live` reads three public resources from the Belgian site. A new release, expired contact or mismatch requires a fresh review. `node --test verify.test.mjs` checks rejection cases.

| Evidence | Scope |
|---|---|
| Publicly checkable | Presence of five headers, contact and expiry, figures for the live release. |
| Internal test | Case classifications, engine timings, ZIP checks, simulated consent tests. Private cases are not published. |
| Not established | Real-world effectiveness, legal compliance, continuous availability or independent audit. |

## What does the result mean?

A reassuring result does not guarantee safety. “Check further” means the evidence is insufficient. “Suspicious” and “dangerous” mean stop and verify through a known channel. A rejected input is not a verdict. [Method](https://stop-arnaques.be/en/methodology-and-how-it-works) · [Results and limits](https://stop-arnaques.be/en/results-and-limits)

The benchmark contains **4,528 distinct cases**: 2,506 labelled fraudulent and 2,022 legitimate. Seven passes, some targeted, produced **22,468 verdicts** without a benchmark rule violation. This is not an accuracy rate. The held-out split is separate from tuning, but is not an independent representative sample.

A strong alert combines “suspicious” and “dangerous”. In the reference pass, **582 of 791** held-out frauds triggered a strong alert: recall **73.6%**. The other **209** did not trigger a strong alert; none was rated safe. There were **0** strong alerts among **589** held-out legitimate cases. Observed precision: 582/582; false positive rate: 0/589. These fractions do not predict future errors.

| Held-out group | Strong alerts / cases |
|---|---:|
| Historical French messages | 47/102 |
| Historical PhishTank reports | 11/29 |
| FSMA warnings | 110/110 |
| AMF list | 104/126 |
| Synthetic variants | 271/338 |

The groups do not cover the whole benchmark. Lists may also feed the checker: these results do not measure discovery of unknown threats. The 22 December snapshot reported 321/791 for another release. Comparisons require the same protocol and inputs; no causal improvement is inferred here.

## Your choices and data

Checking requires processing the content you submit. Never share banking codes, passwords or identity documents. Browser preferences separate optional audience measurement from contributions to the checker. Refusal does not prevent checking. In a simulated browser, initial refusal produced **0 analytics tags loaded and 0 queued events**. Withdrawal on the live site is not validated by this test.

Server-side measurement is separate. A daily identifier derived from an IP address is pseudonymous, not anonymous. Configured periods: 30 days for traffic events and 730 days for daily aggregates. The policy states up to 90 days for a voluntary contribution or report and 30 days for a copy attached with consent. Actual purges and provider logs are not certified here.

The site uses session cookies for accounts. Google is involved if you choose its sign-in or optional analytics. Cloudflare helps deliver the site. See [privacy preferences and policy](https://stop-arnaques.be/en/privacy-and-confidentiality) for recipients, rights and deletion requests.

## Protect: private pilot, not a guarantee

The extension requests access to HTTP and HTTPS pages for checks. Access does not mean systematic collection. Activation requires consent. Reading the displayed webmail message and checking addresses on the server are optional and off by default. Remote checks may send the domain and path to the selected edition without query parameters or fragments. A path can itself contain sensitive information. Signed lists are fetched from the Belgian site and checked for integrity. If the server is unavailable, on-device checks remain separate from remote verification.

| Chrome permission | Intended purpose |
|---|---|
| activeTab, contextMenus | Check the selected tab or link. |
| storage | Keep preferences and limited history on the device. |
| declarativeNetRequest | Apply authorised network protections; permission alone does not prove active blocking. |
| alarms | Schedule list updates. |
| downloads | Inspect download metadata; this is not antivirus scanning. |
| notifications | Warn the user. |
| webNavigation | React to page changes. |

[About Protect](https://stop-arnaques.be/en/technology-protect-private-test) · [Chrome permissions](https://developer.chrome.com/docs/extensions/reference/permissions-list). The 1.1.0 archive was checked internally. Isolated tests do not establish the safety of every browsing session. No independent false-positive, resource or version improvement measurement is claimed for this pilot.

## Security, corrections and accessibility

The HTTPS check observes HSTS, CSP, Permissions-Policy, Referrer-Policy and X-Content-Type-Options. The code includes input, session, access and rate controls. Their presence does not prove the absence of vulnerabilities. [Security contact](https://stop-arnaques.be/.well-known/security.txt) · [Editorial policy](https://stop-arnaques.be/en/editorial-policy) · [Corrections log](https://stop-arnaques.be/en/corrections-log).

A report does not automatically become an accusation or a rule. To dispute a result, use its feedback option or [contact the project](https://stop-arnaques.be/en/mentions-and-contact) without attaching sensitive data. Factual corrections are distinguished from styling changes.

All 339 pages in the two Belgian page sitemaps returned HTTP 200 in a point-in-time check. Internal benchmark timings were 23.8 ms median and 231.7 ms at the 95th percentile, not user page load times. Static checks of detector controls do not replace keyboard, mobile or screen-reader trials. No WCAG certification is claimed.

## Updates

After significant changes, repeat the checks, date the new record, verify all three translations and review material for publication. No automatic publication. [Licence](../LICENSE) · [Citation](../CITATION.cff)
