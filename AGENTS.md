# Repository Guidance — Cartridge Factory Protocol (for Coding Agents)

This repository is the **Lumei Enterprise Harness Template** (`Immutable Kernel` + `Swappable Domain Cartridge`, 100% Offline Single-File HTML, Pure Vanilla JS, Zero CDN, Zero Backend, MIT License).

## Core Architectural Invariants (Do Not Break)
- **Immutable Kernel:** Keep `kernel/shell.html`, `kernel/theme.css`, and `kernel/kernel.js` domain-agnostic. Put all domain logic strictly inside `cartridges/<slug>/cartridge.js`.
- **Strict Enterprise Defaults:** Never introduce `localStorage`, `sessionStorage`, external CDNs, Google Fonts, ambient animations, autoplay audio, or non-deterministic randomness (`Math.random` / `crypto.getRandomValues`) into enterprise cartridges.
- **Epistemic Separation:** Tag every computed output and hint explicitly as `SOP` (`[SOP / HARD GATE]`), `DETERMINISTIC` (`[DETERMINISTIC CALC]`), or `HEURISTIC` (`[HEURISTIC]`). A high readiness score never equals formal human approval.
- **Pure-JS SHA-256 Integrity:** Always build distributable HTML files via `python3 scripts/pack_harness.py --all` (Python 3 stdlib only) so `window.__EXPECTED_RULES_SHA256__` matches the canonical `cartridgeScript` content.

---

## 3-Phase Cartridge Factory Protocol

When a user asks to build a new Enterprise Harness for a specific domain, follow these 3 phases in order:

### Phase A — Research Intake (When User Has No Deep Research Report Yet)
1. Do **not** guess domain formulas, regulatory thresholds, or risk weights from scratch.
2. Read `prompts/MASTER_DEEP_RESEARCH_PROMPT.md`, fill in the `[DOMAIN]` and `[LOCAL_CONTEXT]` slots using the user's goal, and give the user the ready-to-run prompt to execute in Gemini Deep Research / GPT Research / Perplexity.
3. Ask the user to return with the resulting `.md` / `.pdf` report (or internal SOP excerpts).

### Phase B — Human Contextualization Gate (Mandatory Before Coding)
1. When the user supplies the Deep Research report, **do not jump straight to writing `cartridge.js`**.
2. Extract and present a concise **1-Page Org Calibration Checklist** highlighting:
   - Every `[NEEDS_ORG_CALIBRATION]` threshold, weight, or Risk Appetite cutoff.
   - Proposed `[SOP / HARD GATE]` stop conditions and who owns the Escalation Gate (`meta.owner`).
   - Proposed domain-specific `sensitivePatterns` (DLP Auto-Mask regexes).
   - Proposed 3 Personas and `verifierContract.forbiddenClaims`.
3. Wait for the human domain owner to confirm or adjust these values to match real organizational policy and frontline reality.

### Phase C — Compile, Pack & Verify
1. Follow `prompts/CARTRIDGE_COMPILER_PROMPT.md` and `SPEC_TEMPLATE.md` to create:
   - `cartridges/<slug>/SPEC.md`
   - `cartridges/<slug>/cartridge.js`
2. Pack single-file offline distribution:
   ```bash
   python3 scripts/pack_harness.py --all
   ```
3. Run verification tests (and add domain-specific Hard-Stop / Nominal / DLP / Copilot budget assertions when appropriate):
   ```bash
   python3 -m unittest discover -s tests -v
   ```
4. Report verified test results honestly without claiming mechanical PASS equals formal domain sign-off.
