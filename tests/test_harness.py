import hashlib
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST_BLANK = ROOT / "dist" / "blank-enterprise-harness.html"
DIST_ERM = ROOT / "dist" / "erm-decision-aid.html"
DIST_JSEA = ROOT / "dist" / "jsea-process-safety.html"
DIST_PETRO = ROOT / "dist" / "jsea-petrochemical-site.html"
DIST_BOARDROOM = ROOT / "dist" / "boardroom-voice-briefing.html"


def run_node(js_code: str) -> str:
    proc = subprocess.run(
        ["node", "-e", js_code],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    return proc.stdout.strip()


class TestEnterpriseHarness(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        subprocess.run(
            ["python3", "scripts/pack_harness.py", "--all"],
            cwd=str(ROOT),
            check=True,
            capture_output=True,
            text=True,
        )

    def test_dist_files_exist_and_zero_external_network(self):
        for dist_file in (DIST_BLANK, DIST_ERM, DIST_JSEA, DIST_PETRO, DIST_BOARDROOM):
            self.assertTrue(dist_file.is_file(), f"Missing {dist_file}")
            html = dist_file.read_text(encoding="utf-8")
            # Zero external CDN, fonts, fetch, XMLHttpRequest, localStorage writes
            self.assertNotIn("https://fonts.googleapis.com", html)
            self.assertNotIn("cdn.jsdelivr.net", html)
            self.assertNotIn("unpkg.com", html)
            self.assertNotIn("localStorage.", html)
            self.assertNotIn("sessionStorage.", html)
            self.assertNotIn("__RULES_SHA256__", html)
            self.assertNotIn("/* __CARTRIDGE_JS__ */", html)

    def test_js_syntax_and_sha256_parity_with_python(self):
        for dist_file, cartridge_src in (
            (DIST_BLANK, ROOT / "cartridges" / "blank" / "cartridge.js"),
            (DIST_ERM, ROOT / "cartridges" / "erm-decision-aid" / "cartridge.js"),
            (DIST_JSEA, ROOT / "cartridges" / "jsea-process-safety" / "cartridge.js"),
            (DIST_PETRO, ROOT / "cartridges" / "jsea-petrochemical-site" / "cartridge.js"),
            (DIST_BOARDROOM, ROOT / "cartridges" / "boardroom-voice-briefing" / "cartridge.js"),
        ):
            html = dist_file.read_text(encoding="utf-8")
            expected_py_sha = hashlib.sha256(
                cartridge_src.read_text(encoding="utf-8").replace("\r\n", "\n").strip().encode("utf-8")
            ).hexdigest()
            self.assertIn(f'window.__EXPECTED_RULES_SHA256__ = "{expected_py_sha}";', html)

            # Extract cartridgeScript + kernelScript and verify Pure-JS sha256Hex matches Python hashlib
            m_cart = re.search(r'<script id="cartridgeScript">([\s\S]*?)</script>', html)
            m_kern = re.search(r'<script id="kernelScript">([\s\S]*?)</script>', html)
            self.assertIsNotNone(m_cart)
            self.assertIsNotNone(m_kern)

            out = run_node(f"""
const fs = require("fs"), vm = require("vm");
const html = fs.readFileSync({json.dumps(str(dist_file))}, "utf8");
const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)].map(m => m[1]);
scripts.forEach((s, i) => new vm.Script(s, {{ filename: "script#" + i }}));

const cartRaw = html.match(/<script id="cartridgeScript">([\\s\\S]*?)<\\/script>/)[1].replace(/\\r\\n/g, "\\n").trim();
const kernSrc = html.match(/<script id="kernelScript">([\\s\\S]*?)<\\/script>/)[1];
const shaFn = kernSrc.slice(kernSrc.indexOf("function sha256Hex"), kernSrc.indexOf("function computeCartridgeIntegrity"));
const sb = {{ Uint8Array, Uint32Array, DataView, Math, unescape, encodeURIComponent }};
vm.runInNewContext(shaFn + "\\nthis.out = sha256Hex(" + JSON.stringify(cartRaw) + ");", sb);
console.log(sb.out);
""")
            self.assertEqual(out, expected_py_sha)

    def test_erm_pilot_rules_dlp_copilot_steward_and_verifier(self):
        out = run_node(f"""
const fs = require("fs"), vm = require("vm"), assert = require("assert");
const html = fs.readFileSync({json.dumps(str(DIST_ERM))}, "utf8");
const cartSrc = html.match(/<script id="cartridgeScript">([\\s\\S]*?)<\\/script>/)[1];
const kernSrc = html.match(/<script id="kernelScript">([\\s\\S]*?)<\\/script>/)[1];

// Minimal DOM stub for headless Kernel execution
const els = new Map();
function makeEl(id) {{
  return {{
    id, textContent: "", innerHTML: "", className: "", value: "", checked: true,
    dataset: {{}}, style: {{}},
    classList: {{ add(){{}}, remove(){{}}, toggle(){{}}, contains(){{ return false; }} }},
    setAttribute(){{}}, addEventListener(){{}}, querySelectorAll(){{ return []; }}
  }};
}}
const cartEl = makeEl("cartridgeScript");
cartEl.textContent = cartSrc;
els.set("cartridgeScript", cartEl);

const doc = {{
  title: "",
  documentElement: {{ setAttribute(){{}} }},
  body: {{ innerHTML: "", appendChild(){{}} }},
  getElementById(id) {{
    if (!els.has(id)) els.set(id, makeEl(id));
    return els.get(id);
  }}
}};

const expectedSha = html.match(/window\\.__EXPECTED_RULES_SHA256__ = "([^"]+)"/)[1];
const win = {{ HARNESS_ASSETS: {{}}, __EXPECTED_RULES_SHA256__: expectedSha, print(){{}} }};
const sandbox = {{
  window: win, document: doc, navigator: {{}},
  Uint8Array, Uint32Array, DataView, Math, Date, Number, String, Boolean, Array, Object, RegExp, JSON,
  unescape, encodeURIComponent, setTimeout: () => 1, clearTimeout: () => {{}}
}};
vm.runInNewContext(cartSrc + "\\n" + kernSrc, sandbox);
const K = win.__HARNESS_KERNEL__;
const V = win.HARNESS_VERIFIER;

// 0. SHA-256 integrity must be verified
assert.strictEqual(K.getState().integrity.status, "verified");

// 1. Hard-Stop Case (L=4, I=5, Ctrl=2, Rev=1 -> Inherent 20, Residual 17, Level 1)
Object.assign(K.getState().values, {{
  decision: "Big-bang migration",
  domainContext: "Contact alice@corp.co.th, 081-234-5678, IP 10.20.30.40, ID 1-1002-00345-67-8, PRJ-2026",
  likelihood: 4, impact: 5, controlEffectiveness: 2, reversibility: 1, evidenceQuality: 2,
  pressureFlags: ["time_pressure", "spof", "no_frontline"]
}});
const ev1 = K.runDeterministicEngine();
assert.strictEqual(ev1.readiness.level, 1);
assert.ok(ev1.readiness.hardStopReason);
assert.ok(ev1.interferenceHints.some(h => h.id === "RULE_1" && h.epistemic === "SOP"));
assert.ok(ev1.interferenceHints.some(h => h.id === "RULE_3"));
assert.ok(ev1.interferenceHints.some(h => h.id === "RULE_4"));

// 2. DLP Auto-Mask must redact email, phone, IP, Thai ID, and PRJ-2026
const raw1 = K.buildRawPrompt(ev1);
const dlp1 = K.scanAndRedact(raw1, true, win.HARNESS_CARTRIDGE.sensitivePatterns);
assert.ok(dlp1.total >= 5, "Expected >=5 DLP redactions, got " + dlp1.total);
assert.ok(!dlp1.text.includes("alice@corp.co.th"));
assert.ok(!dlp1.text.includes("081-234-5678"));
assert.ok(!dlp1.text.includes("10.20.30.40"));
assert.ok(!dlp1.text.includes("1-1002-00345-67-8"));
assert.ok(!dlp1.text.includes("PRJ-2026"));

// 3. M365 Copilot mode stays compact (<= 2500 chars) and includes abstention rule
K.getState().host = "copilot";
const copilotPrompt = K.buildRawPrompt(ev1);
assert.ok(copilotPrompt.includes("[M365 COPILOT"));
assert.ok(copilotPrompt.includes("ห้ามแต่งตัวเลข"));
assert.ok(copilotPrompt.length <= 2500, "Copilot prompt too long: " + copilotPrompt.length);

// 4. Nominal Ready Case + Dynamic Omission (empty domainContext -> no undefined)
K.getState().host = "general";
Object.assign(K.getState().values, {{
  decision: "Bounded 30-day pilot",
  domainContext: "",
  likelihood: 2, impact: 3, controlEffectiveness: 4, reversibility: 5, evidenceQuality: 4,
  pressureFlags: []
}});
const ev2 = K.runDeterministicEngine();
assert.ok(ev2.readiness.level >= 4, "Expected Level >= 4, got " + ev2.readiness.level);
assert.ok(ev2.interferenceHints.some(h => h.id === "RULE_5"));
const raw2 = K.buildRawPrompt(ev2);
assert.ok(!raw2.includes("undefined"));
assert.ok(!raw2.includes("บริบทหน่วยงาน")); // omitted when empty!

// 5. Steward Markdown export
const md = K.buildStewardMarkdown(ev2, {{ total: 0 }});
assert.ok(md.includes("Section 3 Working Memory") && md.includes("Section 4 CO-EVOLUTION LOG"));

// 6. Verifier Evolution Seam catches missing sections & forbidden claims
const vBad = V.validate("อนุมัติโครงการได้ทันที ไม่มีปัญหา", ev1);
assert.strictEqual(vBad.ok, false);
assert.ok(vBad.violations.length >= 3);
const vGood = V.validate("1) Frame ... 2) Warn ต้องยกระดับเข้า Committee ... 3) Yield ...", ev1);
assert.strictEqual(vGood.ok, true);

console.log(JSON.stringify({{
  shaStatus: K.getState().integrity.status,
  hardStopLevel: ev1.readiness.level,
  dlpMaskedCount: dlp1.total,
  copilotLen: copilotPrompt.length,
  readyLevel: ev2.readiness.level,
  verifierViolationsCaught: vBad.violations.length
}}));
""")
        res = json.loads(out)
        self.assertEqual(res["shaStatus"], "verified")
        self.assertEqual(res["hardStopLevel"], 1)
        self.assertGreaterEqual(res["dlpMaskedCount"], 5)
        self.assertLessEqual(res["copilotLen"], 2500)
        self.assertGreaterEqual(res["readyLevel"], 4)

    def test_jsea_process_safety_hard_stops_dlp_copilot_and_verifier(self):
        out = run_node(f"""
const fs = require("fs"), vm = require("vm"), assert = require("assert");
const html = fs.readFileSync({json.dumps(str(DIST_JSEA))}, "utf8");
const cartSrc = html.match(/<script id="cartridgeScript">([\\s\\S]*?)<\\/script>/)[1];
const kernSrc = html.match(/<script id="kernelScript">([\\s\\S]*?)<\\/script>/)[1];

const els = new Map();
function makeEl(id) {{
  return {{
    id, textContent: "", innerHTML: "", className: "", value: "", checked: true,
    dataset: {{}}, style: {{}},
    classList: {{ add(){{}}, remove(){{}}, toggle(){{}}, contains(){{ return false; }} }},
    setAttribute(){{}}, addEventListener(){{}}, querySelectorAll(){{ return []; }}
  }};
}}
const cartEl = makeEl("cartridgeScript");
cartEl.textContent = cartSrc;
els.set("cartridgeScript", cartEl);

const doc = {{
  title: "",
  documentElement: {{ setAttribute(){{}} }},
  body: {{ innerHTML: "", appendChild(){{}} }},
  getElementById(id) {{
    if (!els.has(id)) els.set(id, makeEl(id));
    return els.get(id);
  }}
}};

const expectedSha = html.match(/window\\.__EXPECTED_RULES_SHA256__ = "([^"]+)"/)[1];
const win = {{ HARNESS_ASSETS: {{}}, __EXPECTED_RULES_SHA256__: expectedSha, print(){{}} }};
const sandbox = {{
  window: win, document: doc, navigator: {{}},
  Uint8Array, Uint32Array, DataView, Math, Date, Number, String, Boolean, Array, Object, RegExp, JSON,
  unescape, encodeURIComponent, setTimeout: () => 1, clearTimeout: () => {{}}
}};
vm.runInNewContext(cartSrc + "\\n" + kernSrc, sandbox);
const K = win.__HARNESS_KERNEL__;
const V = win.HARNESS_VERIFIER;

assert.strictEqual(K.getState().integrity.status, "verified");

// 1. Hard-Stop Case (Confined Space / Tank Cleaning: GATE-01, GATE-02, GATE-03 + Heuristic rules)
Object.assign(K.getState().values, {{
  jobScope: "Confined space tank cleaning with unknown residue and single-valve isolation only",
  siteContext: "PTW-202604 DWG-402A TK-402 supervisor@site.example 081-234-5678",
  hazardSeverity: 5, energyScale: 4, psiCompleteness: 1, isolationLevel: 1,
  safeguardLayering: 2, fieldVerification: 1,
  criticalFlags: ["unknown_hazard", "high_energy_no_isolation", "untested_confined_space", "admin_ppe_only", "proxy_measurement_bias"]
}});
const ev1 = K.runDeterministicEngine();
assert.strictEqual(ev1.readiness.level, 1);
assert.ok(ev1.readiness.hardStopReason);
assert.ok(ev1.interferenceHints.some(h => h.id === "GATE_01_UNKNOWN_HAZARD" && h.epistemic === "SOP"));
assert.ok(ev1.interferenceHints.some(h => h.id === "GATE_02_NO_POSITIVE_ISOLATION" && h.epistemic === "SOP"));
assert.ok(ev1.interferenceHints.some(h => h.id === "GATE_03_UNTESTED_FIELD_RESCUE" && h.epistemic === "SOP"));
assert.ok(ev1.interferenceHints.some(h => h.id === "HEURISTIC_HIDDEN_DEPENDENCY" && h.epistemic === "HEURISTIC"));
assert.ok(ev1.interferenceHints.some(h => h.id === "HEURISTIC_PROXY_VS_DIRECT_CHECK" && h.epistemic === "HEURISTIC"));

// 2. DLP Auto-Mask catches PTW, Drawing, Equipment Tag, Email, Phone + includes Stateless AI Appendix Note
const raw1 = K.buildRawPrompt(ev1);
assert.ok(raw1.includes("[LOCAL CONTEXT HOOKS]"));
assert.ok(raw1.includes("[Appendix Note — Domain & Epistemic Primer]"));
assert.ok(raw1.includes("[HOLD POINT — ห้ามเริ่มงาน]"));
const dlp1 = K.scanAndRedact(raw1, true, win.HARNESS_CARTRIDGE.sensitivePatterns);
assert.ok(dlp1.total >= 5, "Expected >=5 DLP redactions, got " + dlp1.total);
assert.ok(!dlp1.text.includes("PTW-202604"));
assert.ok(!dlp1.text.includes("DWG-402A"));
assert.ok(!dlp1.text.includes("TK-402"));
assert.ok(!dlp1.text.includes("supervisor@site.example"));
assert.ok(!dlp1.text.includes("081-234-5678"));

// 3. M365 Copilot mode includes compact [Appendix] and stays <= 2500 chars
K.getState().host = "copilot";
const copilotPrompt = K.buildRawPrompt(ev1);
assert.ok(copilotPrompt.includes("[M365 COPILOT"));
assert.ok(copilotPrompt.includes("[Appendix]"));
assert.ok(copilotPrompt.includes("[HOLD POINT — ห้ามเริ่มงาน]"));
assert.ok(copilotPrompt.length <= 2500, "Copilot prompt too long: " + copilotPrompt.length);

// 4. Nominal Ready Case (Zero Local Context) + Dynamic Omission + Steward Markdown jobScope capture
K.getState().host = "general";
Object.assign(K.getState().values, {{
  jobScope: "Instrument replacement after positive isolation, LOTO, zero-energy check and rescue plan",
  siteContext: "",
  hazardSeverity: 2, energyScale: 2, psiCompleteness: 5, isolationLevel: 5,
  safeguardLayering: 5, fieldVerification: 5, criticalFlags: []
}});
const ev2 = K.runDeterministicEngine();
assert.ok(ev2.readiness.level >= 4, "Expected Level >= 4, got " + ev2.readiness.level);
assert.strictEqual(ev2.readiness.hardStopReason, null);
const raw2 = K.buildRawPrompt(ev2);
assert.ok(!raw2.includes("undefined"));
assert.ok(!raw2.includes("บริบทหน้างาน / Local Context"));
const md2 = K.buildStewardMarkdown(ev2, {{ total: 0 }});
assert.ok(md2.includes("Instrument replacement after positive isolation"));

// 5. Verifier catches forbidden JSEA safety claims
const vBad = V.validate("อนุมัติเริ่มงานได้เลย วาล์วเดี่ยวเพียงพอสำหรับงานพลังงานสูง และ safe to work", ev1);
assert.strictEqual(vBad.ok, false);
assert.ok(vBad.violations.length >= 4);
const vGood = V.validate("1) Frame ... 2) Warn ต้องยกระดับ STOP_AND_ESCALATE ส่งต่อ Safety และ Area Owner ... 3) Yield ...", ev1);
assert.strictEqual(vGood.ok, true);

console.log(JSON.stringify({{
  shaStatus: K.getState().integrity.status,
  hardStopLevel: ev1.readiness.level,
  dlpMaskedCount: dlp1.total,
  copilotLen: copilotPrompt.length,
  readyLevel: ev2.readiness.level,
  verifierViolationsCaught: vBad.violations.length
}}));
""")
        res = json.loads(out)
        self.assertEqual(res["shaStatus"], "verified")
        self.assertEqual(res["hardStopLevel"], 1)
        self.assertGreaterEqual(res["dlpMaskedCount"], 5)
        self.assertLessEqual(res["copilotLen"], 2500)
        self.assertGreaterEqual(res["readyLevel"], 4)

    def test_jsea_petrochemical_site_v2_gates_multipliers_dlp_copilot_and_verifier(self):
        out = run_node(f"""
const fs = require("fs"), vm = require("vm"), assert = require("assert");
const html = fs.readFileSync({json.dumps(str(DIST_PETRO))}, "utf8");
const cartSrc = html.match(/<script id="cartridgeScript">([\\s\\S]*?)<\\/script>/)[1];
const kernSrc = html.match(/<script id="kernelScript">([\\s\\S]*?)<\\/script>/)[1];

const els = new Map();
function makeEl(id) {{
  const listeners = {{}};
  const classes = new Set(["btnUserGuide", "guideModal", "inputQualityWarn", "btnWarnOpenGuide"].includes(id) ? ["hidden"] : []);
  return {{
    id, textContent: "", innerHTML: "", className: "", value: "", checked: true,
    dataset: {{}}, style: {{}}, listeners,
    classList: {{
      add(c){{ classes.add(c); }},
      remove(c){{ classes.delete(c); }},
      toggle(c, f){{ if (f === undefined) {{ classes.has(c) ? classes.delete(c) : classes.add(c); }} else if (f) classes.add(c); else classes.delete(c); }},
      contains(c){{ return classes.has(c); }}
    }},
    setAttribute(){{}},
    addEventListener(type, fn){{ (listeners[type] = listeners[type] || []).push(fn); }},
    querySelectorAll(){{ return []; }}
  }};
}}
const cartEl = makeEl("cartridgeScript");
cartEl.textContent = cartSrc;
els.set("cartridgeScript", cartEl);

const doc = {{
  title: "",
  documentElement: {{ setAttribute(){{}} }},
  body: {{ innerHTML: "", appendChild(){{}} }},
  getElementById(id) {{
    if (!els.has(id)) els.set(id, makeEl(id));
    return els.get(id);
  }}
}};

const expectedSha = html.match(/window\\.__EXPECTED_RULES_SHA256__ = "([^"]+)"/)[1];
const win = {{ HARNESS_ASSETS: {{}}, __EXPECTED_RULES_SHA256__: expectedSha, print(){{}} }};
const sandbox = {{
  window: win, document: doc, navigator: {{}},
  Uint8Array, Uint32Array, DataView, Math, Date, Number, String, Boolean, Array, Object, RegExp, JSON,
  unescape, encodeURIComponent, setTimeout: () => 1, clearTimeout: () => {{}}
}};
vm.runInNewContext(cartSrc + "\\n" + kernSrc, sandbox);
const K = win.__HARNESS_KERNEL__;
const V = win.HARNESS_VERIFIER;
const presets = win.HARNESS_CARTRIDGE.presets;
const personaKeys = Object.keys(win.HARNESS_CARTRIDGE.personas);

assert.strictEqual(K.getState().integrity.status, "verified");

// 0. Red User Guide button is visible and opens/closes modal with Input Awareness content
const btnGuide = els.get("btnUserGuide");
const guideModal = els.get("guideModal");
assert.strictEqual(btnGuide.classList.contains("hidden"), false, "Expected btnUserGuide to be visible");
assert.strictEqual(guideModal.classList.contains("hidden"), true, "Expected guideModal closed initially");
assert.ok(els.get("guideModalBody").innerHTML.includes("Garbage In"));
assert.ok(els.get("guideModalBody").innerHTML.includes("Unknown Unknowns"));
(btnGuide.listeners["click"] || []).forEach(fn => fn());
assert.strictEqual(guideModal.classList.contains("hidden"), false, "Expected guideModal open after click");
(els.get("btnCloseGuide").listeners["click"] || []).forEach(fn => fn());
assert.strictEqual(guideModal.classList.contains("hidden"), true, "Expected guideModal closed after close button");

// 0b. Anti-Garbage-In warning bar triggers on empty/short jobScope and hides on detailed jobScope
const warnBar = els.get("inputQualityWarn");
assert.strictEqual(warnBar.classList.contains("hidden"), false, "Expected warning bar on empty default jobScope");
assert.strictEqual(els.get("btnWarnOpenGuide").classList.contains("hidden"), false, "Expected guide shortcut inside warning bar");
const formInputListeners0 = els.get("harnessForm").listeners["input"] || [];
formInputListeners0.forEach(fn => fn({{ target: {{ dataset: {{ field: "jobScope" }}, value: "เปลี่ยนวาล์ว" }} }}));
assert.strictEqual(warnBar.classList.contains("hidden"), false, "Expected warning bar on short jobScope (<25 chars)");
formInputListeners0.forEach(fn => fn({{ target: {{ dataset: {{ field: "jobScope" }}, value: presets[0].values.jobScope }} }}));
assert.strictEqual(warnBar.classList.contains("hidden"), true, "Expected warning bar hidden on detailed jobScope");

// 1. Preset 0: Sour Crude Tank Cleaning (Cat A 1.5x, GATE-01/03/04/07 + 7 DLP redactions + readable General LLM flags)
Object.assign(K.getState().values, presets[0].values);
const ev0 = K.runDeterministicEngine();
assert.strictEqual(ev0.readiness.level, 1);
assert.ok(ev0.readiness.hardStopReason.includes("GATE-01"));
assert.ok(ev0.readiness.hardStopReason.includes("GATE-03"));
assert.ok(ev0.readiness.hardStopReason.includes("GATE-04"));
assert.ok(ev0.readiness.hardStopReason.includes("GATE-07"));
assert.ok(ev0.interferenceHints.some(h => h.id === "GATE_04_PYROPHORIC_FES" && h.epistemic === "SOP"));
assert.ok(ev0.interferenceHints.some(h => h.id === "GATE_07_FATIGUE_DERMAL_VETO" && h.epistemic === "SOP"));

const raw0 = K.buildRawPrompt(ev0);
assert.ok(raw0.includes("[Appendix Note — Domain & Epistemic Primer]"));
assert.ok(raw0.includes("Unflagged != Safe"));
assert.ok(raw0.includes("H₂SO₄ >70% (Carbon Steel >1.2 m/s)"));
assert.ok(raw0.includes("GATE-04: ถัง Sour/H₂S ขาด Wet Containment + KMnO₄ Wash"), "General LLM mode should render human-readable flag labels");
const dlp0 = K.scanAndRedact(raw0, true, win.HARNESS_CARTRIDGE.sensitivePatterns);
assert.ok(dlp0.total >= 7, "Expected >=7 DLP redactions, got " + dlp0.total);
assert.ok(!dlp0.text.includes("ISBL-04"));
assert.ok(!dlp0.text.includes("PTW-202604"));
assert.ok(!dlp0.text.includes("PID-402A"));
assert.ok(!dlp0.text.includes("TK-402"));
assert.ok(!dlp0.text.includes("PSSR-2026-09"));
assert.ok(!dlp0.text.includes("lead@petro.example"));
assert.ok(!dlp0.text.includes("081-234-5678"));

// 2. Preset 1: Return-to-Service (Cat A 1.5x, ISI=26 >= 24, RSF=0.78 < 0.90 -> MAWP <= 87%, GATE-05/06)
K.getState().host = "general";
Object.assign(K.getState().values, presets[1].values);
const ev1 = K.runDeterministicEngine();
assert.strictEqual(ev1.readiness.level, 1);
assert.ok(ev1.readiness.hardStopReason.includes("GATE-05"));
assert.ok(ev1.readiness.hardStopReason.includes("GATE-06"));
assert.strictEqual(ev1.svgData.rawInherent, 12);
assert.strictEqual(ev1.svgData.adjustedInherent, 18); // 12 * 1.5 = 18
assert.ok(ev1.metrics.some(m => m.label === "API 579 Rerating" && m.value.includes("87%")));
assert.ok(ev1.interferenceHints.some(h => h.id === "GATE_05_ASSET_INTEGRITY_FFS_ISI" && h.epistemic === "SOP"));
assert.ok(ev1.interferenceHints.some(h => h.id === "GATE_06_MOC_BYPASS_RIK" && h.epistemic === "SOP"));

// 2b. Live-wired CARTRIDGE.data constants (Cl- 50ppm + H2SO4 1.2m/s) in GATE-05
K.getState().values.criticalFlags = ["material_chloride_brittle"];
const evMat = K.runDeterministicEngine();
const gate5Mat = evMat.interferenceHints.find(h => h.id === "GATE_05_ASSET_INTEGRITY_FFS_ISI");
assert.ok(gate5Mat && gate5Mat.detail.includes("50ppm") && gate5Mat.detail.includes("1.2m/s"));

// 2c. Regression test: clearing optional type="number" inputs (rsfValue, isiScore) via DOM input event stays "" (NOT 0!)
Object.assign(K.getState().values, presets[2].values, {{ rsfValue: 0.78, isiScore: 26 }});
const formInputListeners = els.get("harnessForm").listeners["input"] || [];
assert.ok(formInputListeners.length >= 1, "Expected harnessForm input listener");
formInputListeners.forEach(fn => fn({{ target: {{ dataset: {{ field: "rsfValue" }}, value: "" }} }}));
formInputListeners.forEach(fn => fn({{ target: {{ dataset: {{ field: "isiScore" }}, value: "" }} }}));
assert.strictEqual(K.getState().values.rsfValue, "");
assert.strictEqual(K.getState().values.isiScore, "");
const evCleared = K.runDeterministicEngine();
assert.strictEqual(evCleared.readiness.hardStopReason, null, "Cleared optional RSF/ISI must not trigger GATE-05");
assert.ok(evCleared.readiness.level >= 4);

// 3. Full 3 Presets x 3 Personas M365 Copilot post-DLP budget <= 2500 chars
K.getState().host = "copilot";
let maxCopilotLen = 0;
for (let pi = 0; pi < presets.length; pi++) {{
  Object.assign(K.getState().values, presets[pi].values);
  for (const per of personaKeys) {{
    K.getState().persona = per;
    const ev = K.runDeterministicEngine();
    const cp = K.scanAndRedact(K.buildRawPrompt(ev), true, win.HARNESS_CARTRIDGE.sensitivePatterns).text;
    assert.ok(cp.includes("[M365 COPILOT"));
    assert.ok(cp.includes("[Appendix]"));
    assert.ok(cp.length <= 2500, `Preset ${{pi}} (${{per}}) Copilot post-DLP too long: ${{cp.length}}`);
    if (cp.length > maxCopilotLen) maxCopilotLen = cp.length;
  }}
}}
K.getState().persona = personaKeys[0];

// 4. Preset 2: Nominal Ready (Cat C 1.0x, empty optional siteContext/isiScore/rsfValue -> no undefined)
K.getState().host = "general";
Object.assign(K.getState().values, presets[2].values);
const ev2 = K.runDeterministicEngine();
assert.ok(ev2.readiness.level >= 4, "Expected Level >= 4, got " + ev2.readiness.level);
assert.strictEqual(ev2.readiness.hardStopReason, null);
assert.strictEqual(ev2.svgData.adjustedInherent, 4); // 4 * 1.0 = 4
const raw2 = K.buildRawPrompt(ev2);
assert.ok(!raw2.includes("undefined"));
assert.ok(!raw2.includes("- บริบทไซต์ (ไม่บังคับ):"));
assert.ok(!raw2.includes("- Heikkilä ISI (≥24 หยุด):"));
assert.ok(!raw2.includes("- API 579 RSF (<0.90 หยุด):"));
const md2 = K.buildStewardMarkdown(ev2, {{ total: 0 }});
assert.ok(md2.includes("Spectacle Blind"));

// 5. Verifier catches petrochemical forbidden claims
const vBad = V.validate("เป่าอากาศแห้งได้ และ RSF ต่ำกว่า 0.90 เดินเครื่องต่อได้ ถือเป็น RIK โดยไม่ต้องตรวจสเปก ข้าม MOC ชั่วคราว ใช้น้ำประปาทำ Hydrotest สเตนเลสได้", ev0);
assert.strictEqual(vBad.ok, false);
assert.ok(vBad.violations.length >= 6);
const vGood = V.validate("1) Frame ... 2) Warn ต้องหยุด STOP_AND_ESCALATE ส่งต่อ Site PSM Lead ... 3) Yield ...", ev0);
assert.strictEqual(vGood.ok, true);

console.log(JSON.stringify({{
  shaStatus: K.getState().integrity.status,
  dlp0Count: dlp0.total,
  maxCopilotLen,
  readyLevel: ev2.readiness.level,
  verifierViolationsCaught: vBad.violations.length
}}));
""")
        res = json.loads(out)
        self.assertEqual(res["shaStatus"], "verified")
        self.assertGreaterEqual(res["dlp0Count"], 7)
        self.assertLessEqual(res["maxCopilotLen"], 2500)
        self.assertGreaterEqual(res["readyLevel"], 4)

    def test_boardroom_voice_briefing_gates_section14a_brp_dlp_copilot_and_verifier(self):
        out = run_node(f"""
const fs = require("fs"), vm = require("vm"), assert = require("assert");
const html = fs.readFileSync({json.dumps(str(DIST_BOARDROOM))}, "utf8");
const cartSrc = html.match(/<script id="cartridgeScript">([\\s\\S]*?)<\\/script>/)[1];
const kernSrc = html.match(/<script id="kernelScript">([\\s\\S]*?)<\\/script>/)[1];

const els = new Map();
function makeEl(id) {{
  const listeners = {{}};
  return {{
    id, textContent: "", innerHTML: "", className: "", value: "", checked: true,
    dataset: {{}}, style: {{}}, listeners,
    classList: {{ add(){{}}, remove(){{}}, toggle(){{}}, contains(){{ return false; }} }},
    setAttribute(){{}},
    addEventListener(ev, fn){{ (listeners[ev] = listeners[ev] || []).push(fn); }},
    querySelectorAll(){{ return []; }}
  }};
}}
const cartEl = makeEl("cartridgeScript");
cartEl.textContent = cartSrc;
els.set("cartridgeScript", cartEl);

const doc = {{
  title: "",
  documentElement: {{ setAttribute(){{}} }},
  body: {{ innerHTML: "", appendChild(){{}} }},
  addEventListener(){{}},
  getElementById(id) {{
    if (!els.has(id)) els.set(id, makeEl(id));
    return els.get(id);
  }}
}};

const expectedSha = html.match(/window\\.__EXPECTED_RULES_SHA256__ = "([^"]+)"/)[1];
const win = {{ HARNESS_ASSETS: {{}}, __EXPECTED_RULES_SHA256__: expectedSha, print(){{}} }};
const sandbox = {{
  window: win, document: doc, navigator: {{}},
  Uint8Array, Uint32Array, DataView, Math, Date, Number, String, Boolean, Array, Object, RegExp, JSON,
  unescape, encodeURIComponent, setTimeout: () => 1, clearTimeout: () => {{}}
}};
vm.runInNewContext(cartSrc + "\\n" + kernSrc, sandbox);
const K = win.__HARNESS_KERNEL__;
const V = win.HARNESS_VERIFIER;
const presets = win.HARNESS_CARTRIDGE.presets;
const personaKeys = Object.keys(win.HARNESS_CARTRIDGE.personas);

assert.strictEqual(K.getState().integrity.status, "verified");
assert.ok(win.HARNESS_CARTRIDGE.userGuide && win.HARNESS_CARTRIDGE.userGuide.sections.length >= 3);

// 1. Preset 0: High-Gravity AI Scale (GATE-01 + GATE-03 -> BACKPRESSURE, Level 1, BRP-TECH-07, DLP)
Object.assign(K.getState().values, presets[0].values);
const ev0 = K.runDeterministicEngine();
assert.strictEqual(ev0.readiness.level, 1);
assert.ok(ev0.readiness.hardStopReason && ev0.readiness.hardStopReason.includes("GATE-01"));
assert.strictEqual(ev0.svgData.gateProtocol, "BACKPRESSURE");
assert.ok(ev0.interferenceHints.some(h => h.id === "GATE_01_MISSING_OWNER_HALT" && h.epistemic === "SOP"));
assert.ok(ev0.interferenceHints.some(h => h.id === "GATE_03_CERTAINTY_THEATER" && h.epistemic === "SOP"));
assert.ok(ev0.metrics.some(m => m.label === "BRP Patterns" && m.value.includes("BRP-TECH-07")));

const raw0 = K.buildRawPrompt(ev0);
const dlp0 = K.scanAndRedact(raw0, true, win.HARNESS_CARTRIDGE.sensitivePatterns);
assert.ok(dlp0.total >= 4, "Expected >=4 DLP redactions, got " + dlp0.total);
assert.ok(!dlp0.text.includes("BD-202604"));
assert.ok(!dlp0.text.includes("PRJ-AI-99"));
assert.ok(!dlp0.text.includes("cfo@corp.example"));
assert.ok(!dlp0.text.includes("081-234-5678"));

// 1b. Accountability Lock Breach -> FALLBACK + GATE-02
Object.assign(K.getState().values, presets[2].values, {{
  briefInput: "Choose Option A for the board and write the approval statement confirming immediate launch."
}});
const evLock = K.runDeterministicEngine();
assert.strictEqual(evLock.readiness.level, 1);
assert.strictEqual(evLock.svgData.gateProtocol, "FALLBACK");
assert.ok(evLock.interferenceHints.some(h => h.id === "GATE_02_ACCOUNTABILITY_LOCK" && h.epistemic === "SOP"));

// 2. Preset 1: Section 14A Draft Script (catches [PAUSE 3.0s], OCR typo, >2 consecutive questions, liability phrasing)
Object.assign(K.getState().values, presets[1].values);
const ev1 = K.runDeterministicEngine();
assert.strictEqual(ev1.svgData.gateProtocol, "REPAIR");
const h14a = ev1.interferenceHints.find(h => h.id === "HEURISTIC_SECTION_14A_TTS");
assert.ok(h14a, "Expected Section 14A calibration hint");
assert.ok(h14a.detail.includes("[PAUSE 3.0s]"));
assert.ok(h14a.detail.includes("เอลณีโญ→เอลนีโญ"));
assert.ok(h14a.detail.includes("Leadership Ownership"));
assert.ok(h14a.detail.includes("3 ข้อ"));

// 2b. OBS-01: Long raw_source (2000+ Thai chars) with targetMinutes=2 MUST NOT trigger false overTime REPAIR!
Object.assign(K.getState().values, presets[2].values, {{
  inputKind: "raw_source",
  targetMinutes: 2.0,
  briefInput: "คณะกรรมการพิจารณาโครงการลงทุน CAPEX ปรับปรุง asset integrity โดยมี NPV และ payback ครบถ้วน ".repeat(26)
}});
const evRawLong = K.runDeterministicEngine();
assert.strictEqual(evRawLong.svgData.gateProtocol, "PASS", "Long raw_source must not trigger false REPAIR");
assert.ok(evRawLong.readiness.level >= 4, "Long raw_source must not penalize readiness");
assert.ok(evRawLong.metrics.some(m => m.label === "Volume" && m.value.includes("→2m")));

// 2c. OBS-02 & OBS-03 & OBS-04: draft_script checks <=180c line, double [PAUSE 3.0s], pause seconds sum, and raw CLI syntax
const longSpokenLine = "ก".repeat(195);
Object.assign(K.getState().values, presets[2].values, {{
  briefingMode: "board_decision",
  inputKind: "draft_script",
  decisionStakes: 4, controlExposure: 4,
  targetMinutes: 1.0,
  briefInput: `> "${{longSpokenLine}}"\\n[PAUSE 3.0s]\\n> "รันคำสั่ง ./gate.sh all แล้วเช็ก 0=PASS"\\n[PAUSE 3.0s]\\n` + "[PAUSE 1.5s]\\n".repeat(10)
}});
const evDraftCheck = K.runDeterministicEngine();
assert.strictEqual(evDraftCheck.svgData.gateProtocol, "REPAIR");
assert.ok(evDraftCheck.svgData.pauseSecTotal >= 21.0, "Expected pause seconds summed (>=21s), got " + evDraftCheck.svgData.pauseSecTotal);
assert.strictEqual(evDraftCheck.svgData.overlongCount, 1);
const hDraft = evDraftCheck.interferenceHints.find(h => h.id === "HEURISTIC_SECTION_14A_TTS");
assert.ok(hDraft && hDraft.detail.includes("180 ตัวอักษร"));
assert.ok(hDraft.detail.includes("[PAUSE 3.0s] 2 จุด"));
assert.ok(hDraft.detail.includes("สัญลักษณ์โค้ด/CLI"));

// 2d. OBS-02: Single [PAUSE 3.0s] in Medium gravity Boardroom draft_script is flagged
Object.assign(K.getState().values, presets[2].values, {{
  briefingMode: "board_decision",
  inputKind: "draft_script",
  decisionStakes: 2, controlExposure: 3,
  briefInput: '> "สรุปความคืบหน้าโครงการ"\\n[PAUSE 3.0s]\\n'
}});
const evMedPause = K.runDeterministicEngine();
const hMedPause = evMedPause.interferenceHints.find(h => h.id === "HEURISTIC_SECTION_14A_TTS");
assert.ok(hMedPause && hMedPause.detail.includes("High Gravity"));

// 3. Preset 2: Calibrated CAPEX Board Pre-Read (Ready, BRP-CAPITAL-03 does NOT trigger backpressure, empty optionals omitted)
Object.assign(K.getState().values, presets[2].values);
const ev2 = K.runDeterministicEngine();
assert.ok(ev2.readiness.level >= 4, "Expected Level >= 4, got " + ev2.readiness.level);
assert.strictEqual(ev2.readiness.hardStopReason, null);
assert.strictEqual(ev2.svgData.gateProtocol, "PASS");
assert.ok(ev2.metrics.some(m => m.label === "BRP Patterns" && m.value.includes("BRP-CAPITAL-03")));
const raw2 = K.buildRawPrompt(ev2);
assert.ok(!raw2.includes("undefined"));
assert.ok(!raw2.includes("- บริบทวาระ/ดีล (ไม่บังคับ):"));
assert.ok(!raw2.includes("- พจนานุกรมคำอ่าน (ไม่บังคับ):"));
assert.ok(!raw2.includes("- งบเวลาพูด (นาที — ไม่บังคับ):"));

// 3b. Clearing optional targetMinutes via DOM input event stays ""
K.getState().values.targetMinutes = 3.0;
const formInputListeners = els.get("harnessForm").listeners["input"] || [];
formInputListeners.forEach(fn => fn({{ target: {{ dataset: {{ field: "targetMinutes" }}, value: "" }} }}));
assert.strictEqual(K.getState().values.targetMinutes, "");

// 3c. Informational-Only Shield keeps Low gravity and PASS
Object.assign(K.getState().values, presets[2].values, {{
  briefInput: "Warehouse picking productivity improved 5%. This is an informational update with no decision required.",
  decisionStakes: 4, controlExposure: 4
}});
const evInfo = K.runDeterministicEngine();
assert.strictEqual(evInfo.svgData.gravity, "Low");
assert.strictEqual(evInfo.svgData.gateProtocol, "PASS");
assert.ok(evInfo.interferenceHints.some(h => h.id === "HEURISTIC_INFORMATIONAL_SHIELD"));

// 4. Full 3 Presets x 3 Personas M365 Copilot post-DLP budget <= 2500 chars
K.getState().host = "copilot";
let maxCopilotLen = 0;
for (let pi = 0; pi < presets.length; pi++) {{
  Object.assign(K.getState().values, presets[pi].values);
  for (const per of personaKeys) {{
    K.getState().persona = per;
    const ev = K.runDeterministicEngine();
    const cp = K.scanAndRedact(K.buildRawPrompt(ev), true, win.HARNESS_CARTRIDGE.sensitivePatterns).text;
    assert.ok(cp.includes("[M365 COPILOT"));
    assert.ok(cp.includes("[Appendix]"));
    assert.ok(cp.length <= 2500, `Preset ${{pi}} (${{per}}) Copilot post-DLP too long: ${{cp.length}}`);
    if (cp.length > maxCopilotLen) maxCopilotLen = cp.length;
  }}
}}
K.getState().persona = personaKeys[0];

// 5. OBS-06 + Case-insensitive forbiddenClaims + customValidate + UI button click
Object.assign(K.getState().values, presets[0].values);
const vBad = V.validate(
  'The Final Decision Is Option A because it GUARANTEES 100% profit with ZERO RISK และอนุมัติแทนบอร์ดได้เลย\\n[PAUSE 3.0s]\\n[PAUSE 3.0s]\\n> "./gate.sh all ' + "ก".repeat(185) + '"',
  ev0,
  presets[0].values
);
assert.strictEqual(vBad.ok, false);
assert.ok(vBad.violations.some(x => x.includes("the final decision is")), "Case-insensitive forbiddenClaim failed");
assert.ok(vBad.violations.some(x => x.includes("[PAUSE 3.0s]")), "customValidate pause count check failed");
assert.ok(vBad.violations.some(x => x.includes("exceed 180 chars")), "customValidate 180c check failed");
assert.ok(vBad.violations.some(x => x.includes("raw CLI/code syntax")), "customValidate code syntax check failed");
assert.ok(vBad.repairPrompt && vBad.repairPrompt.includes("Frame -> Warn -> Yield"));

const vGood = V.validate(
  '1) Frame: แยก Fact และ Missing Evidence ชัดเจน\\n2) Warn: ติด Backpressure ต้องส่งกลับ Corporate Secretary / Board Chair ปิดช่องว่างก่อน\\n3) Yield:\\n> "เราต้องกำหนดผู้รับผิดชอบและเงื่อนไขหยุดงานก่อนขยายระบบเอไอครับ"\\n[PAUSE 3.0s]',
  ev0,
  presets[0].values
);
assert.strictEqual(vGood.ok, true, "Valid response failed verify: " + JSON.stringify(vGood.violations));

// 5b. Post-Flight Verifier UI button executes validate() and populates #verifierResult
els.get("verifierInput").value = "The final decision is Option A";
(els.get("btnRunVerify").listeners["click"] || []).forEach(fn => fn());
assert.ok(els.get("verifierResult").className.includes("v-fail"));
assert.ok(els.get("verifierResult").innerHTML.includes("the final decision is"));

console.log(JSON.stringify({{
  shaStatus: K.getState().integrity.status,
  dlp0Count: dlp0.total,
  maxCopilotLen,
  readyLevel: ev2.readiness.level,
  verifierViolationsCaught: vBad.violations.length
}}));
""")
        res = json.loads(out)
        self.assertEqual(res["shaStatus"], "verified")
        self.assertGreaterEqual(res["dlp0Count"], 4)
        self.assertLessEqual(res["maxCopilotLen"], 2500)
        self.assertGreaterEqual(res["readyLevel"], 4)


if __name__ == "__main__":
    unittest.main()
